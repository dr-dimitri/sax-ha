<script setup lang="ts">
import { computed, inject, nextTick, ref, useId, watch } from "vue";
import { SAX_DASHBOARD_KEY, type DashboardEntity } from "../ha";
import { displayTime, normalizeTime, timeSeconds } from "../time";
import type { HomeAssistant, TariffConfiguration } from "../types";
import {
  icons,
  priceMethods,
  timeMethods,
  ruleChoices,
  type RuleMethod,
} from "../charging-rule";
import DashboardIcon from "./DashboardIcon.vue";
import ChargingNumberFields from "./ChargingNumberFields.vue";
import FixedTimeChargingInput from "./FixedTimeChargingInput.vue";
import ChargingRulePreview from "./ChargingRulePreview.vue";
import ChargingRuleMonths from "./ChargingRuleMonths.vue";
import ChargingRuleSolar from "./ChargingRuleSolar.vue";
import StorageEfficiencyFields from "./StorageEfficiencyFields.vue";

const props = defineProps<{
  hass?: HomeAssistant;
  tariffType: TariffConfiguration["tariff_type"];
  selected: RuleMethod | null;
  control?: DashboardEntity | null;
  automatic?: boolean | null;
}>();
const emit = defineEmits<{ apply: [] }>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const profile = computed(() => dashboard?.tariff.value);
const de = computed(() => dashboard?.language.value === "de");
const tou = computed(() => props.tariffType === "time_of_use");
const choices = computed(() =>
  ruleChoices(de.value, profile.value?.base_price_ct_kwh),
);
const numbers = ref<InstanceType<typeof ChargingNumberFields>>();
const timeInput = ref<InstanceType<typeof FixedTimeChargingInput>>();
const storage = ref<InstanceType<typeof StorageEfficiencyFields>>();
const months = ref<InstanceType<typeof ChargingRuleMonths>>();
const solar = ref<InstanceType<typeof ChargingRuleSolar>>();
const more = ref(false);
const priceMore = ref(false);
const detailsId = useId();
const revision = ref<string>();
const methodDraft = ref<RuleMethod>();
const method = computed(() => methodDraft.value ?? props.selected);
const timed = computed(() => method.value === "fixed_time");
const withMonths = computed(() => tou.value || timed.value);
const monthsVisited = ref(withMonths.value);
watch(withMonths, (visible) => {
  if (visible) monthsVisited.value = true;
});
const autoDraft = ref<boolean>();
const automatic = computed(() => autoDraft.value ?? props.automatic);
const startDraft = ref<string>();
const start = computed(() => {
  const saved = profile.value?.fixed_time_charging;
  return (
    startDraft.value ??
    displayTime(saved?.start ?? undefined) ??
    (saved?.enabled ? "" : "02:00")
  );
});
const sending = ref(false);
const pending = computed(
  () => sending.value || !!numbers.value?.pending || !!props.control?.pending,
);
const error = ref<
  "invalid" | "failed" | "conflict" | "readonly" | "months" | "tariff" | null
