<script setup lang="ts">
import EditorActions from "./EditorActions.vue";
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  ref,
  shallowRef,
  useId,
  watch,
} from "vue";
import { SAX_DASHBOARD_KEY } from "../ha";

const props = defineProps<{
  domain: "switch" | "number" | "time" | "select";
  entityKey: string;
  label?: string;
  confirmSwitch?: boolean;
  hideConfirmedLabel?: boolean;
  monthTile?: boolean;
  timeUnit?: boolean;
}>();
const emit = defineEmits<{ applied: [] }>();

const dashboard = inject(SAX_DASHBOARD_KEY);
const entity = computed(() => dashboard?.entity(props.domain, props.entityKey));
const id = useId();
const inputId = `sax-control-${id}`;
const statusId = `sax-status-${id}`;
const valueId = `sax-value-${id}`;
const draft = ref("");
const dialog = ref<HTMLDialogElement>();
const draftInput = ref<HTMLInputElement>();
const confirmation = shallowRef<{
  entityId: string;
  domain: string;
  key: string;
  sourceState: string;
  desired: boolean;
} | null>(null);
const state = computed(() => entity.value?.state?.state ?? "");
const attributes = computed(() => entity.value?.state?.attributes ?? {});
const options = computed(() => {
  const values = attributes.value.options;
  return Array.isArray(values)
    ? values.filter((value): value is string => typeof value === "string")
    : [];
});
const language = computed(() => dashboard?.language.value ?? "en");
const descriptionIds = computed(() =>
  props.domain === "switch" ? statusId : `${valueId} ${statusId}`,
);
const confirmedDisplayValue = computed(() => {
  const value = entity.value?.displayValue;
  const showTimeUnit =
    props.timeUnit &&
    props.domain === "time" &&
    language.value === "de" &&
    entity.value?.available &&
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(state.value);
  return showTimeUnit ? `${value} Uhr` : value;
});
const text = computed(() =>
  language.value === "de"
    ? {
        apply: "Übernehmen",
        confirmed: "Bestätigter Wert",
        disconnected: "Keine Verbindung zu Home Assistant",
        unavailable: "Nicht verfügbar",
        readOnly: "Keine Berechtigung zum Ändern",
        pending: "Änderung wird an Home Assistant gesendet …",
        cancel: "Abbrechen",
        confirmationTitle: confirmation.value?.desired
          ? "Speicher einschalten?"
          : "Speicher ausschalten?",
        confirmationQuestion: confirmation.value?.desired
          ? "Möchten Sie den Speicher wirklich einschalten?"
          : "Möchten Sie den Speicher wirklich ausschalten?",
      }
    : {
        apply: "Apply",
        confirmed: "Confirmed value",
        disconnected: "Disconnected from Home Assistant",
        unavailable: "Unavailable",
        readOnly: "You do not have permission to change this setting",
        pending: "Sending change to Home Assistant …",
        cancel: "Cancel",
        confirmationTitle: confirmation.value?.desired
          ? "Turn on the battery?"
          : "Turn off the battery?",
        confirmationQuestion: confirmation.value?.desired
          ? "Do you really want to turn on the battery?"
          : "Do you really want to turn off the battery?",
      },
);

const blocked = computed(
  () =>
    !entity.value?.canControl ||
    entity.value.pending ||
    (props.monthTile && state.value !== "on" && state.value !== "off"),
);
const status = computed(() => {
  if (!dashboard?.connected.value) return text.value.disconnected;
  if (!entity.value?.available) return text.value.unavailable;
  if (props.monthTile && state.value !== "on" && state.value !== "off")
    return text.value.unavailable;
  if (!entity.value.metadata.can_control) return text.value.readOnly;
  return entity.value.pending ? text.value.pending : "";
});

function initialDraft(value: string): string {
  if (!entity.value?.available) return "";
  return props.domain === "time" ? minute(value) : value;
}

function minute(value: string): string {
  return /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(value)
    ? value.slice(0, 5)
    : "";
}

