import { computed } from "vue";
import type { SaxDashboard } from "./ha";
import { finiteValue } from "./savings";
import type { TariffProfile } from "./types";

export function tariffProfileAttributes(profile: TariffProfile) {
  return {
    tariff_type: profile.tariff_type,
    base_price_eur_kwh:
      profile.base_price_ct_kwh === null
        ? null
        : profile.base_price_ct_kwh / 100,
    feed_in_price_eur_kwh:
      profile.feed_in_price_ct_kwh === null
        ? null
        : profile.feed_in_price_ct_kwh / 100,
    windows: profile.windows.map((window) => ({
      ...window,
      price_eur_kwh: window.price_ct_kwh / 100,
    })),
  };
}

export function tariffFingerprint(
  attrs: Readonly<Record<string, unknown>>,
): string | null {
  if (!attrs.tariff_type) return null;
  const price = (value: unknown) => {
    const parsed = finiteValue(value);
    return parsed === null ? null : Math.round(parsed * 1e8) / 1e8;
  };
  const time = (value: unknown) =>
    typeof value === "string" && value.length === 5 ? `${value}:00` : value;
  const windows = Array.isArray(attrs.windows)
    ? attrs.windows
        .map((window) => {
          if (!window || typeof window !== "object") return null;
          return {
            start: time(window.start),
            end: time(window.end),
            price: price(window.price_eur_kwh),
          };
        })
        .sort((first, second) =>
          JSON.stringify(first).localeCompare(JSON.stringify(second)),
        )
    : null;
  return JSON.stringify({
    type: attrs.tariff_type,
    base: price(attrs.base_price_eur_kwh),
    feed: price(attrs.feed_in_price_eur_kwh),
    windows,
  });
}

export function useStoragePrices(dashboard: SaxDashboard | undefined) {
  const tariff = computed(() => {
    const profile = dashboard?.tariff.value;
    return profile?.tariff_type === "time_of_use" ? profile : null;
  });
  const restricted = computed(
    () =>
      tariff.value?.storage_charging?.use_efficiency === true &&
      tariff.value.storage_charging.only_profitable,
  );
  const priceFor = (cents: unknown) => {
    const price = finiteValue(cents);
    return price === null
      ? undefined
      : tariff.value?.storage_prices?.find(
          (row) => Math.abs(row.import_ct_kwh - price) < 1e-7,
        );
  };
  const configuredFingerprint = computed(() =>
    tariff.value
      ? tariffFingerprint(tariffProfileAttributes(tariff.value))
      : null,
  );
  const current = computed(() => {
    const sensor = dashboard?.entity(
      "sensor",
      "economics_current_import_price",
    );
    return sensor?.available &&
      dashboard?.connected.value &&
      sensor.state &&
      configuredFingerprint.value &&
      tariffFingerprint(sensor.state.attributes) === configuredFingerprint.value
      ? priceFor(sensor.state.state)
      : undefined;
  });
  const status = computed(() => {
    if (!restricted.value) return null;
    const de = dashboard?.language.value === "de";
    if (!current.value)
      return de
        ? "Für die Rentabilitätsprüfung fehlt der aktuelle Preisvergleich."
        : "Current prices are unavailable for the profitability check.";
    return current.value.profitable
      ? de
        ? "Preisbedingung erfüllt. Mit Speicherverlusten liegt der aktuelle Preis pro nutzbarer kWh unter dem Standardpreis."
        : "Price condition met. After storage losses, the current cost per usable kWh is below the standard price."
      : de
        ? "Preisbedingung nicht erfüllt. Mit Speicherverlusten kostet die nutzbare kWh aktuell mindestens so viel wie zum Standardpreis."
        : "Price condition not met. After storage losses, each usable kWh currently costs at least as much as the standard price.";
  });
  return { restricted, priceFor, current, status };
}
