<script setup lang="ts">
import { computed, inject } from "vue";
import type { RuleMethod } from "../charging-rule";
import { SAX_DASHBOARD_KEY } from "../ha";
import { finiteValue } from "../savings";
import { displayTime, normalizeTime } from "../time";
import { tariffProfileAttributes, tariffFingerprint } from "../storage-prices";
import type { StorageCharging } from "../types";
const props = defineProps<{
  method: RuleMethod;
  values: Record<string, number | null>;
  automatic?: boolean | null;
  empty?: boolean;
  start: string;
  storage?: StorageCharging;
}>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const de = computed(() => dashboard?.language.value === "de");
function format(value: number) {
  return new Intl.NumberFormat(de.value ? "de" : "en", {
    maximumFractionDigits: 4,
  }).format(value);
}
function percent(value: number | null | undefined) {
  return value != null && value >= 0 && value <= 100 ? value : null;
}
const current = computed(() => {
  const soc = dashboard?.entity("sensor", "soc");
  return soc?.available ? percent(finiteValue(soc.state?.state)) : null;
});
const shared = computed(() =>
  ["absolute", "relative", "smart"].includes(props.method),
);
const limit = computed(() => percent(props.values.max_soc));
const target = computed(() => {
  const value = shared.value
    ? limit.value
    : percent(props.values.timed_charge_max_soc);
  return value === null || limit.value === null
    ? null
    : Math.min(value, limit.value);
});
const remaining = computed(() =>
  target.value === null || limit.value === null
    ? null
    : limit.value - Math.max(current.value ?? 0, target.value),
);
const timing = computed(() => {
  const german = de.value;
  const profile = dashboard?.tariff.value;
  const { method, values } = props;
  if (method === "fixed_time") {
    const time = displayTime(normalizeTime(props.start));
    return time
      ? german
        ? `Täglich ab ${time} Uhr`
        : `Daily from ${time}`
      : null;
  }
  if (method === "absolute") {
    const cap = values.price_charge_max_price;
    return cap == null
      ? null
      : (german ? "Bis " : "Up to ") + format(cap) + " ct/kWh";
  }
  if (method === "smart" || method === "relative") {
    const hours = values.price_charge_hours;
    return hours == null
      ? null
      : german
        ? `Bis zu ${hours} h in 24 h`
        : `Up to ${hours} h in 24 h`;
  }
  if (!profile || profile.base_price_ct_kwh === null) return null;
  const base = profile.base_price_ct_kwh;
  const all = method === "all_low_tariffs";
  // The backend owns the cheapest price including standard-price gaps.
  const price = dashboard?.entity("sensor", "economics_current_import_price");
  const attrs = price?.state?.attributes;
  const lowest = finiteValue(attrs?.low_tariff_price_eur_kwh);
  if (
    !all &&
    (!price?.available ||
      lowest === null ||
      !attrs ||
      tariffFingerprint(attrs) !==
        tariffFingerprint(tariffProfileAttributes(profile)))
  )
    return null;
  if (!all && attrs?.base_price_is_low_tariff === true)
    return german
      ? "Zum günstigsten Preis, auch in Standardzeiten"
      : "At the lowest rate, including standard periods";
  if (profile.windows.some((w) => !displayTime(w.start) || !displayTime(w.end)))
    return null;
  const ranges = profile.windows
    .filter((w) =>
      all
        ? w.price_ct_kwh < base
        : lowest !== null && Math.abs(w.price_ct_kwh - lowest * 100) < 1e-7,
    )
    .map((w) => `${displayTime(w.start)}–${displayTime(w.end)}`);
  if (!ranges.length)
    return all
      ? german
        ? "Kein Fenster unter dem Standardpreis"
        : "No period below the standard price"
      : null;
  return ranges.join(" · ");
});
</script>
<template>
  <section
    class="rule-preview"
    aria-live="polite"
    :aria-label="de ? 'Vorschau der Laderegel' : 'Charging rule preview'"
  >
    <div v-if="timing" class="rule-timing">
      <span>{{
        method === "absolute"
          ? de
            ? "Ladepreis"
            : "Charging price"
          : shared
            ? de
              ? "Zeitbudget"
              : "Charging time budget"
            : storage?.use_efficiency && storage.only_profitable
              ? de
                ? "Vor der Rentabilitätsprüfung"
                : "Before the profitability check"
              : de
                ? "Mögliche Ladezeiten"
                : "Eligible charging periods"
      }}</span>
      <strong>{{ timing }}</strong>
    </div>
    <p v-else-if="!shared && method !== 'fixed_time'">
      {{
        de
          ? "Tarifzeiten derzeit nicht verfügbar."
          : "Tariff periods currently unavailable."
      }}
    </p>
    <p v-if="storage?.use_efficiency && storage.only_profitable">
      {{
        de
          ? "Die Automatik lädt nur, wenn der Preis nach Speicherverlusten unter dem Standardpreis liegt."
          : "Charging requires a price below the standard rate after storage losses."
      }}
    </p>
    <template v-if="limit !== null && target !== null">
      <div v-if="current !== null" class="rule-bar" aria-hidden="true">
        <div class="rule-soc" :style="{ width: current + '%' }"></div>
        <div
          class="rule-grid"
          :style="{ width: Math.max(0, target - current) + '%' }"
        ></div>
        <div
          v-if="remaining && remaining > 0"
          class="rule-solar"
          :style="{ width: remaining + '%' }"
        ></div>
      </div>
      <div class="rule-legend">
        <span
          ><i class="rule-soc" />{{ de ? "Jetzt" : "Now" }}
          {{ current === null ? "—" : format(current) + " %" }}</span
        >
        <span
          ><i class="rule-grid" />{{
            shared
              ? de
                ? "Netz & Solar"
                : "Grid & solar"
              : de
                ? "Netz bis"
                : "Grid up to"
          }}
          {{ format(target) }} %</span
        >
        <span v-if="!shared"
          ><i class="rule-solar" />{{ de ? "Gesamt bis" : "Overall up to" }}
          {{ format(limit) }} %</span
        >
      </div>
      <p v-if="shared">
        {{
          de
            ? "Die Ladegrenze gilt gemeinsam für Netz und Solar."
            : "Grid and solar charging share the same limit."
        }}
      </p>
      <p v-else-if="remaining !== null && remaining > 0 && current !== null">
        {{
          de
            ? `${format(remaining)} Prozentpunkte bleiben für Solarstrom.`
            : `${format(remaining)} percentage points remain for solar power.`
        }}
      </p>
      <p v-if="current === null">
        {{
          de
            ? "Aktueller Ladestand unbekannt."
            : "Current battery level unknown."
        }}
      </p>
      <p v-else-if="current > limit">
        {{
          de
            ? "Der Ladestand liegt bereits über der Gesamtgrenze."
            : "The battery level already exceeds the overall limit."
        }}
      </p>
      <p v-else-if="current >= target">
        {{
          de
            ? "Das Ladeziel ist bereits erreicht."
            : "The charge target has already been reached."
        }}
      </p>
      <p
        v-else-if="
          method === 'fixed' &&
          current !== null &&
          values.timed_charge_min_soc != null &&
          current > 0 &&
          current >= values.timed_charge_min_soc
        "
      >
        {{
          de
            ? "Der Ladestand ist noch nicht unter die Startschwelle gefallen."
            : "The battery level is still at or above the start threshold."
        }}
      </p>
      <p
        v-if="
          !shared &&
          values.timed_charge_max_soc != null &&
          values.timed_charge_max_soc > limit
        "
        class="rule-warning"
      >
        {{
          de
            ? "Die Gesamtgrenze begrenzt auch das Netzladeziel."
            : "The overall limit also caps the grid target."
        }}
      </p>
    </template>
    <p v-else>
      {{ de ? "Ladegrenzen unvollständig." : "Charge limits incomplete." }}
    </p>
    <p v-if="empty" class="rule-warning">
      {{
        de
          ? "Kein Monat aktiv. Die Netzladung bleibt ganzjährig aus."
          : "No months selected. Grid charging remains off all year."
      }}
    </p>
    <p v-else-if="automatic === false">
      {{
        de
          ? "Netzautomatik aus. Die Gesamtgrenze gilt weiter für Solarstrom."
          : "Grid automation is off. The overall limit still applies to solar."
      }}
    </p>
  </section>
</template>
<style>
.rule-preview {
  background: var(--rule-tint);
  border-radius: 14px;
  padding: 16px;
  display: grid;
  gap: 10px;
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.rule-preview p {
  margin: 0;
}
.rule-timing {
  display: grid;
  gap: 2px;
}
.rule-timing strong {
  font-size: 18px;
  color: var(--sax-green);
}
.rule-bar {
  height: 13px;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  background: var(--sax-border);
}
.rule-soc {
  background: #00645e;
}
.rule-grid {
  background: #29bb8b;
}
.rule-solar {
  background: repeating-linear-gradient(120deg, #ffdf94 0 4px, #cd8f27 4px 6px);
}
.rule-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  font-size: 13px;
}
.rule-legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.rule-legend i {
  width: 10px;
  height: 10px;
  border-radius: 3px;
}
</style>
