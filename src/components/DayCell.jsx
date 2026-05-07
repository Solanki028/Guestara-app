import { TOTAL_ROOMS, getHeatmapLevel } from "../constants/heatmapColors";
import { isSameDay, isSameMonth, isWithinInclusive, toDateKey } from "../utils/dateUtils";

export default function DayCell({
  date,
  monthDate,
  occupancy,
  selectionRange,
  isDragging,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}) {
  const occupiedRooms = occupancy?.occupiedRooms ?? 0;
  const level = getHeatmapLevel(occupiedRooms);
  const isOverflow = !isSameMonth(date, monthDate);
  const today = isSameDay(date, new Date());
  const selected = selectionRange
    ? isWithinInclusive(date, selectionRange.start, selectionRange.end)
    : false;
  const rangeStart = selectionRange && isSameDay(date, selectionRange.start);
  const rangeEnd = selectionRange && isSameDay(date, selectionRange.end);
  const occupancyPercent = Math.min(100, (occupiedRooms / TOTAL_ROOMS) * 100);

  return (
    <button
      type="button"
      data-date={toDateKey(date)}
      onMouseDown={(event) => {
        event.preventDefault();
        onMouseDown(date);
      }}
      onMouseEnter={() => onMouseEnter(date)}
      onMouseUp={onMouseUp}
      className={[
        "group relative flex min-h-[110px] select-none flex-col rounded-2xl p-3 text-left ring-1 transition-all duration-200",
        selected
          ? "scale-[0.97] bg-forest-700 text-ivory-100 ring-2 ring-forest-500 shadow-luxury-lg"
          : level.cell,
        isOverflow && !selected ? "opacity-35 saturate-50" : "",
        !selected && "hover:-translate-y-0.5 hover:shadow-card-hover",
        isDragging ? "cursor-crosshair" : "cursor-pointer",
      ].join(" ")}
      aria-label={`${toDateKey(date)} has ${occupiedRooms} occupied rooms`}
    >
      {/* Top row: date number + occupancy count */}
      <span className="flex items-start justify-between">
        <span
          className={[
            "flex h-7 w-7 items-center justify-center rounded-lg text-[13px] font-bold transition-colors",
            selected
              ? "bg-white/20 text-white"
              : today
                ? "bg-forest-600 text-white shadow-sm"
                : "bg-white/40 text-current",
          ].join(" ")}
        >
          {date.getDate()}
        </span>
        <span
          className={[
            "rounded-md px-1.5 py-0.5 text-[10px] font-bold tabular-nums",
            selected ? "bg-white/15 text-ivory-200" : "bg-white/40",
          ].join(" ")}
        >
          {occupiedRooms}/{TOTAL_ROOMS}
        </span>
      </span>

      {/* Bottom section */}
      <span className="mt-auto">
        <span className="mb-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.1em] opacity-80">
          <span>{level.label}</span>
          {(rangeStart || rangeEnd) && (
            <span
              className={[
                "rounded px-1.5 py-0.5 text-[9px] font-bold",
                selected
                  ? "bg-gold-400/25 text-gold-300"
                  : "bg-forest-600/15 text-forest-700",
              ].join(" ")}
            >
              {rangeStart ? "Start" : "End"}
            </span>
          )}
        </span>
        {/* Occupancy bar */}
        <span
          className={[
            "block h-1.5 overflow-hidden rounded-full",
            selected ? "bg-white/15" : "bg-white/50",
          ].join(" ")}
        >
          <span
            className={[
              "block h-1.5 rounded-full transition-all duration-500",
              selected ? "bg-gold-400/70" : level.bar,
            ].join(" ")}
            style={{ width: `${occupancyPercent}%` }}
          />
        </span>
      </span>
    </button>
  );
}
