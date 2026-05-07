import { formatMonthYear } from "../utils/dateUtils";

export default function CalendarHeader({ monthDate, onPrevious, onNext, onToday }) {
  return (
    <div className="flex items-center justify-between gap-6">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-600">
          Month View
        </p>
        <h2 className="mt-1.5 font-display text-[28px] font-bold text-forest-900">
          {formatMonthYear(monthDate)}
        </h2>
        <p className="mt-1 text-[12px] text-forest-500/70">
          Occupancy intelligence · Monday-first grid
        </p>
      </div>

      <div className="flex items-center gap-1.5 rounded-2xl border border-gold-200/30 bg-ivory-50/60 p-1 shadow-card">
        <button
          type="button"
          className="cal-nav cal-nav-default"
          onClick={onPrevious}
        >
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Prev
          </span>
        </button>
        <button
          type="button"
          className="cal-nav cal-nav-primary"
          onClick={onToday}
        >
          Today
        </button>
        <button
          type="button"
          className="cal-nav cal-nav-default"
          onClick={onNext}
        >
          <span className="flex items-center gap-1.5">
            Next
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}