>(null);
const canConfigure = computed(
  () =>
    !!dashboard?.connected.value &&
    dashboard.ready.value &&
    profile.value?.can_configure === true,
);
const canSelect = (key: RuleMethod) => {
  if (pending.value || !props.control?.canControl || !props.selected)
    return false;
  if (key === "fixed_time") return canConfigure.value;
  if (key === "all_low_tariffs")
    return (
      canConfigure.value &&
      profile.value?.base_price_ct_kwh != null &&
      profile.value.feed_in_price_ct_kwh != null
    );
  if (
    !canConfigure.value &&
    (props.selected === "fixed_time" || props.selected === "all_low_tariffs")
  )
    return false;
  const options = props.control.state?.attributes.options;
  return tou.value || (Array.isArray(options) && options.includes(key));
};
function edited() {
  revision.value ??= profile.value?.revision;
  error.value = null;
}
function choose(key: RuleMethod) {
  if (!canSelect(key)) return;
  edited();
  methodDraft.value = key;
  clearMethodError();
}
const fields = computed(() => {
  const german = de.value;
  const key = method.value;
  if (!key || key === "off") return [];
  const limit = {
    key: "max_soc",
    label: german ? "Gesamtgrenze (%)" : "Overall limit (%)",
  };
  const grid = {
    key: "timed_charge_max_soc",
    label:
      key === "bridge"
        ? german
          ? "Maximales Netzladeziel (%)"
          : "Maximum grid charge target (%)"
        : german
          ? "Netzladeziel (%)"
          : "Grid charge target (%)",
  };
  if (withMonths.value) {
    return [
      ...(key === "fixed"
        ? [
            {
              key: "timed_charge_min_soc",
              label: german ? "Ladestart unter (%)" : "Start threshold (%)",
            },
          ]
        : []),
      grid,
      limit,
      ...(key === "bridge"
        ? [
            {
              key: "bridge_charge_min_energy_kwh",
              label: german
                ? "Mindestlademenge (kWh)"
                : "Minimum charging energy (kWh)",
              hint: german
                ? "0 kWh für reine Bedarfsladung oder mindestens 0,5 kWh."
                : "Enter 0 kWh to charge according to need, or at least 0.5 kWh.",
            },
            {
              key: "bridge_charge_soc_buffer",
              label: german ? "SOC-Puffer (%)" : "SOC buffer (%)",
              hint: german
                ? "Akkustand, der bis zum PV-Start möglichst erhalten bleiben soll."
                : "Battery level to preserve until solar production starts.",
            },
          ]
        : []),
    ];
  }
  return [
    {
      key: "max_soc",
      label: german ? "Netz und Solar (%)" : "Grid and solar (%)",
    },
    key === "absolute"
      ? {
          key: "price_charge_max_price",
          label: german
            ? "Höchster Preis zum Laden (ct/kWh)"
            : "Maximum price for charging (ct/kWh)",
        }
      : {
          key: "price_charge_hours",
          label: german
            ? "Maximale Ladezeit je 24 Stunden"
            : "Maximum charging time per 24 hours",
        },
    {
      key: "price_charge_neutral_price",
      extra: true,
      label: german
        ? "Speicher bei günstigem Strom schonen bis (ct/kWh)"
        : "Preserve battery energy below (ct/kWh)",
    },
  ];
});
const message = computed(() => {
  switch (error.value) {
    case "conflict":
      return de.value
        ? "Der Tarif wurde inzwischen geändert. Prüfe deinen Entwurf und übernimm ihn erneut."
        : "The tariff has changed elsewhere. Check your draft and apply it again.";
    case "readonly":
      return de.value
        ? "Zum gemeinsamen Übernehmen dieser Änderungen sind Administratorrechte erforderlich."
        : "Administrator access is required to apply these changes together.";
    case "tariff":
      return de.value
        ? "Prüfe zuerst die Preise und Quellen unter „Tarif“."
        : "Check prices and sources under Tariff first.";
    case "months":
      return de.value
        ? "Ein bearbeiteter Monat ist nicht mehr verfügbar."
        : "A month you edited is no longer available.";
    case "failed":
      return de.value
        ? "Die Änderung ist fehlgeschlagen. Dein Entwurf bleibt erhalten."
        : "The change failed. Your draft is preserved.";
    default:
      return "";
  }
});
function clearMethodError() {
  if (tou.value)
    dashboard?.clearControlError("switch", "bridge_charge_enabled");
  else dashboard?.clearControlError("select", "price_charge_strategy");
}
function reset(cancel = true) {
  if (pending.value || (cancel && numbers.value?.reset() === false))
    return false;
  if (cancel) clearMethodError();
  methodDraft.value = undefined;
  autoDraft.value = undefined;
  startDraft.value = undefined;
  revision.value = undefined;
  error.value = null;
  more.value = false;
  priceMore.value = false;
  solar.value?.reset();
  months.value?.reset();
  storage.value?.reset();
  return true;
}
async function submit(): Promise<boolean> {
  const selected = method.value;
  const tariff = profile.value;
  if (
    !selected ||
    !dashboard ||
    pending.value ||
    !tariff ||
    !dashboard.connected.value ||
    tariff.tariff_type !== props.tariffType
  )
    return false;
  error.value = null;
  if (selected === "fixed_time") {
    startDraft.value = normalizeTime(timeInput.value?.value() ?? start.value);
    if (timeSeconds(start.value) === null) {
      error.value = "invalid";
      timeInput.value?.focus();
      return false;
    }
  }
  const settings = numbers.value?.prepare() ?? null;
  if (!settings) return false;
  const efficiency = storage.value?.prepare();
  if (efficiency === null) {
    more.value = true;
    await nextTick();
    storage.value?.focus();
    return false;
  }
  const patch = withMonths.value ? months.value?.prepare() : undefined;
  if (patch === null) {
    more.value = true;
    error.value = "months";
    return false;
  }
  const changedMonths = patch && Object.keys(patch).length > 0;
  const changedAuto =
    autoDraft.value !== undefined && autoDraft.value !== props.automatic;
  const changedMethod =
    selected !== props.selected ||
    (timed.value &&
      timeSeconds(start.value) !==
        timeSeconds(tariff.fixed_time_charging?.start ?? ""));
  const changedValues = Object.keys(settings).length > 0;
  const solarProfile =
    selected === "smart" || selected === "bridge"
      ? solar.value?.prepare(selected !== props.selected)
      : undefined;
  if (solarProfile === null) return false;
  const joint =
    changedMethod || efficiency || changedMonths || changedAuto || solarProfile;
  if (!joint && !changedValues) return reset(false);
  // REQ-VUE-ELECTRICITY-TARIFF: A lone numeric edit retains HA device
  // permissions. A combined draft must never be split across service calls.
  if (!joint && !timed.value && selected !== "all_low_tariffs") {
    if (!(await numbers.value?.submit())) return false;
    return reset(false);
  }
  if (changedMethod && !canSelect(selected)) {
    error.value = "readonly";
    return false;
  }
  if (
    changedMethod &&
    !changedValues &&
    !efficiency &&
    !changedMonths &&
    !changedAuto &&
    !solarProfile &&
    !timed.value &&
    selected !== "all_low_tariffs" &&
    props.selected !== "fixed_time" &&
    props.selected !== "all_low_tariffs"
  ) {
    const saved = tou.value
      ? await dashboard.perform(
          "switch",
          "bridge_charge_enabled",
          selected === "bridge",
        )
      : await dashboard.perform("select", "price_charge_strategy", selected);
    return saved && reset(false);
  }
  if (!canConfigure.value) {
    error.value = "readonly";
    return false;
  }
  const request: TariffConfiguration = {
    tariff_type: props.tariffType,
    revision: revision.value ?? tariff.revision,
  };
  if (changedMethod || changedValues) {
    if (selected === "fixed_time")
      request.fixed_time_charging = { enabled: true, start: start.value };
    else request.charging_method = selected;
  }
  if (solarProfile) request.profile = solarProfile;
  if (changedValues) request.charging_settings = settings;
  if (efficiency) request.storage_charging = efficiency;
  if (changedMonths) request.charging_months = patch;
  if (changedAuto) request.automation_enabled = autoDraft.value;
  sending.value = true;
  try {
    await dashboard.configureTariff(request);
  } catch (cause) {
    const code = (cause as { code?: string })?.code;
    if (code === "pv_sensor_missing" || code === "bridge_pv_start_required")
      solar.value?.fail("source");
    else if (code === "invalid_pv_factor") solar.value?.fail("share");
    else
      error.value =
        code === "conflict"
          ? "conflict"
          : code === "bridge_tariff_required"
            ? "tariff"
            : "failed";
    if (code === "conflict") {
      try {
        revision.value = (await dashboard.loadTariff()).revision;
      } catch {
        /* The draft still belongs to the old revision. */
      }
    }
    return false;
  } finally {
    sending.value = false;
  }
  return reset(false);
}
defineExpose({ submit, reset, pending });
</script>

