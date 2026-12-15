<script setup lang="ts">
import {
  computed,
  KeepAlive,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  useHost,
  watch,
} from "vue";
import DashboardIcon from "./components/DashboardIcon.vue";
import SectionArt from "./components/SectionArt.vue";
import { messages, pages, tabPath, tabs } from "./tabs";
import { SAX_DASHBOARD_KEY, useSaxDashboard } from "./ha";
import GeneralView from "./views/GeneralView.vue";
import GridServingView from "./views/GridServingView.vue";
import ElectricityTariffView from "./views/ElectricityTariffView.vue";
import TariffComparisonView from "./views/TariffComparisonView.vue";
import SavingsView from "./views/SavingsView.vue";
import PvForecastView from "./views/PvForecastView.vue";
import ConsumptionView from "./views/ConsumptionView.vue";
import type { HomeAssistant, PanelInfo, PanelRoute } from "./types";

const props = defineProps<{
  hass?: HomeAssistant;
  narrow?: boolean;
  panel?: PanelInfo;
  route?: PanelRoute;
}>();

const host = useHost();
const dashboard = useSaxDashboard(
  () => props.hass,
  () => props.panel?.config?.entry_id,
);
provide(SAX_DASHBOARD_KEY, dashboard);
const language = computed(() =>
  props.hass?.language.toLowerCase().startsWith("de") ? "de" : "en",
);
const text = computed(() => messages[language.value]);
const showSidebarButton = computed(
  () =>
    !props.hass?.kioskMode &&
    (props.narrow || props.hass?.dockedSidebar === "always_hidden"),
);
const basePath = computed(() => `/${props.panel?.url_path || "sax-power-vue"}`);
const path = ref(props.route?.path ?? window.location.pathname);
const requestedPath = computed(() => tabPath(path.value, basePath.value));
const activePath = computed(() =>
  ["dynamisches-laden", "ladeautomatik"].includes(requestedPath.value)
    ? "stromtarif"
    : requestedPath.value,
);
const showTariffComparison = computed(
  () => activePath.value === "tarifvergleich",
);
watch(
  [
    () => dashboard.ready.value,
    () => {
      const attrs =
        dashboard.entity("sensor", "economics_current_import_price")?.state
          ?.attributes ?? {};
      return JSON.stringify([
        attrs.tariff_type,
        attrs.base_price_eur_kwh,
        attrs.feed_in_price_eur_kwh,
        attrs.windows,
        attrs.price_sensor_entity_id,
        attrs.all_low_tariffs_enabled,
        attrs.storage_charging,
        dashboard.entity("sensor", "charging_pv_forecast")?.state?.attributes
          .internal_pv,
        dashboard.entity("sensor", "charging_pv_forecast")?.state?.attributes
          .source_entity_id,
      ]);
    },
  ],
  ([ready]) => {
    if (ready) void dashboard.loadTariff().catch(() => {});
  },
  { immediate: true },
);
const activePage = computed(() =>
  pages.find((page) => page.path === activePath.value),
);
const activeTab = computed(() => {
  const page = activePage.value;
  return page && "parent" in page ? page.parent : page?.path;
});
const heading = ref<HTMLElement>();

watch(
  () => props.route?.path,
  (value) => {
    if (value !== undefined) path.value = value;
  },
);

watch(
  [requestedPath, activePath],
  ([requested, active]) => {
    if (requested === active) return;
    const target = `${basePath.value}/${active}`;
    path.value = target;
    window.history.replaceState(null, "", target);
    window.dispatchEvent(
      new CustomEvent("location-changed", { detail: { replace: true } }),
    );
    void nextTick(() => heading.value?.focus());
  },
  { immediate: true },
);

function syncLocation(): void {
  path.value = window.location.pathname;
}

onMounted(() => {
  window.addEventListener("popstate", syncLocation);
  window.addEventListener("location-changed", syncLocation);
});

onBeforeUnmount(() => {
  window.removeEventListener("popstate", syncLocation);
  window.removeEventListener("location-changed", syncLocation);
});

function navigate(event: MouseEvent, target: string): void {
  if (
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }
  event.preventDefault();
  if (window.location.pathname !== target) {
    window.history.pushState(null, "", target);
    window.dispatchEvent(
      new CustomEvent("location-changed", { detail: { replace: false } }),
    );
  }
  syncLocation();
  void nextTick(() => heading.value?.focus());
}

function openSidebar(): void {
  host?.dispatchEvent(
    new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }),
  );
}
</script>

