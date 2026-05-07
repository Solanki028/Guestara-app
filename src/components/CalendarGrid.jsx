import { HEATMAP_LEVELS } from "../constants/heatmapColors";
import { toDateKey, WEEKDAY_LABELS } from "../utils/dateUtils";
import DayCell from "./DayCell";

export default function CalendarGrid({
  days,
  monthDate,
  occupancyMap,
  selectionRange,
  isDragging,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}) {
  return (
    <section
      className="mt-5 rounded-[24px] border border-gold-200/25 bg-ivory-50/70 p-5 shadow-panel backdrop-blur-sm"
      onMouseLeave={() => {
        if (isDragging) {
          onMouseUp();
        }
      }}
    >
      {/* Weekday labels */}
      <div className="mb-3 grid grid-cols-7 gap-2">
        {WEEKDAY_LABELS.map((day) => (
          <div
            key={day}
            className="rounded-lg py-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-forest-500/50"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((date) => (
          <DayCell
            key={toDateKey(date)}
            date={date}
            monthDate={monthDate}
            occupancy={occupancyMap.get(toDateKey(date))}
            selectionRange={selectionRange}
            isDragging={isDragging}
            onMouseDown={onMouseDown}
            onMouseEnter={onMouseEnter}
            onMouseUp={onMouseUp}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="mt-5 flex items-center justify-between border-t border-gold-200/20 pt-4">
        <div className="flex items-center gap-4">
          {HEATMAP_LEVELS.map((level) => (
            <div
              key={level.label}
              className="flex items-center gap-1.5 text-[11px] text-forest-600/60"
            >
              <span
                className={`h-2.5 w-6 rounded-full ${level.bar}`}
              />
              <span className="font-medium">{level.label}</span>
            </div>
          ))}
        </div>
        <p className="text-[11px] italic text-forest-500/50">
          Check-in inclusive · Check-out exclusive
        </p>
      </div>
    </section>
  );
}