<template>
  <div
    class="rule-editor"
    :class="tou ? 'tou-charging-editor' : 'dynamic-charging-editor'"
    :aria-busy="pending"
  >
    <div class="rule-columns">
      <section>
        <h3>{{ de ? "Wann laden?" : "When to charge?" }}</h3>
        <div
          class="rule-choices"
          :class="tou ? 'tou-charging-methods' : 'dynamic-charging-methods'"
          role="group"
          :aria-label="de ? 'Ladeart' : 'Charging method'"
          :aria-busy="pending"
        >
          <button
            v-for="key in tou ? timeMethods : priceMethods"
            :key="key"
            type="button"
            :data-method="tou ? key : undefined"
            :data-strategy="tou ? undefined : key"
            :aria-pressed="method === key"
            :disabled="!canSelect(key)"
            @click="choose(key)"
          >
            <DashboardIcon :name="icons[key]" />
            <span
              ><strong>{{ choices[key][0] }}</strong
              ><small>{{ choices[key][1] }}</small></span
            >
            <i aria-hidden="true">{{ method === key ? "✓" : "" }}</i>
          </button>
        </div>
      </section>
      <section class="rule-values">
        <h3>
          {{
            timed
              ? de
                ? "Zeit & Ladeziele"
                : "Time & targets"
              : tou
                ? de
                  ? "Wie viel laden?"
                  : "How much to charge?"
                : method === "off"
                  ? de
                    ? "Preisstrategie aus"
                    : "Price strategy off"
                  : de
                    ? "Preis & Ladegrenze"
                    : "Price & charge limit"
          }}
        </h3>
        <p v-if="method && !timed" class="rule-explanation">
          {{ choices[method][2] }}
        </p>
        <FixedTimeChargingInput
          v-if="timed"
          ref="timeInput"
          :model-value="start"
          :disabled="pending || !canConfigure"
          :error="error === 'invalid' ? error : null"
          @update:model-value="
            edited();
            startDraft = $event;
          "
          @apply="emit('apply')"
        />
        <ChargingRuleSolar
          v-if="tou"
          v-show="method === 'bridge'"
          ref="solar"
          :hass="hass"
          :disabled="pending || !canConfigure"
          :dynamic="false"
          @edit="edited"
        />
        <div
          :class="tou ? 'tou-charging-limits' : 'dynamic-charging-limits'"
          @input="edited"
        >
          <ChargingNumberFields
            ref="numbers"
            :fields="fields"
            :soc-threshold-applies="method === 'fixed'"
            :check-start-on-apply="method === 'fixed' && selected !== 'fixed'"
            :disabled="sending || control?.pending"
            :expanded="priceMore"
            @reveal="priceMore = true"
            @apply="emit('apply')"
          >
            <template #before-extra>
              <button
                type="button"
                class="rule-expand"
                :aria-expanded="priceMore"
                @click="priceMore = !priceMore"
              >
                <DashboardIcon name="savings" />
                {{ de ? "Weitere Einstellungen" : "More settings" }}
                <small>{{
                  method === "smart"
                    ? de
                      ? "PV & Speicher"
                      : "Solar & battery"
                    : de
                      ? "Speicher schonen"
                      : "Preserve energy"
                }}</small>
                <DashboardIcon name="next" />
              </button>
            </template>
          </ChargingNumberFields>
        </div>
        <ChargingRuleSolar
          v-if="!tou"
          v-show="method === 'smart' && priceMore"
          ref="solar"
          :hass="hass"
          :disabled="pending || !canConfigure"
          dynamic
          @reveal="priceMore = true"
          @edit="edited"
          @apply="emit('apply')"
        />
        <ChargingRulePreview
          v-if="method && method !== 'off'"
          :method="method"
          :values="numbers?.values ?? {}"
          :start="start"
          :automatic="automatic"
          :empty="withMonths && months?.empty"
          :storage="storage?.draft"
        />
        <div v-show="withMonths" v-if="monthsVisited" class="rule-advanced">
          <button
            type="button"
            class="rule-expand"
            :aria-expanded="more"
            :aria-controls="detailsId"
            @click="more = !more"
          >
            <DashboardIcon name="calendar" />
            {{
              tou
                ? de
                  ? "Monate & Wirkungsgrad"
                  : "Months & efficiency"
                : de
                  ? "Aktive Monate"
                  : "Active months"
            }}
            <small>{{ months?.summary }}</small>
            <DashboardIcon name="next" />
          </button>
          <div :id="detailsId" v-show="more" class="rule-details">
            <ChargingRuleMonths
              ref="months"
              :disabled="pending || !canConfigure"
              @edit="edited"
            />
            <StorageEfficiencyFields
              v-if="tou"
              ref="storage"
              :disabled="pending || !canConfigure"
              @edit="edited"
              @apply="emit('apply')"
            />
          </div>
        </div>
      </section>
    </div>
    <p v-if="control?.canControl && !canConfigure" class="electricity-muted">
      {{
        de
          ? "Für die gemeinsame Übernahme, Quellen, Automatik und Monate brauchst du Administratorrechte."
          : "Administrator access is required for combined changes, sources, automation and months."
      }}
    </p>
    <div class="rule-footer">
      <label class="status-switch">
        <input
          type="checkbox"
          role="switch"
          :checked="automatic === true"
          :indeterminate="automatic == null"
          :disabled="pending || !canConfigure || automatic == null"
          @change="
            edited();
            autoDraft = ($event.target as HTMLInputElement).checked;
          "
        />
        {{ de ? "Netzautomatik" : "Grid automation" }}
      </label>
      <span>{{
        de
          ? "Änderungen gelten erst nach dem Übernehmen."
          : "Changes take effect only when applied."
      }}</span>
    </div>
    <p v-if="message" class="electricity-error" role="alert">{{ message }}</p>
    <p v-if="sending" role="status" aria-live="polite">
      {{ de ? "Laderegel wird übernommen …" : "Applying charging rule …" }}
    </p>
  </div>
