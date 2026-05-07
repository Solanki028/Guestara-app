import { useMemo } from "react";
import { getCalendarDays, getMonthStart } from "../utils/dateUtils";

export function useCalendar(monthDate) {
  const monthStart = useMemo(() => getMonthStart(monthDate), [monthDate]);
  const calendarDays = useMemo(() => getCalendarDays(monthStart), [monthStart]);

  return { monthStart, calendarDays };
}
