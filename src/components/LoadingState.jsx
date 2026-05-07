export default function LoadingState() {
  return (
    <div className="flex min-h-[500px] items-center justify-center rounded-[24px] border border-gold-200/25 bg-ivory-50/70 shadow-panel">
      <div className="text-center">
        <div className="relative mx-auto mb-6 h-14 w-14">
          <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-gold-200/40 border-t-forest-500" />
          <div className="absolute inset-2 animate-spin rounded-full border-[2px] border-transparent border-b-gold-400" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-forest-500/70">
          Loading bookings
        </p>
        <p className="mt-2 text-[13px] text-forest-600/60">
          Preparing your occupancy intelligence...
        </p>
      </div>
    </div>
  );
}
