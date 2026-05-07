# Notes

## Open-scope Features Chosen

1. Advanced filtering by status, room type, and booking source.
   - This is directly useful for front-desk and revenue teams because occupancy questions often depend on channel mix, room class, or reservation state.
   - Filters are wired reactively: the heatmap, stats dashboard, and booking panel all update when any filter changes.

2. Stats dashboard header.
   - Month-level KPIs (occupancy rate, total bookings, cancellations, longest stay, top room type, revenue) provide immediate context before the user inspects individual days.
   - Stats respect the active filters, so a user filtering by "Deluxe" rooms sees Deluxe-only occupancy and revenue.

3. Persistence with localStorage.
   - Selected month and filters survive refreshes, which matches a daily operations workflow where a front-desk user returns to the same view.
   - Storage key is versioned (`guestara-dashboard-state-v1`) to avoid schema conflicts if the structure changes.

## Design Decisions

- Monday-first calendar: hotel operations teams review staffing and business-week pickup patterns before weekend compression.
- Check-in inclusive / check-out exclusive: industry standard. A guest staying Jan 5→8 occupies nights 5, 6, 7 (not 8).
- All derived state (filtered bookings, occupancy maps, stats, selected bookings) is memoized with `useMemo` for clean re-render boundaries.
- `useReducer` manages month navigation and filter state in `App.jsx`, keeping the state transitions predictable and debuggable.
- Drag selection is implemented with native mouse events (`onMouseDown`, `onMouseEnter`, `onMouseUp`) — no drag-and-drop libraries.

## Future Improvements

- Add keyboard range selection for accessibility parity with mouse dragging.
- Add tests for leap-year dates, checkout-exclusive occupancy, reverse drag normalization, and range overlap.
- Add room-level drilldown for fully booked days to show which rooms are occupied and which are available.
- Add exportable CSV summaries for selected ranges.
- Add hover preview tooltips for quick day summaries without clicking.
- Add mobile-specific layout after the desktop evaluation surface is finalized.

## Refactor Opportunities

- If booking volume grows substantially, pre-index active bookings by date key to avoid scanning bookings for every visible day.
- Move dashboard reducer actions into a dedicated module if more persisted UI preferences are added.
- Extract reusable UI primitives (buttons, badges, selects) into a shared component library once additional screens exist.
