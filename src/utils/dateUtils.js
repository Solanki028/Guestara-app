const DAY_MS = 24 * 60 * 60 * 1000;

export const WEEK_STARTS_ON = 1;
export const WEEKDAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function parseDate(value) {
  if (value instanceof Date) {
    return startOfDay(value);
  }

  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

export function addMonths(date, amount) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

export function getMonthStart(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function getMonthEnd(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

export function differenceInCalendarDays(endDate, startDate) {
  const startUtc = Date.UTC(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate(),
  );
  const endUtc = Date.UTC(
    endDate.getFullYear(),
    endDate.getMonth(),
    endDate.getDate(),
  );
  return Math.round((endUtc - startUtc) / DAY_MS);
}

export function nightsBetween(checkIn, checkOut) {
  return Math.max(0, differenceInCalendarDays(parseDate(checkOut), parseDate(checkIn)));
}

export function isSameDay(a, b) {
  return toDateKey(a) === toDateKey(b);
}

export function isSameMonth(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

export function isBefore(a, b) {
  return startOfDay(a).getTime() < startOfDay(b).getTime();
}

export function isWithinInclusive(date, start, end) {
  const time = startOfDay(date).getTime();
  return time >= startOfDay(start).getTime() && time <= startOfDay(end).getTime();
}

export function normalizeRange(start, end) {
  if (!start || !end) {
    return null;
  }

  return isBefore(end, start)
    ? { start: startOfDay(end), end: startOfDay(start) }
    : { start: startOfDay(start), end: startOfDay(end) };
}

export function getCalendarDays(monthDate) {
  const monthStart = getMonthStart(monthDate);
  const monthEnd = getMonthEnd(monthDate);
  const startOffset = (monthStart.getDay() - WEEK_STARTS_ON + 7) % 7;
  const gridStart = addDays(monthStart, -startOffset);
  const endOffset = (WEEK_STARTS_ON + 6 - monthEnd.getDay() + 7) % 7;
  const totalDays = startOffset + monthEnd.getDate() + endOffset;

  return Array.from({ length: totalDays }, (_, index) => addDays(gridStart, index));
}

export function formatMonthYear(date) {
  return new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatShortDate(dateOrValue) {
  const date = typeof dateOrValue === "string" ? parseDate(dateOrValue) : dateOrValue;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatRangeLabel(range) {
  if (!range) {
    return "No dates selected";
  }

  if (isSameDay(range.start, range.end)) {
    return formatShortDate(range.start);
  }

  return `${formatShortDate(range.start)} - ${formatShortDate(range.end)}`;
}
