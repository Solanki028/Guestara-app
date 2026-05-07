import { ALL_VALUE } from "../utils/bookingFilterUtils";

const FILTERS = [
  { key: "status", label: "Status", optionKey: "statuses" },
  { key: "roomType", label: "Room Type", optionKey: "roomTypes" },
  { key: "source", label: "Source", optionKey: "sources" },
];

export default function FiltersBar({ filters, options, onChange, onReset }) {
  const hasActiveFilter = Object.values(filters).some((v) => v !== ALL_VALUE);

  return (
    <section className="mb-5 flex items-end justify-between gap-4 rounded-2xl border border-gold-200/30 bg-gradient-to-r from-forest-700 to-forest-800 p-4 shadow-luxury animate-slide-up">
      <div className="flex items-center gap-2 pr-4">
        <svg
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          className="text-gold-400"
        >
          <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
        </svg>
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-400/80">
          Filters
        </span>
      </div>

      <div className="grid flex-1 grid-cols-3 gap-3">
        {FILTERS.map((filter) => (
          <label key={filter.key} className="block">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-forest-300/60">
              {filter.label}
            </span>
            <select
              value={filters[filter.key]}
              onChange={(event) => onChange(filter.key, event.target.value)}
              className="w-full appearance-none rounded-xl border border-white/10 bg-white/[0.08] px-3.5 py-2.5 pr-8 text-[13px] font-medium text-ivory-100 outline-none transition-all duration-200 hover:bg-white/[0.12] focus:border-gold-400/40 focus:ring-2 focus:ring-gold-400/20"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='none' viewBox='0 0 16 16'%3E%3Cpath d='M4 6l4 4 4-4' stroke='%23C9A96E' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 10px center",
              }}
            >
              <option value={ALL_VALUE} className="bg-forest-800 text-ivory-100">
                All {filter.label.toLowerCase()}s
              </option>
              {options[filter.optionKey].map((option) => (
                <option key={option} value={option} className="bg-forest-800 text-ivory-100">
                  {option}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <button
        type="button"
        onClick={onReset}
        className={`h-[42px] rounded-xl border px-5 text-[13px] font-semibold transition-all duration-200 ${
          hasActiveFilter
            ? "border-gold-400/40 bg-gold-400/15 text-gold-300 hover:bg-gold-400/25"
            : "border-white/10 bg-white/[0.06] text-forest-300/60 hover:bg-white/[0.1] hover:text-ivory-200"
        }`}
      >
        Reset
      </button>
    </section>
  );
}