</template>

<style>
.rule-editor {
  --rule-tint: color-mix(in srgb, var(--sax-green) 7%, var(--sax-surface));
  color: var(--primary-text-color);
}
.rule-draft-tag {
  display: block;
  color: var(--sax-green);
  margin: 7px 0 0;
  font-weight: 550;
  font-size: 14px;
}
.rule-columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 22px;
}
.rule-columns section {
  min-width: 0;
}
.rule-values {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.rule-editor .rule-columns h3 {
  margin: 0;
  font-size: 20px;
  letter-spacing: -0.3px;
}
.rule-editor .rule-columns p {
  margin: 0;
  line-height: 1.45;
}
.rule-choices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 14px;
}
.rule-choices button[aria-pressed] {
  display: grid;
  grid-template-columns: 1fr auto;
  align-content: start;
  align-items: center;
  text-align: left;
  gap: 7px;
  min-width: 0;
  min-height: 74px;
  padding: 12px;
  border: 1px solid var(--sax-border);
  border-radius: 14px;
  color: inherit;
  line-height: 1.35;
  overflow-wrap: anywhere;
  hyphens: manual;
}
.rule-choices button svg,
.rule-editor .rule-expand svg {
  color: var(--sax-green);
}
.rule-choices button span {
  grid-row: 2;
  grid-column: 1/-1;
}
.rule-choices button strong,
.rule-choices button small {
  display: block;
}
.rule-choices button small,
.rule-expand small,
.rule-explanation,
.rule-footer span {
  font-size: 14px;
  color: var(--sax-muted);
}
.rule-choices small {
  margin-top: 3px;
}
.rule-choices button i {
  border-radius: 50%;
  border: 1px solid var(--sax-border);
  width: 20px;
  height: 20px;
  display: grid;
  align-content: center;
  justify-content: center;
  font-style: normal;
  font-size: 14px;
}
.rule-choices button[aria-pressed="true"] {
  border-color: var(--sax-green);
  box-shadow: inset 0 0 0 1px var(--sax-green);
  background: var(--rule-tint);
}
.rule-choices [aria-pressed="true"] i {
  background: var(--sax-green);
  color: var(--sax-surface);
  border-color: transparent;
}
.rule-editor :is(button, input):focus-visible {
  outline: 3px solid var(--primary-color);
  outline-offset: 3px;
}
.rule-choices button:not(:disabled):hover {
  border-color: var(--sax-green);
}
.rule-editor .charging-number-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.rule-editor .charging-number-fields > .entity-control {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  flex-wrap: nowrap;
  gap: 6px;
  padding: 0;
  min-width: 0;
  border: 0;
  background: transparent;
  box-shadow: none;
}
.rule-editor .entity-control__description {
  flex: 1 0 auto;
  min-width: 0;
}
.rule-editor .entity-control__input input[type="number"] {
  box-sizing: border-box;
  width: 100%;
  font-size: 18px;
  font-weight: 550;
  border-radius: 10px;
  background: var(--sax-surface);
  border-color: var(--sax-border);
}
.rule-editor .entity-control__feedback:empty {
  display: none;
}
.rule-editor .entity-control__name {
  font-size: 14px;
  line-height: 1.3;
}
.rule-editor .entity-control__value {
  font-size: 13px;
}
.rule-editor .entity-control__value[id$="-value"]:not([hidden])::before {
  content: "Bisher · ";
}
.rule-editor:lang(en)
  .entity-control__value[id$="-value"]:not([hidden])::before {
  content: "Saved · ";
}
.rule-editor
  .charging-number-fields
  > :is(
    .rule-expand,
    .rule-solar-source,
    [data-field="price_charge_neutral_price"]
  ) {
  grid-column: 1/-1;
}
.rule-editor .fixed-time-charging-input {
  margin: 0;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
}
.rule-editor .fixed-time-charging-input p {
  grid-column: 1/-1;
  font-size: 14px;
}
.rule-editor .rule-expand {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 8px;
  min-width: 0;
  text-align: left;
  padding: 10px 0;
  border: 0;
  border-block-start: 1px solid var(--sax-border);
  border-radius: 0;
  color: inherit;
  font-weight: 550;
}
.rule-expand small {
  margin-inline-start: auto;
  font-weight: 400;
}
.rule-expand[aria-expanded="true"] svg:last-child {
  transform: rotate(90deg);
}
.rule-editor .rule-warning {
  border-inline-start: 3px solid #d59a38;
  padding-inline-start: 12px;
}
.rule-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px 18px;
  border-top: 1px solid var(--sax-border);
  padding-top: 14px;
  margin-top: 16px;
}
.rule-footer .status-switch {
  min-height: 44px;
}
@container sax-content (min-width:760px) {
  .rule-columns {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.45fr);
    gap: clamp(22px, 3cqw, 42px);
  }
  .rule-choices {
    grid-template-columns: minmax(0, 1fr);
  }
  .rule-choices button[aria-pressed] {
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-content: center;
    gap: 12px;
    padding: 14px;
  }
  .rule-choices button span {
    grid-row: 1;
    grid-column: 2;
  }
  .rule-choices button[data-strategy="off"] {
    min-height: 54px;
  }
  .rule-choices button[data-strategy="off"] small {
    display: none;
  }
  .rule-editor
    .charging-number-fields:has(> [data-field="timed_charge_min_soc"]) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@container sax-content (max-width:759px) {
  .rule-choices button[data-strategy="off"] {
    grid-column: 1/-1;
    min-height: 46px;
    grid-template-columns: auto 1fr auto;
  }
  .rule-choices button[data-strategy="off"] span {
    grid-column: 2;
    grid-row: 1;
  }
  .rule-choices button[data-strategy="off"] small {
    display: none;
  }
  .rule-editor .rule-expand small {
    font-size: 12px;
  }
  .rule-editor
    .charging-number-fields:has(> [data-field="timed_charge_min_soc"])
    [data-field="max_soc"] {
    grid-column: 1/-1;
  }
  .electricity-rules .editor-actions {
    flex-wrap: wrap;
  }
}
</style>
