import { computed } from "vue";
import type { SaxDashboard } from "./ha";
import { finiteValue } from "./savings";

export function useStoragePrices(dashboard: SaxDashboard | undefined) {
  const tariff = computed(() => {
    const profile = dashboard?.tariff.value;
    return profile?.tariff_type === "time_of_use" ? profile : null;
  });
  const restricted = computed(
    () => tariff.value?.storage_charging?.only_profitable === true,
  );
  const priceFor = (cents: unknown) => {
    const price = finiteValue(cents);
    return price === null
      ? undefined
      : tariff.value?.storage_prices?.find(
          (row) => Math.abs(row.import_ct_kwh - price) < 1e-7,
        );
  };
  const current = computed(() => {
    const sensor = dashboard?.entity(
      "sensor",
      "economics_current_import_price",
    );
    return sensor?.available &&
      dashboard?.connected.value &&
      sensor.state?.attributes.tariff_type === "time_of_use"
      ? priceFor(sensor.state.state)
      : undefined;
  });
  const status = computed(() => {
    if (!restricted.value) return null;
    const de = dashboard?.language.value === "de";
    if (!current.value)
      return de
        ? "Nur wenn rentabel · aktueller Preisvergleich nicht verfügbar."
        : "Only when profitable · current price comparison unavailable.";
    return current.value.profitable
      ? de
        ? "Nur wenn rentabel · der Preis nach Speicherladung liegt aktuell unter dem Standardpreis."
        : "Only when profitable · the current price after storage is below the standard price."
      : de
        ? "Nur wenn rentabel · dieses Zeitfenster wird übersprungen. Der Preis nach Speicherladung erreicht oder übersteigt den Standardpreis."
        : "Only when profitable · this period is skipped. The price after storage meets or exceeds the standard price.";
  });
  return { restricted, priceFor, current, status };
}
