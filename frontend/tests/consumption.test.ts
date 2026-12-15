import { describe, it, expect } from "vitest";
import {
  consumptionReport,
  consumptionCsv,
  formatters,
  type ConsumptionData,
} from "../src/consumption";

function data(): ConsumptionData {
  const start = Date.parse("2026-10-25T02:00:00+02:00") / 1000;
  return {
    now: start + 7200,
    zone: "Europe/Berlin",
    recording: true,
    planning: false,
    revision: "4",
    can_edit: true,
    has_history: true,
    error: false,
    preview: {
      reason: "learning",
      projection: [],
      live: null,
      solar: null,
      available: null,
      need: null,
      grid: null,
    },
    comparison: { start: start + 8100, watts: null, excluded: {}, used: [] },
    nights: [{ date: "2026-10-25", start, end: start + 7200 }],
    rows: [
      [start, 900, 150, "battery", start - 1, 400, 700, null],
      [start + 900, 450, 0, "meter", start + 895, 800, 400, null],
      [start + 1800, 900, 100, "battery", start + 1795, null, 600, null],
      [start + 3600, 900, 100, "mixed", start + 3599, 500, null, null],
    ],
  };
}
describe("consumption report", () => {
  it("distinguishes a solar start on the next local day", () => {
    const format = formatters("de", "Europe/Berlin");
    const start = Date.parse("2026-11-15T07:15:00+01:00") / 1000;
    expect(format.solarTime(start - 3600, start)).toBe("um 07:15 Uhr");
    expect(format.solarTime(start - 28800, start)).toMatch(/15.*Nov.*07:15/);
  });

  it("keeps measured energy visible before the first comparable forecast", () => {
    const input = data();
    input.rows = [
      [input.nights[0].start, 900, 150, "battery", null, null, null, null],
    ];
    const report = consumptionReport(input);
    expect(report.actual).toBe(0.15);
    expect(report.predicted).toBeNull();
    expect(report.coverage).toBe(900);
    expect(report.count).toBe(0);
  });

  it("measures both errors on the same portions, keeping zero and missing separate", () => {
    const report = consumptionReport(data());
    expect(report.count).toBe(2);
    expect(report.shortError).toBeCloseTo(0.075);
    expect(report.seasonalError).toBeCloseTo(0.0375);
    expect(report.paired).toBe(1350);
    expect(report.coverage).toBe(3150);
    expect(report.nights[0].slots[1].actual).toBe(0);
    expect(report.nights[0].slots[1].predicted).toBe(0.05);
    expect(report.nights[0].slots[3].actual).toBeNull();
    expect(report.nights[0].slots[4].predicted).toBe(0.125);
  });
  it("exports the selected values with actual offsets across the repeated local hour", () => {
    const input = data();
    const lines = consumptionCsv(
      consumptionReport(input).nights,
      input.zone,
      "de",
    )
      .trim()
      .split("\r\n");
    expect(lines).toHaveLength(9);
    expect(lines[1]).toContain(
      "2026-10-25T02:00:00+02:00;2026-10-25T02:15:00+02:00",
    );
    expect(lines[1]).toContain(
      ";seasonal;0,175;0,15;0,025;15;measured;battery;",
    );
    expect(lines[2]).toContain(";seasonal;0,05;0;0,05;7,5;partial;meter;");
    expect(lines[4]).toContain(";;;;;;0;gap;");
    expect(lines[5]).toContain("2026-10-25T02:00:00+01:00;");
    expect(lines[5]).toContain(";short_term;0,125;0,1;");
  });
  it("keeps projections out of past forecasts and scoring", () => {
    const input = data();
    input.rows = [];
    input.now -= 3600;
    input.preview.projection = [800, 600, 0, 500];
    input.preview.solar = input.now + 3600;
    const r = consumptionReport(input);
    expect(r.shortError).toBeNull();
    expect(r.seasonalError).toBeNull();
    expect(r.actual).toBeNull();
    expect(r.nights[0].slots[2].predicted).toBeNull();
    expect(r.nights[0].slots[5].predicted).toBe(0.15);
    expect(r.nights[0].slots[6].predicted).toBe(0);
    input.recording = false;
    expect(consumptionReport(input).nights[0].slots[5].predicted).toBeNull();
  });
  it("uses machine-readable negative offsets and UTC in exports", () => {
    const nights = consumptionReport(data()).nights;
    expect(consumptionCsv(nights, "America/New_York", "en")).toContain(
      "2026-10-24T20:00:00-04:00;",
    );
    expect(consumptionCsv(nights, "UTC", "en")).toContain(
      "2026-10-25T00:00:00+00:00;",
    );
  });
});
