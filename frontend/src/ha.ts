import {
  computed,
  onScopeDispose,
  reactive,
  readonly,
  ref,
  shallowRef,
  watch,
  type ComputedRef,
  type InjectionKey,
  type Ref,
} from "vue";
import type {
  DashboardEntityMetadata,
  DashboardMetadata,
  EnergyConfiguration,
  EnergySources,
  EntityDomain,
  HassEntity,
  GridServingForecastSource,
  HomeAssistant,
  TariffDraft,
  TariffConfiguration,
  TariffPriceSeries,
  TariffProfile,
  Unsubscribe,
} from "./types";
import { finiteValue } from "./savings";

const messages = {
  de: {
    unavailable: "Nicht verfügbar",
    unknown: "Unbekannt",
    disconnected: "Keine Verbindung zu Home Assistant.",
    loadFailed: "Die SAX Power Entitäten konnten nicht geladen werden.",
    forbidden: "Diese Entität kann derzeit nicht bedient werden.",
    invalid: "Bitte einen gültigen Wert im erlaubten Bereich eingeben.",
    timedSocOrder:
      "Das Netzladeziel muss mindestens so hoch wie der Ladestart sein.",
    failed:
      "Die Änderung ist fehlgeschlagen. Bitte den aktuellen Zustand prüfen und erneut versuchen.",
    bridgePvRequired:
      "Öffne unter „Preise & Zeiten“ die Bearbeitung und ergänze die Solarprognose. Die bisherige Ladeweise bleibt erhalten.",
    bridgeTariffRequired:
      "Richte zuerst einen zeitvariablen Tarif mit gültigen Preisen ein. Die bisherige Ladeweise bleibt erhalten.",
    on: "Ein",
    off: "Aus",
  },
  en: {
    unavailable: "Unavailable",
    unknown: "Unknown",
    disconnected: "Disconnected from Home Assistant.",
    loadFailed: "The SAX Power entities could not be loaded.",
    forbidden: "This entity cannot be controlled at the moment.",
    invalid: "Please enter a valid value within the allowed range.",
    timedSocOrder:
      "The grid charge target must be at least as high as the start threshold.",
    failed: "The change failed. Please check the current state and try again.",
    bridgePvRequired:
      "Open Edit under Prices & times and add the solar forecast. The previous charging method is preserved.",
    bridgeTariffRequired:
      "First set up a time-of-use tariff with valid prices. The previous charging method is preserved.",
    on: "On",
    off: "Off",
  },
} as const;

type ErrorKey =
  | "disconnected"
  | "loadFailed"
  | "forbidden"
  | "invalid"
  | "timedSocOrder"
  | "failed"
  | "bridgePvRequired"
  | "bridgeTariffRequired";

export interface DashboardEntity {
  metadata: DashboardEntityMetadata;
  state: HassEntity | undefined;
  available: boolean;
  name: string;
  displayValue: string;
  canControl: boolean;
  pending: boolean;
  error: string | null;
}

export interface SaxDashboard {
  language: ComputedRef<"de" | "en">;
  ready: Readonly<Ref<boolean>>;
  connected: Readonly<Ref<boolean>>;
  error: ComputedRef<string | null>;
  entity(domain: EntityDomain, key: string): DashboardEntity | null;
  perform(domain: EntityDomain, key: string, value: unknown): Promise<boolean>;
  performChargingSettings(values: Record<string, string>): Promise<boolean>;
  clearControlError(domain: EntityDomain, key: string): void;
  ownIds: ComputedRef<ReadonlySet<string>>;
  energy: Readonly<Ref<EnergyConfiguration | null>>;
  saveEnergy(
    sources: EnergySources | null,
    revision: number,
  ): Promise<EnergyConfiguration>;
  tariff: Readonly<Ref<TariffProfile | null>>;
  loadTariff(): Promise<TariffProfile>;
  saveTariff(draft: TariffDraft): Promise<TariffProfile>;
  configureTariff(configuration: TariffConfiguration): Promise<TariffProfile>;
  loadTariffSeries(day: "today" | "tomorrow"): Promise<TariffPriceSeries>;
  loadGridServingForecast(): Promise<GridServingForecastSource>;
  saveGridServingForecast(
    source: Pick<GridServingForecastSource, "pv_sensor" | "revision">,
  ): Promise<GridServingForecastSource>;
  performTimeWindow(
    kind: "timed_charge" | "grid_serving",
    start: string,
    end: string,
  ): Promise<boolean>;
}

