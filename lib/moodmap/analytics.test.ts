import { describe, expect, it } from "vitest";
import { buildInsights, buildWeeklySummary } from "@/lib/moodmap/analytics";
import type { CheckInRecord } from "@/lib/moodmap/types";

describe("MoodMap analytics", () => {
  it("notices repeated high stress", () => {
    const insights = buildInsights([
      checkIn("2026-06-22", { stress: 5 }),
      checkIn("2026-06-23", { stress: 4 }),
      checkIn("2026-06-24", { stress: 5 })
    ]);

    expect(insights.some((insight) => insight.title.includes("Stress"))).toBe(true);
  });

  it("builds a weekly summary from user check-ins", () => {
    const summary = buildWeeklySummary(
      [
        checkIn("2026-06-22", { mood: 3, stress: 2, sleep: 4 }),
        checkIn("2026-06-23", { mood: 5, stress: 1, sleep: 5 }),
        checkIn("2026-06-24", { mood: 2, stress: 5, sleep: 2, school: 1 })
      ],
      "2026-06-24"
    );

    expect(summary.averageMood).toBe(3.3);
    expect(summary.bestDay).toBe("Jun 23");
    expect(summary.mostStressfulDay).toBe("Jun 24");
    expect(summary.difficultMoments.length).toBeGreaterThan(0);
  });
});

function checkIn(localDate: string, overrides: Partial<CheckInRecord> = {}): CheckInRecord {
  return {
    id: localDate,
    localDate,
    mood: 3,
    stress: 3,
    sleep: 3,
    school: 3,
    socialConnection: 3,
    botheredBy: null,
    note: null,
    createdAt: `${localDate}T00:00:00.000Z`,
    updatedAt: `${localDate}T00:00:00.000Z`,
    ...overrides
  };
}