function changeDraft(event: Event): void {
  const input = event.target as HTMLInputElement;
  draft.value = props.domain === "time" ? minute(input.value) : input.value;
  // REQ-VUE-ENTITY-BINDING: rewriting a number loses native partial input/cursor.
  if (props.domain === "time") input.value = draft.value;
}

watch(
  [() => entity.value?.metadata.entity_id, () => state.value],
  ([, value]) => {
    draft.value = initialDraft(value);
  },
  { immediate: true },
);

function numberAttribute(key: "min" | "max" | "step"): number | undefined {
  const value = attributes.value[key];
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : undefined;
}

function optionLabel(value: string): string {
  return entity.value?.metadata.states[value] ?? value;
}

function cancelDraft(): void {
  if (entity.value?.pending) return;
  draft.value = initialDraft(state.value);
  // REQ-VUE-ENTITY-BINDING: reset native partial values even if the draft is unchanged.
  if (draftInput.value) draftInput.value.value = draft.value;
  dashboard?.clearControlError(props.domain, props.entityKey);
}

async function submitDraft(): Promise<void> {
  if (
    blocked.value ||
    !dashboard ||
    (props.domain !== "number" && props.domain !== "time")
  )
    return;
  const applied = await dashboard.perform(
    props.domain,
    props.entityKey,
    props.domain === "time" && draft.value ? `${draft.value}:00` : draft.value,
  );
  if (applied) emit("applied");
}

function cancelConfirmation(): void {
  confirmation.value = null;
  if (dialog.value?.open) dialog.value.close();
}

function closedConfirmation(): void {
  if (!dialog.value?.open) confirmation.value = null;
}

// REQ-VUE-GENERAL: confirmation applies only to the state and entity shown.
watch(
  [
    () => entity.value?.metadata.entity_id,
    state,
    blocked,
    () => props.domain,
    () => props.entityKey,
    () => props.confirmSwitch,
  ],
  cancelConfirmation,
  { flush: "sync" },
);
onBeforeUnmount(cancelConfirmation);

async function confirmChange(): Promise<void> {
  const request = confirmation.value;
  cancelConfirmation();
  if (
    !request ||
    blocked.value ||
    !dashboard ||
    request.entityId !== entity.value?.metadata.entity_id ||
    request.sourceState !== state.value ||
    request.domain !== props.domain ||
    request.key !== props.entityKey
  )
    return;
  await dashboard.perform(props.domain, props.entityKey, request.desired);
}

async function changeSwitch(event: Event): Promise<void> {
  const input = event.target as HTMLInputElement;
  const desired = input.checked;
  // REQ-VUE-ENTITY-BINDING: service acknowledgement is not a state update.
  input.checked = state.value === "on";
  if (blocked.value || !dashboard) return;
  if (props.confirmSwitch && entity.value) {
    const request = {
      entityId: entity.value.metadata.entity_id,
      domain: props.domain,
      key: props.entityKey,
      sourceState: state.value,
      desired,
    };
    confirmation.value = request;
    await nextTick();
    if (confirmation.value === request && !blocked.value)
      dialog.value?.showModal();
    return;
  }
  await dashboard.perform(props.domain, props.entityKey, desired);
}

async function changeSelect(event: Event): Promise<void> {
  const input = event.target as HTMLSelectElement;
  const desired = input.value;
  input.value = state.value;
  if (blocked.value || !dashboard) return;
  await dashboard.perform(props.domain, props.entityKey, desired);
}
</script>

