export const ALL_VALUE = "all";

export function getFilterOptions(bookings) {
  return {
    statuses: uniqueSorted(bookings.map((booking) => booking.status)),
    roomTypes: uniqueSorted(bookings.map((booking) => booking.roomType)),
    sources: uniqueSorted(bookings.map((booking) => booking.source)),
  };
}

export function filterBookings(bookings, filters) {
  return bookings.filter((booking) => {
    const statusMatch =
      filters.status === ALL_VALUE || booking.status === filters.status;
    const roomTypeMatch =
      filters.roomType === ALL_VALUE || booking.roomType === filters.roomType;
    const sourceMatch =
      filters.source === ALL_VALUE || booking.source === filters.source;

    return statusMatch && roomTypeMatch && sourceMatch;
  });
}

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b),
  );
}
