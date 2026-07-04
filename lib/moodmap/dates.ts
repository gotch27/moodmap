export function todayLocalDate() {
  return toLocalDate(new Date());
}

export function toLocalDate(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(localDate: string, days: number) {
  const date = parseLocalDate(localDate);
  date.setDate(date.getDate() + days);
  return toLocalDate(date);
}

export function startOfWeek(localDate = todayLocalDate()) {
  const date = parseLocalDate(localDate);
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diff);
  return toLocalDate(date);
}

export function rangeForPeriod(period: "week" | "month", anchorDate = todayLocalDate()) {
  if (period === "week") {
    const startDate = startOfWeek(anchorDate);
    return { startDate, endDate: addDays(startDate, 6) };
  }

  const date = parseLocalDate(anchorDate);
  const startDate = toLocalDate(new Date(date.getFullYear(), date.getMonth(), 1));
  const endDate = toLocalDate(new Date(date.getFullYear(), date.getMonth() + 1, 0));
  return { startDate, endDate };
}

export function parseLocalDate(localDate: string) {
  const [year, month, day] = localDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatShortDate(localDate: string) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(parseLocalDate(localDate));
}

export function formatWeekday(localDate: string) {
  return new Intl.DateTimeFormat("en", { weekday: "short" }).format(parseLocalDate(localDate));
}
