import { formatRangeLabel, formatShortDate, nightsBetween } from "../utils/dateUtils";

const STATUS_STYLES = {
  confirmed: {
    bg: "bg-sage-100",
    text: "text-forest-700",
    dot: "bg-sage-400",
  },
  checked_in: {
    bg: "bg-sky-50",
    text: "text-sky-800",
    dot: "bg-sky-400",
  },
  checked_out: {
    bg: "bg-ivory-300/60",
    text: "text-forest-600",
    dot: "bg-forest-300",
  },
  cancelled: {
    bg: "bg-coral-50",
    text: "text-coral-500",
    dot: "bg-coral-400",
  },
};

function getInitials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const AVATAR_COLORS = [
  "from-forest-400 to-forest-600",
  "from-gold-400 to-gold-600",
  "from-sage-400 to-sage-500",
  "from-amber-400 to-amber-500",
  "from-coral-300 to-coral-400",
  "from-sky-400 to-sky-500",
];

function hashColor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) {
    h = name.charCodeAt(i) + ((h << 5) - h);
  }
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

export default function BookingPanel({ range, bookings, onClear }) {
  const title = range ? formatRangeLabel(range) : "Select a date range";

  return (
    <aside className="rounded-[24px] border border-gold-200/25 bg-ivory-50/70 p-5 shadow-panel backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-600">
            Booking Intelligence
          </p>
          <h2 className="mt-1.5 font-display text-xl font-bold text-forest-900">
            {title}
          </h2>
          <p className="mt-1 text-[12px] text-forest-500/70">
            {range
              ? `${bookings.length} booking${bookings.length === 1 ? "" : "s"} overlapping selection`
              : "Drag across the calendar or click a single day."}
          </p>
        </div>
        {range && (
          <button
            type="button"
            onClick={onClear}
            className="rounded-xl border border-gold-200/40 bg-ivory-100/80 px-3.5 py-2 text-[12px] font-semibold text-forest-700 transition-all duration-200 hover:bg-ivory-200 hover:shadow-sm"
          >
            Clear
          </button>
        )}
      </div>

      {/* Gold divider */}
      <div className="my-4 h-px bg-gradient-to-r from-transparent via-gold-300/30 to-transparent" />

      {/* Bookings list */}
      <div className="max-h-[660px] space-y-3 overflow-auto pr-1">
        {!range && <EmptyPanel message="No selection yet" icon="select" />}
        {range && bookings.length === 0 && (
          <EmptyPanel message="No bookings overlap this range" icon="empty" />
        )}
        {bookings.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
      </div>
    </aside>
  );
}

function BookingCard({ booking }) {
  const status = STATUS_STYLES[booking.status] || STATUS_STYLES.checked_out;
  const nights = nightsBetween(booking.checkIn, booking.checkOut);
  const gradient = hashColor(booking.guestName);

  return (
    <article className="group rounded-2xl border border-gold-200/20 bg-white/60 p-4 shadow-sm transition-all duration-200 hover:shadow-card">
      {/* Guest row */}
      <div className="flex items-center gap-3">
        <div
          className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-[11px] font-bold text-white shadow-sm`}
        >
          {getInitials(booking.guestName)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[14px] font-semibold text-forest-900">
            {booking.guestName}
          </h3>
          <p className="mt-0.5 text-[12px] text-forest-500/70">
            Room {booking.roomNumber} · {booking.roomType}
          </p>
        </div>
        <StatusBadge status={booking.status} styles={status} />
      </div>

      {/* Details grid */}
      <dl className="mt-3 grid grid-cols-2 gap-2.5 border-t border-gold-100/40 pt-3">
        <Detail label="Check-in" value={formatShortDate(booking.checkIn)} />
        <Detail label="Check-out" value={formatShortDate(booking.checkOut)} />
        <Detail
          label="Duration"
          value={`${nights} night${nights !== 1 ? "s" : ""}`}
        />
        <Detail label="Source" value={booking.source} />
      </dl>
    </article>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-forest-400/60">
        {label}
      </dt>
      <dd className="mt-0.5 text-[13px] font-medium text-forest-800">
        {value}
      </dd>
    </div>
  );
}

function StatusBadge({ status, styles }) {
  return (
    <span
      className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] ${styles.bg} ${styles.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
      {status.replace("_", " ")}
    </span>
  );
}

function EmptyPanel({ message, icon }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gold-200/40 bg-ivory-100/50 p-8 text-center">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-forest-100/40">
        {icon === "select" ? (
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="text-forest-400">
            <path d="M5 9l4 4L19 3M5 21h14" />
          </svg>
        ) : (
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="text-forest-400">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 15h8M9 9h.01M15 9h.01" />
          </svg>
        )}
      </div>
      <p className="text-[13px] font-medium text-forest-500/60">{message}</p>
    </div>
  );
}