<template>
  <form
    v-if="entity"
    class="entity-control"
    :class="{
      'entity-control--month': monthTile,
      'entity-control--selected':
        monthTile && entity.available && state === 'on',
    }"
    :aria-busy="entity.pending"
    @submit.prevent="submitDraft"
  >
    <label
      v-if="monthTile && domain === 'switch'"
      :for="inputId"
      class="entity-control__switch-target entity-control__month-target"
    >
      <span class="entity-control__name">{{ label ?? entity.name }}</span>
      <input
        :id="inputId"
        type="checkbox"
        role="switch"
        :checked="entity.available && state === 'on'"
        :indeterminate="
          !entity.available || (state !== 'on' && state !== 'off')
        "
        :disabled="blocked"
        :aria-describedby="statusId"
        @change="changeSwitch"
      />
    </label>
    <template v-else>
      <div class="entity-control__description">
        <label :for="inputId" class="entity-control__name">{{
          label ?? entity.name
        }}</label>
        <p
          v-if="domain !== 'switch'"
          :id="valueId"
          class="entity-control__value"
          :hidden="
            entityKey === 'grid_serving_forecast_threshold' &&
            entity.available &&
            !entity.pending &&
            !entity.error &&
            draft === state
          "
        >
          <span v-if="!hideConfirmedLabel">{{ text.confirmed }}:</span>
          {{ confirmedDisplayValue }}
        </p>
      </div>

      <div class="entity-control__input">
        <label
          v-if="domain === 'switch'"
          :for="inputId"
          class="entity-control__switch-target"
        >
          <input
            :id="inputId"
            type="checkbox"
            role="switch"
            :checked="state === 'on'"
            :indeterminate="
              !entity.available || (state !== 'off' && state !== 'on')
            "
            :disabled="blocked"
            :aria-describedby="descriptionIds"
            @change="changeSwitch"
          />
        </label>
        <select
          v-else-if="domain === 'select'"
          :id="inputId"
          :value="entity.available ? state : ''"
          :disabled="blocked"
          :aria-describedby="descriptionIds"
          @change="changeSelect"
        >
          <option v-if="!entity.available" value="" disabled>
            {{ text.unavailable }}
          </option>
          <option v-for="option in options" :key="option" :value="option">
            {{ optionLabel(option) }}
          </option>
        </select>
        <template v-else>
          <input
            ref="draftInput"
            :id="inputId"
            :value="draft"
            :type="domain === 'number' ? 'number' : 'time'"
            :min="domain === 'number' ? numberAttribute('min') : undefined"
            :max="domain === 'number' ? numberAttribute('max') : undefined"
            :step="domain === 'number' ? numberAttribute('step') : 60"
            :disabled="blocked"
            :aria-describedby="descriptionIds"
            :aria-invalid="!!entity.error"
            required
            @input="changeDraft"
            @invalid.prevent="submitDraft"
          />
          <EditorActions
            ><button
              type="submit"
              :disabled="blocked || (domain === 'time' && draft === '')"
            >
              {{ text.apply }}</button
            ><button
              type="button"
              :disabled="entity.pending"
              @click="cancelDraft"
            >
              {{ text.cancel }}
            </button></EditorActions
          >
        </template>
      </div>
    </template>

    <div :id="statusId" class="entity-control__feedback">
      <p v-if="entity.error" class="entity-control__error" role="alert">
        {{ entity.error }}
      </p>
      <p v-else-if="status" role="status">{{ status }}</p>
    </div>
    <dialog
      v-if="confirmSwitch"
      ref="dialog"
      class="entity-control__confirmation"
      :aria-labelledby="`${id}-confirmation-title`"
      :aria-describedby="`${id}-confirmation-question`"
      @cancel.prevent="cancelConfirmation"
      @close="closedConfirmation"
    >
      <h3 :id="`${id}-confirmation-title`">{{ text.confirmationTitle }}</h3>
      <p :id="`${id}-confirmation-question`">{{ text.confirmationQuestion }}</p>
      <EditorActions class="entity-control__confirmation-actions">
        <button
          type="button"
          :disabled="blocked || !confirmation"
          @click="confirmChange"
        >
          {{ text.apply }}
        </button>
        <button type="button" autofocus @click="cancelConfirmation">
          {{ text.cancel }}
        </button>
      </EditorActions>
    </dialog>
  </form>
</template>
