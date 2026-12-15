import { computed, inject, onBeforeUnmount, ref, shallowRef, watch } from "vue";
import { SAX_DASHBOARD_KEY } from "./ha";
import type { HomeAssistant } from "./types";

export interface Roof {
  name: string;
  kwp: number | "";
  tilt: number | "";
  azimuth: number | "";
  efficiency: number | "";
}
interface Plant {
  roofs: Roof[];
  inverter_kw: number | null | "";
}
interface Sources {
  tomorrow: string | null;
  remaining: string | null;
  bridge: string | null;
}
export interface YieldForecast {
  today?: number | null;
  tomorrow: number | null;
  remaining: number | null;
  now_kw?: number | null;
  next_hour?: number | null;
  hours?: { start: string; kw: number | null }[];
  days?: string[];
}
export interface PvSnapshot {
  internal: boolean;
  can_edit: boolean;
  revision: string;
  plant?: Plant | null;
  external?: Sources;
  bridge_sources?: string[];
  bridge_required?: boolean;
  status?: "waiting" | "available" | "error";
  fetched_at?: string;
  forecast?: YieldForecast;
  time_zone: string;
}

export function usePvForecast(props: {
  hass: HomeAssistant;
  entryId: string;
  language: "de" | "en";
}) {
  const dashboard = inject(SAX_DASHBOARD_KEY);
  const ready = computed(() => dashboard?.ready.value ?? true);
  const current = shallowRef<PvSnapshot>();
  const saving = ref(false);
  const saved = ref(false);
  const error = ref("");
  const draft = ref<{
    internal: boolean;
    plant: Plant;
    external: Sources;
    revision: string;
  }>();
  let generation = 0;
  let reading = false;
  let reload = false;

  function newRoof(index: number): Roof {
    return {
      name: (props.language === "de" ? "Dach " : "Roof ") + index,
      kwp: "",
      tilt: 30,
      azimuth: 180,
      efficiency: 90,
    };
  }
  function reset() {
    const data = current.value;
    error.value = "";
    saved.value = false;
    draft.value =
      data?.can_edit && data.external
        ? {
            internal: data.internal,
            revision: data.revision,
            plant: data.plant
              ? {
                  inverter_kw: data.plant.inverter_kw,
                  roofs: data.plant.roofs.map((roof) => ({ ...roof })),
                }
              : { inverter_kw: null, roofs: [newRoof(1)] },
            external: { ...data.external },
          }
        : undefined;
  }
  function change() {
    saved.value = false;
    if (error.value !== "conflict") error.value = "";
  }
  const dirty = computed(() => {
    const d = draft.value,
      active = current.value;
    if (!d || !active) return false;
    return (
      d.internal !== active.internal ||
      (d.internal
        ? JSON.stringify({
            ...d.plant,
            inverter_kw:
              d.plant.inverter_kw === "" ? null : d.plant.inverter_kw,
          }) !==
          JSON.stringify({
            inverter_kw: active.plant?.inverter_kw,
            roofs: active.plant?.roofs,
          })
        : JSON.stringify(d.external) !== JSON.stringify(active.external))
    );
  });

  async function request(save = false) {
    if (
      !ready.value ||
      saving.value ||
      (save &&
        (!current.value?.can_edit ||
          !dirty.value ||
          error.value === "conflict"))
    )
      return;
    if (reading && !save) {
      reload = true;
      return;
    }
    const token = ++generation;
    reading = !save;
    saving.value = save;
    const d = draft.value;
    if (save) change();
    try {
      if (!props.hass.callWS) throw Error();
      const result = await props.hass.callWS<PvSnapshot>({
        type: "sax_power/dashboard/pv_forecast/" + (save ? "save" : "get"),
        entry_id: props.entryId,
        ...(save &&
          d && {
            revision: d.revision,
            internal: d.internal,
            ...(d.internal
              ? {
                  plant: {
                    roofs: d.plant.roofs.map((roof) => ({ ...roof })),
                    inverter_kw:
                      d.plant.inverter_kw === "" ? null : d.plant.inverter_kw,
                  },
                }
              : { external: { ...d.external } }),
          }),
      });
      if (token !== generation) return;
      if (
        typeof result?.revision !== "string" ||
        typeof result.internal !== "boolean" ||
        typeof result.can_edit !== "boolean"
      )
        throw Error();
      const editing = dirty.value;
      const changed = current.value?.revision !== result.revision;
      current.value = result;
      if (save || !result.can_edit || !d || (changed && !editing)) {
        reset();
        saved.value = save;
        if (save || (changed && d))
          void dashboard?.loadTariff().catch(() => {});
      } else if (d.revision !== result.revision) {
        error.value = "conflict";
      } else if (error.value === "load") error.value = "";
    } catch (reason) {
      if (token !== generation) return;
      const code =
        reason && typeof reason === "object" && "code" in reason
          ? String(reason.code)
          : "";
      if (code === "forbidden") {
        current.value = undefined;
        draft.value = undefined;
      }
      if (code === "forbidden" || save) error.value = code || "save";
      else if (error.value !== "conflict") error.value = "load";
    } finally {
      if (token === generation) {
        reading = saving.value = false;
        if (reload) {
          reload = false;
          void request();
        }
      }
    }
  }

  watch(
    [ready, () => props.hass.connection, () => props.entryId],
    ([online], previous) => {
      generation++;
      reading = saving.value = reload = false;
      if (
        previous &&
        (previous[1] !== props.hass.connection || previous[2] !== props.entryId)
      ) {
        current.value = draft.value = undefined;
      }
      if (online) void request();
    },
    { immediate: true },
  );
  watch(
    [
      () => current.value?.revision,
      () => {
        const state = dashboard?.entity(
          "sensor",
          "charging_pv_forecast",
        )?.state;
        const pause = dashboard?.entity(
          "sensor",
          "grid_serving_forecast",
        )?.state;
        return [
          state?.attributes.last_successful_update,
          state?.attributes.reading_status,
          state?.attributes.internal_pv,
          state?.attributes.source_entity_id,
          pause?.attributes.internal_pv,
          pause?.attributes.source_entity_id,
          // The internal remaining yield decreases on every device poll.
          // Refresh that estimate on the minute and when new weather arrives.
          current.value?.internal ? undefined : pause?.state,
          ...(current.value?.internal
            ? []
            : [
                current.value?.external?.remaining,
                current.value?.external?.tomorrow,
              ]
          ).map((id) => id && props.hass.states[id]?.state),
        ].join("|");
      },
    ],
    ([revision], [previous]) => {
      if (!current.value || revision !== previous) return;
      if (saving.value) reload = true;
      else void request();
    },
  );
  const timer = window.setInterval(() => {
    if (!document.hidden) void request();
  }, 60000);
  onBeforeUnmount(() => {
    generation++;
    window.clearInterval(timer);
  });
  return {
    current,
    draft,
    saving,
    saved,
    error,
    ready,
    dirty,
    request,
    newRoof,
    reset,
    change,
  };
}
