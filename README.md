# Guestara Booking Calendar Heatmap

Production-quality React + Vite single-page dashboard for the Guestara Frontend Intern Assignment. The app loads `bookings.json` asynchronously with `fetch('/bookings.json')` and renders a desktop-first hotel operations calendar heatmap.

## Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Tech Choices

- React 19 + Vite 6 for a focused SPA with fast local iteration.
- Tailwind CSS 3 for a polished dashboard interface without a component framework.
- Google Fonts (Outfit for display headings, Inter for body text) for editorial-quality typography.
- Native Date API with small utilities in `src/utils/dateUtils.js`.
- No calendar, drag-and-drop, Moment.js, or Day.js libraries.

## Architecture Decisions

- `useBookings` owns async loading, loading state, error state, and retry via an internal `useReducer`.
- `useCalendar` memoizes the rectangular month grid (Monday-first) with visible overflow days.
- `useDragSelection` keeps selection interaction separate from calendar rendering. It tracks an anchor date, a hover date, and a committed selected range, handling forward, backward, and single-day selection.
- Date, occupancy, filtering, and selection logic live in pure utility modules (`src/utils/`) so the UI stays interview-defensible and testable.
- The main `App.jsx` uses `useReducer` with a `dashboardReducer` for month navigation and filter state. All derived state (filtered bookings, occupancy map, stats, selected bookings) is computed via `useMemo`.
- Occupancy uses check-in inclusive and check-out exclusive logic: `day >= checkIn && day < checkOut`.
- The calendar is Monday-first because hotel operations teams often review staffing and business-week pickup patterns before weekend compression.
- Cancelled bookings are excluded from the occupancy heatmap but remain visible in the booking detail panel when matched by filters.

## Implemented Features

### Core Requirements

- Async `fetch('/bookings.json')` loading with loading spinner, error state, and retry button.
- Month-view heatmap calendar with previous/next overflow days visually de-emphasized.
- Previous, next, and today navigation with month/year display.
- Manual drag-to-select with forward, backward, cross-month, and single-day selection.
- Booking detail panel showing guest name, room number, room type, check-in, check-out, number of nights, status, and source for all bookings overlapping the selected range.

### Open-Scope Additions

1. **Advanced filtering** by status, room type, and booking source. The heatmap, stats, and booking panel all update reactively when filters change.
2. **Stats dashboard** with six month-level KPIs: occupancy rate, total bookings, cancellations, longest stay, most booked room type, and revenue.
3. **LocalStorage persistence** for selected month and active filters across page reloads.

## Project Structure

```
src/
├── App.jsx                 # Root orchestrator, useReducer, derived state
├── main.jsx                # ReactDOM entry
├── styles.css              # Tailwind directives + global styles
├── components/
│   ├── Sidebar.jsx         # Brand sidebar with navigation
│   ├── DashboardHeader.jsx # Time-based greeting + records badge
│   ├── StatsBar.jsx        # 6 KPI cards with icons and mini bars
│   ├── FiltersBar.jsx      # Status/Room Type/Source filter bar
│   ├── CalendarHeader.jsx  # Month/year title + Prev/Today/Next nav
│   ├── CalendarGrid.jsx    # 7-column grid with day cells + legend
│   ├── DayCell.jsx         # Individual heatmap day cell
│   ├── BookingPanel.jsx    # Booking detail side panel
│   ├── LoadingState.jsx    # Loading spinner
│   └── ErrorState.jsx      # Error + retry UI
├── hooks/
│   ├── useBookings.js      # Async fetch + loading/error reducer
│   ├── useCalendar.js      # Month grid computation
│   └── useDragSelection.js # Mouse drag date-range selection
├── utils/
│   ├── dateUtils.js        # All date math (native Date, no libraries)
│   ├── occupancyUtils.js   # Occupancy map + month stats
│   ├── selectionUtils.js   # Booking ↔ range overlap logic
│   └── bookingFilterUtils.js # Multi-field filter engine
└── constants/
    └── heatmapColors.js    # 5-level color scale + TOTAL_ROOMS
```

## Trade-offs

- I went desktop-first on purpose — this is an operations dashboard, and front-desk teams are on wide screens all day. Adding a `min-width` felt more honest than a half-baked responsive layout.
- For occupancy math, I kept it simple: loop through bookings for each visible day. With ~200 bookings and a 35–42 cell grid, there's no real performance concern, and the logic stays easy to follow. If the dataset grew to thousands, I'd pre-index bookings by date key — but that felt like premature optimization here.
- Cancelled bookings don't count toward heatmap occupancy (that would mislead the front desk), but they still show up in the detail panel when matched by filters, so you can still track them.
- The sidebar hints at a bigger multi-page app (rooms, guests, reports), but right now only the dashboard view is wired up. I included it because it makes the UI feel more like a real product, but I want to be upfront that the other nav items are aspirational, not functional.
