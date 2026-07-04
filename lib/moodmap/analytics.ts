import { addDays, formatShortDate, rangeForPeriod, startOfWeek } from "@/lib/moodmap/dates";
import type { CheckInRecord, Insight, WeeklySummary } from "@/lib/moodmap/types";

export function buildInsights(checkIns: CheckInRecord[]): Insight[] {
  const recent = [...checkIns].sort((a, b) => a.localDate.localeCompare(b.localDate)).slice(-30);
  if (recent.length === 0) {
    return [
      {
        title: "Start with one small check-in",
        body: "A few quick answers each day will help MoodMap notice patterns in a gentle way.",
        tone: "notice"
      }
    ];
  }

  const insights: Insight[] = [];
  const lastSeven = recent.slice(-7);
  const highStressDays = lastSeven.filter((entry) => entry.stress >= 4);
  const lowSleep = recent.filter((entry) => entry.sleep <= 2);
  const betterSleep = recent.filter((entry) => entry.sleep >= 4);
  const socialDays = recent.filter((entry) => entry.socialConnection >= 4);
  const quieterDays = recent.filter((entry) => entry.socialConnection <= 2);
  const schoolHardDays = lastSeven.filter((entry) => entry.school <= 2);

  if (highStressDays.length >= 3) {
    insights.push({
      title: "Stress has been showing up",
      body: "You marked high stress on a few recent days. Choosing one calming activity today could help your body settle.",
      tone: "supportive"
    });
  }

  if (average(lowSleep.map((entry) => entry.mood)) + 0.4 < average(betterSleep.map((entry) => entry.mood))) {
    insights.push({
      title: "Sleep may be connected to mood",
      body: "Your mood seems a little brighter on days when sleep feels better.",
      tone: "notice"
    });
  }

  if (average(socialDays.map((entry) => entry.mood)) > average(quieterDays.map((entry) => entry.mood)) + 0.4) {
    insights.push({
      title: "Connection seems to help",
      body: "You often report a better mood on days when you spend time with friends or feel connected.",
      tone: "celebrate"
    });
  }

  if (schoolHardDays.length >= 2) {
    insights.push({
      title: "School days looked heavier",
      body: "You had several difficult school days this week. Planning one relaxing thing after school may make tomorrow feel softer.",
      tone: "supportive"
    });
  }

  if (recent.at(-1)?.mood && recent.at(-1)!.mood <= 2) {
    insights.push({
      title: "A difficult day deserves support",
      body: "Low days happen. Try writing one honest sentence, taking a short break, or talking to someone you trust.",
      tone: "supportive"
    });
  }

  if (insights.length === 0) {
    insights.push({
      title: "You are building awareness",
      body: "Your recent check-ins show steady reflection. Keep noticing what helps you feel more like yourself.",
      tone: "celebrate"
    });
  }

  return insights.slice(0, 4);
}

export function buildWeeklySummary(checkIns: CheckInRecord[], anchorDate?: string): WeeklySummary {
  const { startDate, endDate } = rangeForPeriod("week", anchorDate);
  const week = checkIns
    .filter((entry) => entry.localDate >= startDate && entry.localDate <= endDate)
    .sort((a, b) => a.localDate.localeCompare(b.localDate));

  if (week.length === 0) {
    return {
      startDate,
      endDate,
      averageMood: null,
      averageStress: null,
      mostStressfulDay: null,
      bestDay: null,
      sleepPattern: "No sleep pattern yet.",
      positiveMoments: [],
      difficultMoments: [],
      suggestedGoal: "Try one short check-in this week."
    };
  }

  const bestDay = maxBy(week, (entry) => entry.mood);
  const mostStressfulDay = maxBy(week, (entry) => entry.stress);
  const goodSocialDays = week.filter((entry) => entry.socialConnection >= 4);
  const calmDays = week.filter((entry) => entry.stress <= 2);
  const hardSchoolDays = week.filter((entry) => entry.school <= 2);
  const lowMoodDays = week.filter((entry) => entry.mood <= 2);
  const sleepAverage = average(week.map((entry) => entry.sleep));

  return {
    startDate,
    endDate,
    averageMood: roundOne(average(week.map((entry) => entry.mood))),
    averageStress: roundOne(average(week.map((entry) => entry.stress))),
    mostStressfulDay: mostStressfulDay ? formatShortDate(mostStressfulDay.localDate) : null,
    bestDay: bestDay ? formatShortDate(bestDay.localDate) : null,
    sleepPattern: describeSleep(sleepAverage),
    positiveMoments: [
      ...(goodSocialDays.length ? [`${goodSocialDays.length} day${plural(goodSocialDays.length)} with strong connection`] : []),
      ...(calmDays.length ? [`${calmDays.length} calmer day${plural(calmDays.length)}`] : []),
      ...(bestDay ? [`Best mood on ${formatShortDate(bestDay.localDate)}`] : [])
    ].slice(0, 3),
    difficultMoments: [
      ...(hardSchoolDays.length ? [`${hardSchoolDays.length} harder school day${plural(hardSchoolDays.length)}`] : []),
      ...(lowMoodDays.length ? [`${lowMoodDays.length} lower mood day${plural(lowMoodDays.length)}`] : []),
      ...(mostStressfulDay && mostStressfulDay.stress >= 4 ? [`Stress peaked on ${formatShortDate(mostStressfulDay.localDate)}`] : [])
    ].slice(0, 3),
    suggestedGoal: chooseGoal(week)
  };
}

export function fillWeek(checkIns: CheckInRecord[], anchorDate?: string) {
  const first = startOfWeek(anchorDate);
  return Array.from({ length: 7 }, (_, index) => {
    const localDate = addDays(first, index);
    return checkIns.find((entry) => entry.localDate === localDate) ?? null;
  });
}

function average(values: number[]) {
  if (values.length === 0) return 0;
  return values.reduce((total, value) => total + value, 0) / values.length;
}

function roundOne(value: number) {
  return Math.round(value * 10) / 10;
}

function maxBy<T>(items: T[], score: (item: T) => number) {
  return items.reduce<T | null>((winner, item) => (!winner || score(item) > score(winner) ? item : winner), null);
}

function describeSleep(value: number) {
  if (value >= 4) return "Sleep looked mostly steady this week.";
  if (value >= 3) return "Sleep was mixed, with room for a gentler night routine.";
  return "Sleep looked low this week, so rest may be a helpful focus.";
}

function chooseGoal(checkIns: CheckInRecord[]) {
  if (average(checkIns.map((entry) => entry.sleep)) < 3) return "Choose one screen-free wind-down before bed.";
  if (average(checkIns.map((entry) => entry.stress)) >= 3.5) return "Pick one calming reset after school on two days.";
  if (average(checkIns.map((entry) => entry.socialConnection)) < 3) return "Reach out to one trusted person this week.";
  return "Keep doing one quick check-in most days.";
}

function plural(count: number) {
  return count === 1 ? "" : "s";
}