export const SAX_DASHBOARD_KEY: InjectionKey<SaxDashboard> =
  Symbol("sax-dashboard");

interface Action {
  pending: boolean;
  error: ErrorKey | null;
}

function normalizedTime(value: unknown): string | null {
  if (
    typeof value !== "string" ||
    (value.length !== 5 && value.length !== 8) ||
    !/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(value)
  ) {
    return null;
  }
  return value.length === 5 ? `${value}:00` : value;
}

function displayValue(
  hass: HomeAssistant | undefined,
  metadata: DashboardEntityMetadata,
  state: HassEntity | undefined,
  language: "de" | "en",
  connected: boolean,
): string {
  const text = messages[language];
  if (!connected || !state || state.state === "unavailable") {
    return text.unavailable;
  }
  if (state.state === "unknown") return text.unknown;
  if (hass?.formatEntityState) return hass.formatEntityState(state);
  if (metadata.states[state.state]) return metadata.states[state.state];
  if (state.attributes.device_class === "date") {
    const date = new Date(`${state.state}T00:00:00Z`);
    if (
      /^\d{4}-\d{2}-\d{2}$/.test(state.state) &&
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === state.state
    ) {
      try {
        return new Intl.DateTimeFormat(
          hass?.locale?.language ?? hass?.language ?? language,
          { dateStyle: "medium", timeZone: "UTC" },
        ).format(date);
      } catch {
        return state.state;
      }
    }
    return state.state;
  }
  if (state.attributes.device_class === "timestamp") {
    const timestamp = new Date(state.state);
    if (!Number.isNaN(timestamp.getTime())) {
      try {
        return new Intl.DateTimeFormat(
          hass?.locale?.language ?? hass?.language ?? language,
          {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: hass?.config?.time_zone,
            hour12:
              hass?.locale?.time_format === "am_pm"
                ? true
                : hass?.locale?.time_format === "twenty_four"
                  ? false
                  : undefined,
          },
        ).format(timestamp);
      } catch {
        return state.state;
      }
    }
  }
  if (metadata.domain === "switch" || metadata.domain === "binary_sensor") {
    if (state.state === "on" || state.state === "off") return text[state.state];
  }
  const value = state.state.trim() === "" ? NaN : Number(state.state);
  if (Number.isFinite(value)) {
    const numberLocale =
      (
        {
          comma_decimal: "en-US",
          decimal_comma: "de-DE",
          space_comma: "fr-FR",
        } as Record<string, string>
      )[hass?.locale?.number_format ?? ""] ??
      hass?.locale?.language ??
      hass?.language ??
      language;
    let formatted: string;
    try {
      formatted = new Intl.NumberFormat(numberLocale, {
        maximumFractionDigits: 20,
        useGrouping: hass?.locale?.number_format !== "none",
      }).format(value);
    } catch {
      formatted = String(value);
    }
    const unit = state.attributes.unit_of_measurement;
    return typeof unit === "string" && unit
      ? `${formatted} ${unit}`
      : formatted;
  }
  return state.state;
}