<template>
  <div class="dashboard" :class="{ narrow }" :lang="language">
    <div class="topbar">
      <header class="header">
        <button
          v-if="showSidebarButton"
          class="menu-button"
          type="button"
          :aria-label="text.menu"
          @click="openSidebar"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div class="brand">
          <span class="brand-icon"><DashboardIcon name="battery" /></span>
          <span>SAX Power</span>
        </div>
      </header>

      <nav class="navigation" :aria-label="text.navigation">
        <a
          v-for="tab in tabs"
          :key="tab.path"
          :href="`${basePath}/${tab.path}`"
          :aria-current="
            activeTab === tab.path
              ? activePath === tab.path
                ? 'page'
                : 'location'
              : undefined
          "
          @click="navigate($event, `${basePath}/${tab.path}`)"
        >
          <DashboardIcon :name="tab.icon" />{{ tab[language] }}
        </a>
      </nav>
    </div>

    <main>
      <p
        v-if="dashboard.error.value && !showTariffComparison"
        class="status"
        role="alert"
      >
        {{ dashboard.error.value }}
      </p>

      <section
        :key="panel?.config?.entry_id"
        class="section"
        :class="{ 'section--overview': activePage && !showTariffComparison }"
        aria-labelledby="section-heading"
      >
        <div class="page-title">
          <h1 id="section-heading" ref="heading" tabindex="-1">
            <SectionArt
              v-if="activePage?.path === 'tarifvergleich'"
              :page="activePage.path"
            />{{ activePage?.[language] ?? text.notFound }}
          </h1>
        </div>
        <KeepAlive>
          <TariffComparisonView
            v-if="showTariffComparison"
            :language="language"
            :hass="hass"
            :storage-scope="panel?.config?.entry_id"
          />
        </KeepAlive>
        <template v-if="!showTariffComparison">
          <p v-if="!hass" class="status" role="status">{{ text.loading }}</p>
          <template v-else-if="!panel?.config?.entry_id">
            <p class="status" role="status">{{ text.missingEntry }}</p>
            <a
              v-if="activePath === 'stromtarif'"
              class="status-link sax-card"
              :href="basePath + '/tarifvergleich'"
              @click="navigate($event, basePath + '/tarifvergleich')"
            >
              {{ language === "de" ? "Tarifvergleich" : "Tariff comparison" }}
            </a>
          </template>
          <GeneralView
            v-else-if="activePath === 'allgemein'"
            :hass="hass"
            :entry-id="panel.config.entry_id"
            :base-path="basePath"
            @navigate="navigate"
          />
          <PvForecastView
            v-else-if="activePath === 'pv-prognose'"
            :hass="hass"
            :entry-id="panel.config.entry_id"
            :language="language"
          />
          <ConsumptionView
            v-else-if="activePath === 'verbrauchsprognose'"
            :hass="hass"
            :entry-id="panel.config.entry_id"
            :language="language"
            :base-path="basePath"
            @navigate="navigate"
          />
          <GridServingView
            v-else-if="activePath === 'netzdienliches-laden'"
            :base-path="basePath"
            @navigate="navigate"
            :hass="hass"
          />
          <ElectricityTariffView
            v-else-if="activePath === 'stromtarif' || activePath === 'laden'"
            :charging-only="activePath === 'laden'"
            :base-path="basePath"
            @navigate="navigate"
            :hass="hass"
          />
          <SavingsView
            v-else-if="activePath === 'ersparnis'"
            :hass="hass"
            :entry-id="panel?.config?.entry_id"
          />
          <div v-else class="status">
            <p>{{ text.notFoundDescription }}</p>
            <a
              :href="`${basePath}/allgemein`"
              @click="navigate($event, `${basePath}/allgemein`)"
            >
              {{ text.returnToOverview }}
            </a>
          </div>
        </template>
      </section>
    </main>
  </div>
</template>

