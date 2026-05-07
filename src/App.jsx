import { useEffect, useMemo, useReducer } from "react";
import BookingPanel from "./components/BookingPanel";
import CalendarGrid from "./components/CalendarGrid";
import CalendarHeader from "./components/CalendarHeader";
import DashboardHeader from "./components/DashboardHeader";
import ErrorState from "./components/ErrorState";
import FiltersBar from "./components/FiltersBar";
import LoadingState from "./components/LoadingState";
import Sidebar from "./components/Sidebar";
import StatsBar from "./components/StatsBar";
import { TOTAL_ROOMS } from "./constants/heatmapColors";
import { useBookings } from "./hooks/useBookings";
import { useCalendar } from "./hooks/useCalendar";
import { useDragSelection } from "./hooks/useDragSelection";
import { ALL_VALUE, filterBookings, getFilterOptions } from "./utils/bookingFilterUtils";
import { buildOccupancyMap, getMonthStats } from "./utils/occupancyUtils";
import { getBookingsForSelection } from "./utils/selectionUtils";
import { addMonths, getMonthStart, parseDate, toDateKey } from "./utils/dateUtils";

const STORAGE_KEY = "guestara-dashboard-state-v1";
const DEFAULT_FILTERS = {
  status: ALL_VALUE,
  roomType: ALL_VALUE,
  source: ALL_VALUE,
};

function getInitialDashboardState() {
  try {
    const persisted = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      monthDate: persisted?.monthDate ? parseDate(persisted.monthDate) : new Date(2026, 0, 1),
      filters: { ...DEFAULT_FILTERS, ...persisted?.filters },
    };
  } catch {
    return {
      monthDate: new Date(2026, 0, 1),
      filters: DEFAULT_FILTERS,
    };
  }
}

function dashboardReducer(state, action) {
  switch (action.type) {
    case "previous_month":
      return { ...state, monthDate: addMonths(state.monthDate, -1) };
    case "next_month":
      return { ...state, monthDate: addMonths(state.monthDate, 1) };
    case "today":
      return { ...state, monthDate: getMonthStart(new Date()) };
    case "set_filter":
      return {
        ...state,
        filters: { ...state.filters, [action.key]: action.value },
      };
    case "reset_filters":
      return { ...state, filters: DEFAULT_FILTERS };
    default:
      return state;
  }
}

export default function App() {
  const { bookings, loading, error, retry } = useBookings();
  const [dashboardState, dispatch] = useReducer(
    dashboardReducer,
    undefined,
    getInitialDashboardState,
  );
  const { monthStart, calendarDays } = useCalendar(dashboardState.monthDate);
  const dragSelection = useDragSelection();

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        monthDate: toDateKey(monthStart),
        filters: dashboardState.filters,
      }),
    );
  }, [dashboardState.filters, monthStart]);

  const filterOptions = useMemo(() => getFilterOptions(bookings), [bookings]);
  const filteredBookings = useMemo(
    () => filterBookings(bookings, dashboardState.filters),
    [bookings, dashboardState.filters],
  );
  const occupancyMap = useMemo(
    () => buildOccupancyMap(filteredBookings, calendarDays),
    [filteredBookings, calendarDays],
  );
  const stats = useMemo(
    () => getMonthStats(bookings, filteredBookings, monthStart, TOTAL_ROOMS),
    [bookings, filteredBookings, monthStart],
  );
  const selectedBookings = useMemo(
    () => getBookingsForSelection(filteredBookings, dragSelection.selectedRange),
    [filteredBookings, dragSelection.selectedRange],
  );

  if (loading) {
    return (
      <Shell>
        <LoadingState />
      </Shell>
    );
  }

  if (error) {
    return (
      <Shell>
        <ErrorState message={error} onRetry={retry} />
      </Shell>
    );
  }

  return (
    <Shell>
      <DashboardHeader totalRecords={bookings.length} />

      <StatsBar stats={stats} />

      <FiltersBar
        filters={dashboardState.filters}
        options={filterOptions}
        onChange={(key, value) => dispatch({ type: "set_filter", key, value })}
        onReset={() => dispatch({ type: "reset_filters" })}
      />

      <div className="grid grid-cols-[minmax(0,1fr)_380px] gap-5">
        <div>
          <CalendarHeader
            monthDate={monthStart}
            onPrevious={() => dispatch({ type: "previous_month" })}
            onNext={() => dispatch({ type: "next_month" })}
            onToday={() => dispatch({ type: "today" })}
          />
          <CalendarGrid
            days={calendarDays}
            monthDate={monthStart}
            occupancyMap={occupancyMap}
            selectionRange={dragSelection.activeRange}
            isDragging={dragSelection.isDragging}
            onMouseDown={dragSelection.startSelection}
            onMouseEnter={dragSelection.updateSelection}
            onMouseUp={dragSelection.endSelection}
          />
        </div>
        <BookingPanel
          range={dragSelection.selectedRange}
          bookings={selectedBookings}
          onClear={dragSelection.clearSelection}
        />
      </div>
    </Shell>
  );
}

function Shell({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto bg-[radial-gradient(ellipse_at_top_left,rgba(201,169,110,0.06),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(45,106,79,0.04),transparent_45%)] bg-ivory-200 px-7 py-6">
        <div className="mx-auto max-w-[1480px]">{children}</div>
      </main>
    </div>
  );
}