function serviceCall(
  entity: DashboardEntity,
  value: unknown,
): { service: string; data: Record<string, unknown> } | null {
  const attrs = entity.state?.attributes ?? {};
  switch (entity.metadata.domain) {
    case "switch":
      return typeof value === "boolean"
        ? { service: value ? "turn_on" : "turn_off", data: {} }
        : null;
    case "number": {
      if (
        (typeof value !== "number" && typeof value !== "string") ||
        (typeof value === "string" && value.trim() === "")
      ) {
        return null;
      }
      const number = Number(value);
      const { min, max, step } = attrs;
      if (
        !Number.isFinite(number) ||
        typeof min !== "number" ||
        !Number.isFinite(min) ||
        typeof max !== "number" ||
        !Number.isFinite(max) ||
        typeof step !== "number" ||
        !Number.isFinite(step) ||
        step <= 0 ||
        min > max ||
        number < min ||
        (typeof attrs.min_positive === "number" &&
          number > 0 &&
          number < attrs.min_positive) ||
        number > max
      ) {
        return null;
      }
      const steps = (number - min) / step;
      if (
        !Number.isFinite(steps) ||
        Math.abs(steps - Math.round(steps)) > 1e-7
      ) {
        return null;
      }
      return { service: "set_value", data: { value: number } };
    }
    case "time": {
      const time = normalizedTime(value);
      return time ? { service: "set_value", data: { time } } : null;
    }
    case "select":
      return typeof value === "string" &&
        Array.isArray(attrs.options) &&
        attrs.options.includes(value)
        ? { service: "select_option", data: { option: value } }
        : null;
    default:
      return null;
  }
}

