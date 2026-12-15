export const tabs = [
  { path: "allgemein", de: "Übersicht", en: "Overview", icon: "overview" },
  { path: "laden", de: "Laden", en: "Charging", icon: "battery" },
  { path: "pv-prognose", de: "PV-Prognose", en: "PV forecast", icon: "sun" },
  { path: "stromtarif", de: "Tarif", en: "Tariff", icon: "tariff" },
  { path: "ersparnis", de: "Bilanz", en: "Savings", icon: "balance" },
] as const;

export const pages = [
  { path: "allgemein", de: "Übersicht", en: "Overview" },
  { path: "laden", de: "Laden", en: "Charging" },
  {
    path: "verbrauchsprognose",
    de: "Verbrauchsprognose",
    en: "Consumption forecast",
    parent: "laden",
  },
  {
    path: "netzdienliches-laden",
    de: "Ladepause",
    en: "Charging pause",
    parent: "laden",
  },
  { path: "pv-prognose", de: "PV-Prognose", en: "PV forecast" },
  { path: "stromtarif", de: "Stromtarif", en: "Electricity tariff" },
  {
    path: "tarifvergleich",
    de: "Tarifvergleich",
    en: "Tariff comparison",
    parent: "stromtarif",
  },
  { path: "ersparnis", de: "Bilanz", en: "Savings" },
] as const;

export type PagePath = (typeof pages)[number]["path"];

export type Language = "de" | "en";

export function tabPath(path: string, basePath: string): string {
  const pathname = path.split(/[?#]/, 1)[0].replace(/\/+$/, "");
  const relativePath = pathname.startsWith(`${basePath}/`)
    ? pathname.slice(basePath.length)
    : pathname === basePath
      ? ""
      : pathname;
  return relativePath.replace(/^\//, "") || tabs[0].path;
}

export const messages = {
  de: {
    navigation: "Dashboard-Bereiche",
    menu: "Seitenleiste öffnen",
    loading: "Home Assistant wird geladen …",
    missingEntry:
      "Diesem Dashboard ist noch kein SAX-Power-Gerät zugeordnet. Bitte laden Sie die Integration neu.",
    notFound: "Bereich nicht gefunden",
    notFoundDescription:
      "Dieser Dashboard-Bereich ist nicht verfügbar. Wählen Sie einen der oben angezeigten Bereiche.",
    returnToOverview: "Zur Übersicht",
  },
  en: {
    navigation: "Dashboard sections",
    menu: "Open sidebar",
    loading: "Loading Home Assistant …",
    missingEntry:
      "No SAX Power device is assigned to this dashboard yet. Please reload the integration.",
    notFound: "Section not found",
    notFoundDescription:
      "This dashboard section is unavailable. Choose one of the sections above.",
    returnToOverview: "Back to overview",
  },
} satisfies Record<Language, Record<string, string>>;
