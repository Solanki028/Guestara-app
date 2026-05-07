import {
  addDays,
  getMonthEnd,
  getMonthStart,
  nightsBetween,
  parseDate,
  toDateKey,
} from "./dateUtils";
import { bookingActiveOnNight, bookingOverlapsRange } from "./selectionUtils";

export function getCountableBookings(bookings) {
  return bookings.filter((booking) => booking.status !== "cancelled");
}

export function buildOccupancyMap(bookings, days) {
  const map = new Map();
  const countableBookings = getCountableBookings(bookings);

  days.forEach((day) => {
    const activeBookings = countableBookings.filter((booking) =>
      bookingActiveOnNight(booking, day),
    );

    map.set(toDateKey(day), {
      occupiedRooms: new Set(activeBookings.map((booking) => booking.roomNumber)).size,
      bookings: activeBookings,
    });
  });

  return map;
}

export function getMonthStats(bookings, filteredBookings, monthDate, totalRooms) {
  const monthRange = {
    start: getMonthStart(monthDate),
    end: getMonthEnd(monthDate),
  };
  const monthDays = monthRange.end.getDate();
  const visibleInMonth = filteredBookings.filter((booking) =>
    bookingOverlapsRange(booking, monthRange),
  );
  const countableInMonth = getCountableBookings(visibleInMonth);
  const occupiedRoomNights = countableInMonth.reduce((total, booking) => {
    return total + nightsWithinRange(booking, monthRange);
  }, 0);
  const availableRoomNights = totalRooms * monthDays;
  const cancelledBookings = bookings.filter(
    (booking) =>
      booking.status === "cancelled" && bookingOverlapsRange(booking, monthRange),
  ).length;
  const longestStay = visibleInMonth.reduce(
    (longest, booking) => Math.max(longest, nightsBetween(booking.checkIn, booking.checkOut)),
    0,
  );
  const mostBookedRoomType = getMostCommon(
    countableInMonth.map((booking) => booking.roomType),
  );
  const revenue = countableInMonth.reduce((sum, booking) => {
    return sum + (Number(booking.totalAmount) || 0);
  }, 0);

  return {
    occupancyPercent:
      availableRoomNights === 0
        ? 0
        : Math.round((occupiedRoomNights / availableRoomNights) * 100),
    totalBookings: visibleInMonth.length,
    cancelledBookings,
    longestStay,
    mostBookedRoomType: mostBookedRoomType || "None",
    revenue,
  };
}

function nightsWithinRange(booking, range) {
  const bookingStart = parseDate(booking.checkIn);
  const bookingEndExclusive = parseDate(booking.checkOut);
  const rangeStart = range.start;
  const rangeEndExclusive = addDays(range.end, 1);
  const overlapStart = new Date(Math.max(bookingStart.getTime(), rangeStart.getTime()));
  const overlapEnd = new Date(
    Math.min(bookingEndExclusive.getTime(), rangeEndExclusive.getTime()),
  );

  return Math.max(
    0,
    Math.round((overlapEnd.getTime() - overlapStart.getTime()) / (24 * 60 * 60 * 1000)),
  );
}

function getMostCommon(values) {
  const counts = values.reduce((acc, value) => {
    acc.set(value, (acc.get(value) || 0) + 1);
    return acc;
  }, new Map());

  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
}
