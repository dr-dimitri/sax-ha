import { computed, ref, watch } from "vue";

const styles = ["ring", "glass", "segments"] as const;
export type BatteryStyle = (typeof styles)[number];

export function useBatteryStyle(entryId: () => string | undefined) {
  // REQ-VUE-GENERAL: persist the image independently of the bundle version and language.
  const key = computed(
    () => "sax_power.battery_style." + (entryId() ?? "preview"),
  );
  const variant = ref<BatteryStyle>("ring");
  const temporary = ref(false);
  watch(
    key,
    (storageKey) => {
      temporary.value = false;
      try {
        const saved = window.localStorage.getItem(storageKey);
        variant.value = styles.find((style) => style === saved) ?? "ring";
      } catch {
        variant.value = "ring";
      }
    },
    { immediate: true },
  );

  function cycle() {
    variant.value =
      styles[(styles.indexOf(variant.value) + 1) % styles.length]!;
    try {
      window.localStorage.setItem(key.value, variant.value);
      temporary.value = false;
    } catch {
      // Private or restricted browsers may allow reading but refuse writes.
      temporary.value = true;
    }
  }
  return { variant, cycle, temporary };
}
