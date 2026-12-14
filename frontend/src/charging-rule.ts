import { computed, ref, watch, useTemplateRef } from "vue";
import type ChargingRuleEditor from "./components/ChargingRuleEditor.vue";
import type { ChargingMethod } from "./types";

export type RuleMethod = ChargingMethod | "fixed_time";

// REQ-VUE-ELECTRICITY-TARIFF: Mount on first edit and keep hidden numeric drafts
// across tab changes until cancellation or a matching HA update.
export function useRuleEditor(editing: () => boolean) {
  const editor =
    useTemplateRef<InstanceType<typeof ChargingRuleEditor>>("editor");
  const visited = ref(editing());
  watch(editing, (open) => {
    if (open) visited.value = true;
  });
  const controls = {
    submit: () => editor.value?.submit() ?? Promise.resolve(false),
    reset: () => editor.value?.reset() ?? true,
    pending: computed(() => editor.value?.pending ?? false),
  };
  return { visited, controls };
}

export const priceMethods = [
  "absolute",
  "relative",
  "smart",
  "fixed_time",
  "off",
] as const;
export const timeMethods = [
  "fixed",
  "all_low_tariffs",
  "bridge",
  "fixed_time",
] as const;
export const icons = {
  fixed: "battery",
  all_low_tariffs: "tariff",
  bridge: "sun",
  fixed_time: "clock",
  absolute: "tariff",
  relative: "chart",
  smart: "battery",
  off: "plug",
} as const;

export function ruleChoices(german: boolean, base: number | null | undefined) {
  const price =
    base == null
      ? null
      : new Intl.NumberFormat(german ? "de" : "en", {
          maximumFractionDigits: 4,
        }).format(base) + " ct/kWh";
  return german
    ? ({
        fixed: [
          "Festes Ziel",
          "Zum günstigsten Tagespreis",
          "Startet unter dem eingestellten Ladestand und lädt bis zum Netzladeziel.",
        ],
        all_low_tariffs: [
          "Alle Niedrigtarife",
          price ? `Alle Fenster unter ${price}` : "Standardpreis fehlt",
          "Lädt in jedem Zeitfenster unter dem Standardpreis, solange das Netzladeziel noch nicht erreicht ist.",
        ],
        bridge: [
          "Bis zum Solarstrom",
          "Bedarf bis zum PV-Start",
          "Deckt den erwarteten Bedarf bis zum nächsten Solarstrom. Das Netzladeziel begrenzt die Ladung.",
        ],
        fixed_time: [
          "Feste Startzeit",
          "Täglich ab einer Uhrzeit",
          "Lädt ab dieser Uhrzeit ohne Startschwelle.",
        ],
        absolute: [
          "Preisgrenze",
          "Bis zu einem festen Preis",
          "Bei günstigen Preisen darf der Speicher bis zur gemeinsamen Grenze für Netz und Solar laden.",
        ],
        relative: [
          "Günstigste Stunden",
          "Niedrigste Preise in 24 h",
          "Begrenzt die Ladezeit pro 24 Stunden. Keine feste Preisgrenze.",
        ],
        smart: [
          "Nach Bedarf",
          "Verbrauch und PV einplanen",
          "Plant günstige Stunden nach dem erwarteten Bedarf. Keine feste Preisgrenze.",
        ],
        off: [
          "Keine automatische Ladung",
          "Preisstrategie aus",
          "Diese Strategie verhindert die automatische Netzladung auch bei eingeschalteter Automatik.",
        ],
      } as const)
    : ({
        fixed: [
          "Fixed target",
          "Lowest daily rate",
          "Starts below the chosen charge level and charges up to the grid target.",
        ],
        all_low_tariffs: [
          "All low tariffs",
          price ? `All periods below ${price}` : "Standard price missing",
          "Charges in every period below the standard price until the grid target is reached.",
        ],
        bridge: [
          "Until solar starts",
          "Cover demand until solar starts",
          "Covers expected demand until solar production starts. The grid target limits charging.",
        ],
        fixed_time: [
          "Fixed start time",
          "Daily from a set time",
          "Charges from this time without a start threshold.",
        ],
        absolute: [
          "Price cap",
          "Up to a fixed price",
          "At low prices the battery can charge to the shared limit for grid and solar.",
        ],
        relative: [
          "Cheapest hours",
          "Lowest rates in 24 h",
          "Limits charging time per 24 hours. No fixed price cap.",
        ],
        smart: [
          "Based on demand",
          "Consider usage and solar",
          "Plans cheap hours based on expected demand. No fixed price cap.",
        ],
        off: [
          "No automatic charging",
          "Price strategy off",
          "This strategy prevents automatic grid charging even when automation is enabled.",
        ],
      } as const);
}
