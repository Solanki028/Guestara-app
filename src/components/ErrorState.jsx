export default function ErrorState({ message, onRetry }) {
  return (
    <div className="flex min-h-[500px] items-center justify-center rounded-[24px] border border-coral-200/40 bg-coral-50/30 p-8 shadow-panel">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-coral-100/80">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="text-coral-500">
            <circle cx="12" cy="12" r="10" />
            <path d="M15 9l-6 6M9 9l6 6" />
          </svg>
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-coral-500">
          Data Load Failed
        </p>
        <h1 className="mt-2 font-display text-xl font-bold text-forest-900">
          Could not read bookings data
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-forest-600/70">
          {message}
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 rounded-xl bg-forest-600 px-6 py-3 text-[13px] font-semibold text-white shadow-luxury transition-all duration-200 hover:bg-forest-700 hover:shadow-luxury-lg"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
