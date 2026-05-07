import { addDays, parseDate, startOfDay } from "./dateUtils";

export function bookingActiveOnNight(booking, date) {
  const night = startOfDay(date).getTime();
  return (
    night >= parseDate(booking.checkIn).getTime() &&
    night < parseDate(booking.checkOut).getTime()
  );
}

export function bookingOverlapsRange(booking, range) {
  if (!range) {
    return false;
  }

  const rangeStart = startOfDay(range.start).getTime();
  const rangeEndExclusive = addDays(startOfDay(range.end), 1).getTime();
  const bookingStart = parseDate(booking.checkIn).getTime();
  const bookingEndExclusive = parseDate(booking.checkOut).getTime();

  return bookingStart < rangeEndExclusive && bookingEndExclusive > rangeStart;
}

export function getBookingsForSelection(bookings, range) {
  if (!range) {
    return [];
  }

  return bookings.filter((booking) => bookingOverlapsRange(booking, range));
}