<style src="./cards.css"></style>
<style>
:host {
  display: block;
  height: 100%;
  color: var(--primary-text-color, #152e32);
  background: var(--primary-background-color, #f4f7f7);
  font-family: var(
    --paper-font-body1_-_font-family,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    sans-serif
  );
  font-size: 14px;
}
* {
  box-sizing: border-box;
}
.dashboard {
  --primary-color: var(--sax-green);
  --text-primary-color: var(--sax-surface);
  --sax-surface: var(--card-background-color, #fff);
  --sax-border: var(--ha-card-border-color, var(--divider-color, #dce5e5));
  --sax-muted: var(--secondary-text-color, #556b70);
  --sax-green: color-mix(
    in srgb,
    #009978 58%,
    var(--primary-text-color, #152e32)
  );
  --sax-radius: var(--ha-card-border-radius, 20px);
  --sax-shadow: var(--ha-card-box-shadow, 0 2px 6px rgb(31 56 60 / 4%));
  min-height: 100%;
  accent-color: var(--sax-green);
  container: sax-panel / inline-size;
}
.topbar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
  min-height: 70px;
  padding: 0 clamp(16px, 3cqi, 40px);
  background: var(--sax-surface);
  border-bottom: 1px solid var(--sax-border);
}
.header,
.brand,
.navigation,
.navigation a,
.section-link,
.page-title {
  display: flex;
  align-items: center;
  gap: 9px;
}
.brand {
  white-space: nowrap;
  font-size: 20px;
  letter-spacing: -0.04em;
  font-weight: 620;
}
.brand-icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 11px;
  background: #006e5c;
  color: #fff;
}
.brand-icon svg {
  width: 23px;
  height: 23px;
}
.menu-button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-left: -10px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.menu-button svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
}
.navigation {
  align-self: stretch;
  gap: clamp(8px, 2.2cqi, 32px);
}
.navigation a,
.section-link {
  min-height: 44px;
  color: var(--sax-muted);
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  padding: 8px;
  gap: 7px;
}
.navigation a {
  align-self: stretch;
  border-bottom: 3px solid transparent;
  padding-top: 11px;
}
.navigation a[aria-current] {
  border-color: var(--sax-green);
  color: var(--sax-green);
  font-weight: 650;
}
.navigation a:hover,
.section-link:hover {
  color: var(--sax-green);
  background: color-mix(in srgb, var(--sax-green) 6%, transparent);
}
a {
  color: inherit;
  text-underline-offset: 3px;
}
a:focus-visible,
button:focus-visible,
summary:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: -3px;
}
main {
  max-width: 1360px;
  margin: 0 auto;
  padding: 22px 24px 36px;
}
main:has(.setup-start) {
  padding-bottom: 16px;
}
.section {
  container: sax-content / inline-size;
  overflow-wrap: anywhere;
}
.page-title {
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.section-link {
  color: var(--sax-green);
  border-radius: 11px;
  background: var(--sax-surface);
  border: 1px solid var(--sax-border);
  padding: 8px 14px;
}
.section-link svg {
  width: 16px;
}
.section--overview .page-title {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  margin: 0;
}
h1,
h2 {
  font-weight: 550;
  line-height: 1.35;
  letter-spacing: -0.025em;
}
h1 {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  font-size: 26px;
}
h1:focus {
  outline: none;
}
h2 {
  margin: 0 0 12px;
  font-size: 18px;
}
.status {
  line-height: 1.6;
}
@container sax-panel (max-width:1040px) {
  .topbar {
    grid-template-columns: 1fr auto;
  }
  .navigation {
    gap: 6px;
  }
}
@container sax-panel (max-width:810px) {
  .topbar {
    grid-template-columns: 1fr;
    gap: 0;
    padding: 0 12px;
  }
  .header {
    padding: 8px 2px 2px;
    min-height: 54px;
  }
  .navigation {
    justify-content: space-between;
    gap: 2px;
  }
  .navigation a {
    justify-content: center;
    flex: auto;
    padding-inline: 4px;
    font-size: 14px;
  }
  main {
    padding: 16px 12px 32px;
  }
  h1 {
    gap: 7px;
    font-size: 22px;
  }
  .brand {
    font-size: 18px;
  }
}
@container sax-panel (max-width:610px) {
  .navigation svg {
    display: none;
  }
  .page-title:has(.section-link) h1 {
    font-size: 20px;
  }
  .section-link {
    font-size: 14px;
    padding: 8px;
    gap: 3px;
  }
}
@container sax-panel (max-width: 430px) {
  .navigation a {
    padding-inline: 2px;
    font-size: 13px;
    text-align: center;
  }
}
@container sax-panel (max-width: 365px) {
  .navigation {
    flex-wrap: wrap;
  }
  .navigation a {
    flex: 1 1 30%;
  }
}
@container sax-content (max-width: 360px) {
  .page-title:has(.section-link) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 6px;
  }
  .page-title:has(.section-link) h1 {
    font-size: 18px;
  }
}
</style>
