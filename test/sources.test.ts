import { describe, expect, it } from "vitest";
import {
  CIS_COUNTRIES,
  countryLabel,
  groupSourcesByCountry,
  isCis,
  SOURCES,
  sourcesSummary,
  sourceTypeLabel,
} from "../src/shared/data/sources";

describe("каталог источников", () => {
  it("каждая запись имеет имя, адрес и тип", () => {
    for (const source of SOURCES) {
      expect(source.name.trim()).not.toBe("");
      expect(source.url).toMatch(/^https?:\/\//);
      expect(source.type.trim()).not.toBe("");
    }
  });

  it("адреса не повторяются", () => {
    const urls = SOURCES.map((source) => source.url);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("СНГ представлен всеми подключёнными странами", () => {
    const cisCountries = new Set(SOURCES.filter((s) => isCis(s.country)).map((s) => s.country));
    for (const country of ["RU", "BY", "KZ", "UZ", "KG", "AZ"]) {
      expect(cisCountries.has(country)).toBe(true);
    }
    expect(CIS_COUNTRIES).toContain("RU");
  });

  it("группировка ставит СНГ первыми и не теряет записи", () => {
    const groups = groupSourcesByCountry();
    expect(groups[0].cis).toBe(true);
    const total = groups.reduce((sum, group) => sum + group.sources.length, 0);
    expect(total).toBe(SOURCES.length);
    expect(groups.some((group) => !group.cis)).toBe(true);
  });

  it("сводка считает страны и языки без пустых значений", () => {
    const summary = sourcesSummary();
    expect(summary.total).toBe(SOURCES.length);
    expect(summary.countries).toBeGreaterThan(summary.cisCountries);
    expect(summary.cisSources).toBe(SOURCES.filter((source) => isCis(source.country)).length);
    expect(summary.languages).toBeGreaterThan(0);
  });
});

describe("подписи", () => {
  it("переводит типы лент", () => {
    expect(sourceTypeLabel("rss")).toBe("RSS");
    expect(sourceTypeLabel("html-list")).toBe("HTML");
    expect(sourceTypeLabel("json-list")).toBe("JSON API");
    expect(sourceTypeLabel("hn")).toBe("Hacker News");
  });

  it("знает страны СНГ и не выдумывает незнакомые", () => {
    expect(countryLabel("KZ")).toBe("Казахстан");
    expect(countryLabel("UZ")).toBe("Узбекистан");
    expect(countryLabel("XX")).toBe("XX");
    expect(countryLabel()).toBe("Не указана");
  });
});
