export default function DashboardHeader({ totalRecords }) {
  const now = new Date();
  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  const dateStr = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);

  return (
    <header className="mb-7 flex items-end justify-between gap-6 animate-fade-in">
      <div>
        <p className="text-sm font-medium text-forest-500">{dateStr}</p>
        <h1 className="mt-1.5 font-display text-[32px] font-bold leading-tight text-forest-900">
          {greeting}
        </h1>
        {/* <p className="mt-1.5 text-[13px] leading-relaxed text-forest-600/70">
          Your property intelligence overview is ready
        </p> */}
      </div>

      <div className="flex items-center gap-4">
        {/* Records badge */}
        <div className="rounded-2xl border border-gold-200/50 bg-ivory-50/80 px-5 py-3 text-right shadow-card">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">
            Active Records
          </p>
          <p className="mt-0.5 font-display text-2xl font-bold text-forest-900">
            {totalRecords}
          </p>
        </div>
      </div>
    </header>
  );
}