export function useSaxDashboard(
  getHass: () => HomeAssistant | undefined,
  getEntryId: () => string | undefined,
): SaxDashboard {
  const language = computed(() =>
    getHass()?.language.toLowerCase().startsWith("de") ? "de" : "en",
  );
  const tariff = shallowRef<TariffProfile | null>(null);
  const ready = ref(false);
  const connected = ref(false);
  const errorKey = ref<ErrorKey | null>(null);
  const error = computed(() =>
    errorKey.value ? messages[language.value][errorKey.value] : null,
  );
  const energy = shallowRef<EnergyConfiguration | null>(null);
  const metadata = shallowRef<readonly DashboardEntityMetadata[]>([]);
  const actions = reactive(new Map<string, Action>());
  const running = reactive(new Map<string, Action>());
  const operationKey = (domain: EntityDomain, key: string) =>
    JSON.stringify([getEntryId(), domain, key]);
  let generation = 0;

  function reset(invalidateSession = true): void {
    if (invalidateSession) {
      generation += 1;
      tariff.value = null;
    }
    ready.value = false;
    metadata.value = [];
    for (const [id, action] of actions) {
      if (!action.pending) actions.delete(id);
      else action.error = null;
    }
  }

  const stop = watch(
    [() => getHass()?.connection, getEntryId, () => getHass()?.language],
    ([connection, entryId, locale], old, cleanup) => {
      const newSession = connection !== old?.[0] || entryId !== old?.[1];
      // A reconnect may keep the draft, a new HA session must not inherit sensor IDs.
      if (newSession) energy.value = null;
      reset(newSession);
      errorKey.value = null;
      connected.value = connection?.connected ?? false;
      if (!connection || !entryId) return;

      let disposed = false;
      let unsubscribe: Unsubscribe | undefined;
      let subscriptionGeneration = 0;

      function release(unsub: Unsubscribe): void {
        try {
          void Promise.resolve(unsub()).catch(() => {
            // A closed socket has already dropped its backend subscriptions.
          });
        } catch {
          // A connection can close between the cleanup request and its send.
        }
      }

      function invalidate(invalidateSession = true): void {
        subscriptionGeneration += 1;
        reset(invalidateSession);
        if (unsubscribe) release(unsubscribe);
        unsubscribe = undefined;
      }

      function subscribe(): void {
        if (disposed || !connection || !connection.connected) return;
        invalidate(false);
        connected.value = true;
        errorKey.value = null;
        const current = subscriptionGeneration;
        // REQ-VUE-ENTITY-BINDING: own resubscription prevents duplicate streams.
        void connection
          .subscribeMessage<DashboardMetadata>(
            (message) => {
              if (
                disposed ||
                current !== subscriptionGeneration ||
                !connected.value
              ) {
                return;
              }
              metadata.value = message.entities;
              energy.value = message.energy_flow ?? null;
              const currentIds = new Set(
                message.entities.map((item) => item.entity_id),
              );
              for (const id of actions.keys()) {
                if (!currentIds.has(id) && !actions.get(id)?.pending)
                  actions.delete(id);
              }
              ready.value = true;
              errorKey.value = null;
            },
            {
              type: "sax_power/dashboard/subscribe",
              entry_id: entryId,
              language: locale || "en",
            },
            { resubscribe: false },
          )
          .then((unsub) => {
            if (disposed || current !== subscriptionGeneration) {
              release(unsub);
            } else {
              unsubscribe = unsub;
            }
          })
          .catch(() => {
            if (!disposed && current === subscriptionGeneration) {
              reset();
              errorKey.value = "loadFailed";
            }
          });
      }

      function disconnect(): void {
        if (disposed) return;
        connected.value = false;
        invalidate();
        errorKey.value = "disconnected";
      }

      connection.addEventListener("ready", subscribe);
      connection.addEventListener("disconnected", disconnect);
      connection.addEventListener("reconnect-error", disconnect);
      if (connection.connected) subscribe();
      else errorKey.value = "disconnected";

      cleanup(() => {
        disposed = true;
        connection.removeEventListener("ready", subscribe);
        connection.removeEventListener("disconnected", disconnect);
        connection.removeEventListener("reconnect-error", disconnect);
        invalidate(
          getHass()?.connection !== connection || getEntryId() !== entryId,
        );
      });
    },
    { immediate: true, flush: "sync" },
  );

  onScopeDispose(() => {
    stop();
    reset();
    connected.value = false;
  });

  function entity(domain: EntityDomain, key: string): DashboardEntity | null {
    const item = metadata.value.find(
      (entry) => entry.domain === domain && entry.key === key,
    );
    if (!item) return null;
    const hass = getHass();
    const state = hass?.states[item.entity_id];
    const available =
      connected.value &&
      !!state &&
      state.state !== "unknown" &&
      state.state !== "unavailable";
    const action =
      running.get(operationKey(domain, key)) ?? actions.get(item.entity_id);
    return {
      metadata: item,
      state,
      available,
      name:
        item.name ??
        (typeof state?.attributes.friendly_name === "string"
          ? state.attributes.friendly_name
          : item.key),
      displayValue: displayValue(
        hass,
        item,
        state,
        language.value,
        connected.value,
      ),
      canControl: available && item.can_control && !!hass?.callService,
      pending: action?.pending ?? false,
      error: action?.error ? messages[language.value][action.error] : null,
    };
  }

  async function perform(
    domain: EntityDomain,
    key: string,
    value: unknown,
  ): Promise<boolean> {
    const item = entity(domain, key);
    if (!item) return false;
    if (item.pending) return false;
    const action: Action = reactive({ pending: false, error: null });
    actions.set(item.metadata.entity_id, action);
    const hass = getHass();
    if (!item.canControl || !hass?.callService || !ready.value) {
      action.error = "forbidden";
      return false;
    }
    const call = serviceCall(item, value);
    if (!call) {
      action.error = "invalid";
      return false;
    }
    if (
      domain === "number" &&
      (key === "timed_charge_max_soc" || key === "timed_charge_min_soc")
    ) {
      const changingTarget = key === "timed_charge_max_soc";
      const other = entity(
        "number",
        changingTarget ? "timed_charge_min_soc" : "timed_charge_max_soc",
      );
      const confirmed = other?.available
        ? finiteValue(other.state?.state)
        : null;
      const proposed = Number(call.data.value);
      if (
        confirmed !== null &&
        (changingTarget ? proposed < confirmed : proposed > confirmed)
      ) {
        action.error = "timedSocOrder";
        return false;
      }
    }
    action.pending = true;
    const operation = operationKey(domain, key);
    running.set(operation, action);
    const current = generation;
    const isCurrent = () =>
      current === generation &&
      actions.get(item.metadata.entity_id) === action &&
      entity(domain, key)?.metadata.entity_id === item.metadata.entity_id;
    try {
      await hass.callService(
        domain,
        call.service,
        call.data,
        { entity_id: item.metadata.entity_id },
        false,
      );
      return isCurrent();
    } catch (cause) {
      if (isCurrent()) {
        action.error = "failed";
        if (
          cause &&
          typeof cause === "object" &&
          "translation_domain" in cause &&
          cause.translation_domain === "sax_power" &&
          "translation_key" in cause
        ) {
          if (
            domain === "number" &&
            cause.translation_key === "timed_charge_soc_order"
          )
            action.error = "timedSocOrder";
          else if (domain === "switch" && key === "bridge_charge_enabled") {
            if (cause.translation_key === "bridge_pv_start_required")
              action.error = "bridgePvRequired";
            else if (cause.translation_key === "bridge_tariff_required")
              action.error = "bridgeTariffRequired";
          }
        }
      }
      return false;
    } finally {
      action.pending = false;
      if (running.get(operation) === action) running.delete(operation);
    }
  }

  async function performTimeWindow(
    kind: "timed_charge" | "grid_serving",
    start: string,
    end: string,
  ): Promise<boolean> {
    const keys = [`${kind}_start`, `${kind}_end`];
    const items = keys.map((key) => entity("time", key));
    if (items.some((item) => item?.pending)) return false;
    const action: Action = reactive({ pending: false, error: null });
    for (const item of items) {
      if (item) actions.set(item.metadata.entity_id, action);
    }
    const deviceId = items[0]?.metadata.device_id;
    const hass = getHass();
    if (
      !ready.value ||
      !hass?.callService ||
      !deviceId ||
      items.some(
        (item) => !item?.canControl || item.metadata.device_id !== deviceId,
      )
    ) {
      action.error = "forbidden";
      return false;
    }
    const normalizedStart = normalizedTime(start);
    const normalizedEnd = normalizedTime(end);
    if (!normalizedStart || !normalizedEnd) {
      action.error = "invalid";
      return false;
    }
    const entityIds = items.map((item) => item!.metadata.entity_id);
    const operations = keys.map((key) => operationKey("time", key));
    action.pending = true;
    for (const operation of operations) running.set(operation, action);
    const current = generation;
    const isCurrent = () =>
      current === generation &&
      entityIds.every((id, index) => {
        const currentItem = entity("time", keys[index]!);
        return (
          actions.get(id) === action &&
          currentItem?.metadata.entity_id === id &&
          currentItem.metadata.device_id === deviceId
        );
      });
    try {
      await hass.callService(
        "sax_power",
        `set_${kind}_window`,
        { device_id: deviceId, start: normalizedStart, end: normalizedEnd },
        undefined,
        false,
      );
      return isCurrent();
    } catch {
      if (isCurrent()) action.error = "failed";
      return false;
    } finally {
      action.pending = false;
      for (const operation of operations) {
        if (running.get(operation) === action) running.delete(operation);
      }
    }
  }

  async function performChargingSettings(
    values: Record<string, string>,
  ): Promise<boolean> {
    const allowed = new Set([
      "max_soc",
      "timed_charge_min_soc",
      "timed_charge_max_soc",
      "bridge_charge_min_energy_kwh",
      "bridge_charge_soc_buffer",
      "price_charge_max_price",
      "price_charge_hours",
      "price_charge_neutral_price",
    ]);
    const keys = Object.keys(values);
    if (!keys.length || keys.some((key) => !allowed.has(key))) return false;
    const items = keys.map((key) => entity("number", key));
    if (items.some((item) => item?.pending)) return false;
    const action: Action = reactive({ pending: false, error: null });
    for (const item of items) {
      if (item) actions.set(item.metadata.entity_id, action);
    }
    const deviceId = items[0]?.metadata.device_id;
    const hass = getHass();
    if (
      !ready.value ||
      !hass?.callService ||
      !deviceId ||
      items.some(
        (item) => !item?.canControl || item.metadata.device_id !== deviceId,
      )
    ) {
      action.error = "forbidden";
      return false;
    }
    const data: Record<string, number> = {};
    const proposedGlobal =
      values.max_soc === undefined
        ? finiteValue(entity("number", "max_soc")?.state?.state)
        : finiteValue(values.max_soc);
    for (let index = 0; index < keys.length; index++) {
      const key = keys[index]!;
      const item = items[index]!;
      const checked =
        key === "timed_charge_max_soc" && proposedGlobal !== null
          ? {
              ...item,
              state: {
                ...item.state!,
                attributes: { ...item.state!.attributes, max: proposedGlobal },
              },
            }
          : item;
      const call = serviceCall(checked, values[key]);
      if (!call) {
        action.error = "invalid";
        return false;
      }
      data[key] = Number(call.data.value);
    }
    const usesStartThreshold =
      !tariff.value?.fixed_time_charging?.enabled &&
      !(
        tariff.value?.tariff_type === "time_of_use" &&
        (tariff.value.all_low_tariffs_enabled ||
          entity("switch", "bridge_charge_enabled")?.state?.state === "on")
      );
    if (
      usesStartThreshold &&
      (data.timed_charge_min_soc !== undefined ||
        data.timed_charge_max_soc !== undefined)
    ) {
      const start =
        data.timed_charge_min_soc ??
        finiteValue(entity("number", "timed_charge_min_soc")?.state?.state);
      const target =
        data.timed_charge_max_soc ??
        finiteValue(entity("number", "timed_charge_max_soc")?.state?.state);
      if (start === null || target === null) {
        action.error = "invalid";
        return false;
      }
      if (target < start) {
        action.error = "timedSocOrder";
        return false;
      }
    }
    const entityIds = items.map((item) => item!.metadata.entity_id);
    const operations = keys.map((key) => operationKey("number", key));
    action.pending = true;
    for (const operation of operations) running.set(operation, action);
    const current = generation;
    const isCurrent = () =>
      current === generation &&
      entityIds.every((id, index) => {
        const item = entity("number", keys[index]!);
        return (
          actions.get(id) === action &&
          item?.metadata.entity_id === id &&
          item.metadata.device_id === deviceId
        );
      });
    try {
      await hass.callService(
        "sax_power",
        "set_charging_settings",
        { device_id: deviceId, ...data },
        undefined,
        false,
      );
      return isCurrent();
    } catch (cause) {
      if (isCurrent()) {
        const failure = cause as {
          translation_domain?: unknown;
          translation_key?: unknown;
          translation_placeholders?: { field?: unknown };
        } | null;
        const invalidField =
          failure?.translation_domain === "sax_power" &&
          failure.translation_key === "invalid_charging_setting" &&
          typeof failure.translation_placeholders?.field === "string"
            ? failure.translation_placeholders.field
            : null;
        if (invalidField && keys.includes(invalidField)) {
          for (let index = 0; index < keys.length; index++) {
            actions.set(
              entityIds[index]!,
              reactive({
                pending: false,
                error: keys[index] === invalidField ? "invalid" : null,
              }),
            );
          }
          return false;
        }
        action.error =
          cause &&
          typeof cause === "object" &&
          "translation_domain" in cause &&
          cause.translation_domain === "sax_power" &&
          "translation_key" in cause &&
          cause.translation_key === "timed_charge_soc_order"
            ? "timedSocOrder"
            : "failed";
      }
      return false;
    } finally {
      action.pending = false;
      for (const operation of operations) {
        if (running.get(operation) === action) running.delete(operation);
      }
    }
  }

  let tariffReadSequence = 0;
  let tariffWrite: {
    generation: number;
    promise: Promise<TariffProfile>;
    refreshAutomation: boolean;
  } | null = null;

  let tariffRead: {
    generation: number;
    sequence: number;
    promise: Promise<TariffProfile>;
  } | null = null;

  async function tariffRequest(
    draft?: TariffDraft | TariffConfiguration,
  ): Promise<TariffProfile> {
    const hass = getHass();
    const entryId = getEntryId();
    if (!connected.value) throw { code: "disconnected" };
    if (!ready.value || !hass?.callWS || !entryId) throw { code: "forbidden" };
    const callWS = hass.callWS.bind(hass);
    const current = generation;
    if (!draft && tariffWrite?.generation === current)
      return tariffWrite.promise;
    const request = ++tariffReadSequence;
    const response = callWS<TariffProfile>({
      type: `sax_power/dashboard/tariff/${draft ? ("tariff_type" in draft ? "configure" : "save") : "get"}`,
      entry_id: entryId,
      ...draft,
    });
    function checkedProfile(profile: TariffProfile): TariffProfile {
      if (current !== generation || !connected.value)
        throw { code: "disconnected" };
      if (!profile || typeof profile.revision !== "string")
        throw { code: "failed" };
      return profile;
    }
    function automationChanged(): boolean {
      return (
        tariffWrite?.promise === operation &&
        tariffWrite.refreshAutomation &&
        current === generation &&
        connected.value &&
        ready.value
      );
    }
    async function refreshAutomation(
      profile?: TariffProfile,
    ): Promise<TariffProfile | undefined> {
      // REQ-VUE-ELECTRICITY-TARIFF: hold write completion until changes newer
      // than its response snapshot are confirmed, including changes during GET.
      while (automationChanged()) {
        tariffWrite!.refreshAutomation = false;
        tariffReadSequence++;
        profile = checkedProfile(
          await callWS<TariffProfile>({
            type: "sax_power/dashboard/tariff/get",
            entry_id: entryId,
          }),
        );
      }
      return profile;
    }
    let operation!: Promise<TariffProfile>;
    operation = (async (): Promise<TariffProfile> => {
      try {
        let profile: TariffProfile;
        try {
          profile = checkedProfile(await response);
        } catch (cause) {
          if (draft && automationChanged()) {
            try {
              let latest: TariffProfile | undefined;
              do {
                latest = await refreshAutomation(latest);
              } while (automationChanged());
              if (latest) {
                tariffReadSequence++;
                tariff.value = checkedProfile(latest);
              }
            } catch {
              // Keep the original write failure and the last confirmed profile.
            }
          }
          throw cause;
        }
        // REQ-VUE-ELECTRICITY-TARIFF: a delayed read must never undo a confirmed write.
        if (!draft && request !== tariffReadSequence) {
          if (tariffWrite?.generation === current) return tariffWrite.promise;
          if (
            tariffRead?.generation === current &&
            tariffRead.sequence !== request
          )
            return tariffRead.promise;
          return tariff.value ?? profile;
        }
        if (draft) {
          while (automationChanged()) {
            profile = checkedProfile((await refreshAutomation(profile))!);
          }
          tariffReadSequence++;
        }
        tariff.value = profile;
        return profile;
      } finally {
        if (tariffWrite?.promise === operation) tariffWrite = null;
        if (tariffRead?.promise === operation) tariffRead = null;
      }
    })();
    if (draft)
      tariffWrite = {
        generation: current,
        promise: operation,
        refreshAutomation: false,
      };
    else
      tariffRead = {
        generation: current,
        sequence: request,
        promise: operation,
      };
    return operation;
  }

  watch(
    [
      () => entity("switch", "timed_charge_enabled")?.metadata.entity_id,
      () => entity("switch", "timed_charge_enabled")?.state?.state,
      () => entity("switch", "price_charge_enabled")?.metadata.entity_id,
      () => entity("switch", "price_charge_enabled")?.state?.state,
    ],
    () => {
      if (!connected.value || !ready.value) return;
      if (tariffWrite?.generation === generation) {
        tariffWrite.refreshAutomation = true;
      } else if (tariff.value) {
        // REQ-VUE-ELECTRICITY-TARIFF: HA telemetry can arrive after our own
        // acknowledgement; confirm with the backend instead of undoing it.
        void tariffRequest().catch(() => {});
      }
    },
    { flush: "sync" },
  );

  async function loadTariffSeries(
    day: "today" | "tomorrow",
  ): Promise<TariffPriceSeries> {
    const hass = getHass();
    const entryId = getEntryId();
    if (!connected.value) throw { code: "disconnected" };
    if (!ready.value || !hass?.callWS || !entryId) throw { code: "forbidden" };
    const current = generation;
    const result = await hass.callWS<TariffPriceSeries>({
      type: "sax_power/dashboard/tariff/series",
      entry_id: entryId,
      day,
    });
    if (current !== generation || !connected.value)
      throw { code: "disconnected" };
    if (
      !result ||
      !Array.isArray(result.slots) ||
      typeof result.start !== "string"
    )
      throw { code: "failed" };
    return result;
  }

  async function gridServingForecastRequest(
    source?: Pick<GridServingForecastSource, "pv_sensor" | "revision">,
  ): Promise<GridServingForecastSource> {
    const hass = getHass();
    const entryId = getEntryId();
    if (!connected.value) throw { code: "disconnected" };
    if (!ready.value || !hass?.callWS || !entryId) throw { code: "forbidden" };
    const current = generation;
    const result = await hass.callWS<GridServingForecastSource>({
      type: `sax_power/dashboard/grid_serving/${source ? "save" : "get"}`,
      entry_id: entryId,
      ...source,
    });
    if (current !== generation || !connected.value)
      throw { code: "disconnected" };
    if (
      !result ||
      typeof result.revision !== "string" ||
      typeof result.can_edit !== "boolean" ||
      !(result.pv_sensor === null || typeof result.pv_sensor === "string")
    )
      throw { code: "failed" };
    return result;
  }

  async function saveEnergy(
    sources: EnergySources | null,
    revision: number,
  ): Promise<EnergyConfiguration> {
    const hass = getHass();
    const entryId = getEntryId();
    if (!connected.value || !ready.value) throw { code: "disconnected" };
    if (!hass?.callWS || !entryId || !energy.value?.can_edit)
      throw { code: "forbidden" };
    const current = generation;
    const result = await hass.callWS<EnergyConfiguration>({
      type: "sax_power/dashboard/energy_flow/save",
      entry_id: entryId,
      sources,
      revision,
    });
    if (current !== generation || !connected.value)
      throw { code: "disconnected" };
    if (!result?.sources || !Number.isInteger(result.revision))
      throw { code: "failed" };
    if (energy.value && result.revision >= energy.value.revision)
      energy.value = result;
    return result;
  }

  return {
    language,
    ownIds: computed(
      () => new Set(metadata.value.map((item) => item.entity_id)),
    ),
    energy: computed(() => energy.value),
    saveEnergy,
    ready: readonly(ready),
    connected: readonly(connected),
    error,
    entity,
    perform,
    performChargingSettings,
    clearControlError: (domain, key) => {
      const item = entity(domain, key);
      const action = item && actions.get(item.metadata.entity_id);
      if (action && !action.pending) action.error = null;
    },
    performTimeWindow,
    tariff: computed(() => tariff.value),
    loadTariff: () => tariffRequest(),
    saveTariff: (draft) => tariffRequest(draft),
    configureTariff: (configuration) => tariffRequest(configuration),
    loadTariffSeries,
    loadGridServingForecast: () => gridServingForecastRequest(),
    saveGridServingForecast: (source) => gridServingForecastRequest(source),
  };
}
