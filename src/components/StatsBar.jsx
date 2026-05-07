const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function StatIcon({ d, gradient }) {
  return (
    <div
      className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-sm`}
    >
      <svg
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d={d} />
      </svg>
    </div>
  );
}

function MiniBar({ percent, color }) {
  return (
    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-forest-100/40">
      <div
        className={`h-full rounded-full ${color} transition-all duration-700`}
        style={{ width: `${Math.min(100, Math.max(4, percent))}%` }}
      />
    </div>
  );
}

export default function StatsBar({ stats }) {
  const cards = [
    {
      label: "Occupancy Rate",
      value: `${stats.occupancyPercent}%`,
      detail: "occupied room nights",
      icon: "M22 12h-4l-3 9L9 3l-3 9H2",
      gradient: "from-forest-500 to-forest-600",
      bar: "bg-forest-500",
      barPercent: stats.occupancyPercent,
    },
    {
      label: "Bookings",
      value: stats.totalBookings,
      detail: "overlap this month",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 5h6",
      gradient: "from-sage-400 to-sage-500",
      bar: "bg-sage-400",
      barPercent: Math.min(100, stats.totalBookings * 3),
    },
    {
      label: "Cancelled",
      value: stats.cancelledBookings,
      detail: "excluded from heatmap",
      icon: "M18.36 5.64l-12.72 12.72M5.64 5.64l12.72 12.72",
      gradient: "from-coral-400 to-coral-500",
      bar: "bg-coral-400",
      barPercent: Math.min(100, stats.cancelledBookings * 10),
    },
    {
      label: "Longest Stay",
      value: `${stats.longestStay}n`,
      detail: "max reservation length",
      icon: "M12 3v18M3 12h18",
      gradient: "from-gold-500 to-gold-600",
      bar: "bg-gold-400",
      barPercent: Math.min(100, stats.longestStay * 7),
    },
    {
      label: "Top Room Type",
      value: stats.mostBookedRoomType,
      detail: "by active bookings",
      icon: "M3 21V7a2 2 0 012-2h14a2 2 0 012 2v14M9 21V13h6v8M10 9h4",
      gradient: "from-amber-400 to-amber-500",
      bar: "bg-amber-400",
      barPercent: 72,
    },
    {
      label: "Revenue",
      value: currencyFormatter.format(stats.revenue),
      detail: "non-cancelled stays",
      icon: "M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6",
      gradient: "from-forest-400 to-forest-600",
      bar: "bg-forest-400",
      barPercent: Math.min(100, (stats.revenue / 500000) * 100),
    },
  ];

  return (
    <section className="mb-5 grid grid-cols-6 gap-4 animate-slide-up">
      {cards.map((card) => (
        <article
          key={card.label}
          className="group relative overflow-hidden rounded-2xl border border-gold-200/30 bg-ivory-50/80 p-4 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
        >
          {/* Decorative corner */}
          <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-gradient-to-br from-gold-200/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <StatIcon d={card.icon} gradient={card.gradient} />
          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-forest-500/70">
            {card.label}
          </p>
          <p className="mt-1 truncate font-display text-[22px] font-bold text-forest-900">
            {card.value}
          </p>
          <p className="mt-0.5 text-[11px] text-forest-500/60">{card.detail}</p>
          <MiniBar percent={card.barPercent} color={card.bar} />
        </article>
      ))}
    </section>
  );
}
