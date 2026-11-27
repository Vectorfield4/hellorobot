/**
 * Каталог источников для страницы `/sources`.
 *
 * Единственный источник правды — `scripts/sources.json`, тот же файл, который
 * читает news-fetcher. Страница не дублирует список, а группирует его по
 * странам, чтобы было видно, что мир и СНГ покрыты лентами, а не одним
 * агрегатором.
 */
import rawSources from "../../../scripts/sources.json";

export type SourceType = "rss" | "atom" | "hn" | "html-list" | "json-list" | (string & {});

export interface NewsSource {
  name: string;
  url: string;
  type: SourceType;
  lang?: string;
  country?: string;
  weight?: number;
}

export interface SourceGroup {
  country: string;
  label: string;
  cis: boolean;
  sources: NewsSource[];
}

/** Страны СНГ, для которых ведётся отдельный счёт на странице. */
export const CIS_COUNTRIES = ["RU", "BY", "KZ", "UZ", "KG", "AZ", "AM", "MD", "TJ", "TM"] as const;

const CIS = new Set<string>(CIS_COUNTRIES);

/** Порядок групп: СНГ первым, дальше по алфавиту русских названий. */
const COUNTRY_ORDER = ["RU", "BY", "KZ", "UZ", "KG", "AZ", "AM", "MD", "TJ", "TM"];

export const COUNTRY_LABELS: Record<string, string> = {
  RU: "Россия",
  BY: "Беларусь",
  KZ: "Казахстан",
  UZ: "Узбекистан",
  KG: "Кыргызстан",
  AZ: "Азербайджан",
  AM: "Армения",
  MD: "Молдова",
  TJ: "Таджикистан",
  TM: "Туркменистан",
  US: "США",
  CA: "Канада",
  GB: "Великобритания",
  DE: "Германия",
  FR: "Франция",
  IT: "Италия",
  ES: "Испания",
  PL: "Польша",
  NO: "Норвегия",
  DK: "Дания",
  CH: "Швейцария",
  JP: "Япония",
  KR: "Южная Корея",
  CN: "Китай",
  VN: "Вьетнам",
  "-": "Не указана",
};

export const SOURCES = rawSources as NewsSource[];

export function isCis(country?: string): boolean {
  return Boolean(country && CIS.has(country));
}

export function countryLabel(country?: string): string {
  const key = country || "-";
  return COUNTRY_LABELS[key] ?? key;
}

export function sourceTypeLabel(type: string): string {
  switch (type) {
    case "rss":
      return "RSS";
    case "atom":
      return "Atom";
    case "hn":
      return "Hacker News";
    case "html-list":
      return "HTML";
    case "json-list":
      return "JSON API";
    default:
      return type;
  }
}

/** Группы стран в заданном порядке: СНГ сверху, затем по названию. */
export function groupSourcesByCountry(sources: NewsSource[] = SOURCES): SourceGroup[] {
  const byCountry = new Map<string, NewsSource[]>();
  for (const source of sources) {
    const key = source.country || "-";
    const list = byCountry.get(key);
    if (list) list.push(source);
    else byCountry.set(key, [source]);
  }

  const rank = (country: string): number => {
    const index = COUNTRY_ORDER.indexOf(country);
    if (index !== -1) return index;
    if (country === "-") return 10_000;
    return 1_000;
  };

  return [...byCountry.entries()]
    .map(([country, list]) => ({
      country,
      label: countryLabel(country),
      cis: isCis(country),
      sources: [...list].sort((a, b) => a.name.localeCompare(b.name, "ru")),
    }))
    .sort((a, b) => {
      if (a.cis !== b.cis) return a.cis ? -1 : 1;
      const byRank = rank(a.country) - rank(b.country);
      return byRank !== 0 ? byRank : a.label.localeCompare(b.label, "ru");
    });
}

export interface SourcesSummary {
  total: number;
  countries: number;
  languages: number;
  cisSources: number;
  cisCountries: number;
}

export function sourcesSummary(sources: NewsSource[] = SOURCES): SourcesSummary {
  const countries = new Set(sources.map((source) => source.country || "-"));
  const languages = new Set(sources.map((source) => source.lang || ""));
  languages.delete("");
  const cis = sources.filter((source) => isCis(source.country));
  const cisCountries = new Set(cis.map((source) => source.country));
  return {
    total: sources.length,
    countries: countries.size,
    languages: languages.size,
    cisSources: cis.length,
    cisCountries: cisCountries.size,
  };
}
