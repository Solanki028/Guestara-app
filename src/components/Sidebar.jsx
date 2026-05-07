const NAV_ITEMS = [
  {
    label: "Dashboard",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
    active: true,
  },
  {
    label: "Calendar",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    label: "Bookings",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 14l2 2 4-4" />
      </svg>
    ),
  },
  {
    label: "Rooms",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M3 21V7a2 2 0 012-2h14a2 2 0 012 2v14" />
        <path d="M9 21V13h6v8" />
        <path d="M10 9h4" />
      </svg>
    ),
  },
  {
    label: "Guests",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M21 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    label: "Reports",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
  },
];

export default function Sidebar() {
  return (
    <aside className="flex w-[252px] flex-shrink-0 flex-col bg-gradient-to-b from-forest-700 to-forest-800">
      {/* Brand */}
      <div className="px-5 pb-5 pt-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-gold-400/15 font-display text-lg font-bold text-gold-400 ring-1 ring-gold-400/25">
            G
          </div>
          <div>
            <p className="font-display text-[15px] font-semibold text-ivory-100">
              Guestara
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-300/70">
              Operations
            </p>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div className="mx-5 h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 px-3 pt-5">
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-forest-400/60">
          Main Menu
        </p>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`sidebar-link ${item.active ? "sidebar-link-active" : "sidebar-link-default"}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>



    </aside>
  );
}
