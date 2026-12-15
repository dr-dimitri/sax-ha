import { computed, inject, onBeforeUnmount, ref, shallowRef, watch } from "vue";
import type { ConsumptionData } from "./consumption";
import { SAX_DASHBOARD_KEY } from "./ha";
import type { HomeAssistant } from "./types";

export type Selection =
  { days: 1 | 7 | 30 } | { start_date: string; end_date: string };
export type Action = "recording" | "planning" | "clear";

export function useConsumption(props: {
  hass: HomeAssistant;
  entryId: string;
}) {
  const dashboard = inject(SAX_DASHBOARD_KEY);
  const data = shallowRef<ConsumptionData>();
  const pending = ref<Action | "load">();
  const failure = ref<"save" | "get">();
  const selection = shallowRef<Selection>({ days: 1 });
  const ready = computed(() => dashboard?.ready.value ?? true);
  let generation = 0;

  async function load(period = selection.value, action?: Action) {
    if (!ready.value || pending.value) return;
    const id = ++generation;
    pending.value = action ?? "load";
    failure.value = undefined;
    const entry_id = props.entryId;
    const settings = data.value;
    try {
      if (!props.hass.callWS) throw Error();
      if (action && settings) {
        const change =
          action === "clear"
            ? { confirmed: true }
            : { enabled: !settings[action] };
        try {
          await props.hass.callWS({
            type: "sax_power/dashboard/consumption/change",
            entry_id,
            action,
            revision: settings.revision,
            ...change,
          });
        } catch {
          if (id === generation) failure.value = "save";
        }
      }
      if (id !== generation) return;
      const snapshot = await props.hass.callWS<ConsumptionData>({
        type: "sax_power/dashboard/consumption/get",
        entry_id,
        ...period,
      });
      if (!snapshot?.nights?.length) throw Error();
      if (id !== generation) return;
      data.value = snapshot;
      selection.value = period;
    } catch {
      if (id === generation) {
        data.value = undefined;
        // A custom range can age out of retention while the view stays open.
        // With the date fields hidden, Refresh must lead back to a valid period.
        if ("start_date" in selection.value) selection.value = { days: 1 };
        failure.value = "get";
      }
    } finally {
      if (id === generation) pending.value = undefined;
    }
  }
  function change(action: Action, event?: Event) {
    // Native controls toggle before the server replies. Keep the confirmed value.
    if (event && action !== "clear")
      (event.target as HTMLInputElement).checked = !!data.value?.[action];
    if (data.value?.can_edit) void load(selection.value, action);
  }
  watch(
    [
      ready,
      () => props.hass.connection,
      () => props.entryId,
      () =>
        [
          "smartmeter_power",
          "charge_power",
          "discharge_power",
          "soc",
          "battery_capacity",
          "bridge_charge_plan",
        ]
          .map((key) => dashboard?.entity("sensor", key)?.metadata.entity_id)
          .join("|"),
      () =>
        dashboard?.entity("switch", "bridge_charge_enabled")?.metadata
          .can_control,
    ],
    () => {
      generation++;
      data.value = undefined;
      pending.value = undefined;
      if (ready.value) void load();
    },
    { immediate: true },
  );
  const timer = window.setInterval(() => {
    if (
      ready.value &&
      !document.hidden &&
      !failure.value &&
      "days" in selection.value
    )
      void load();
  }, 60000);
  onBeforeUnmount(() => {
    generation++;
    window.clearInterval(timer);
  });
  return { data, pending, failure, load, change, selection };
}
