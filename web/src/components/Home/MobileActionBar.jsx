export default function MobileActionBar() {
  const scrollToBooking = () => {
    const target =
      document.getElementById("idopontok") || document.getElementById("kapcsolat")
    target?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div
      role="region"
      aria-label="Gyors műveletek"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-[#c39d4a]/30 bg-[#fdfaf5]/95 px-4 py-3 shadow-[0_-8px_28px_rgba(24,38,60,0.12)] backdrop-blur-md lg:hidden"
    >
      <a
        href="tel:+36301385202"
        className="flex items-center justify-center gap-2 rounded-full border border-[#18263c]/25 bg-white py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#18263c] transition-colors active:bg-[#f7f2ea]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        Hívás
      </a>

      <button
        type="button"
        onClick={scrollToBooking}
        className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#18263c] py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e3c883] shadow-sm transition-colors active:bg-[#2a3f61]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M16 2v4" />
          <path d="M8 2v4" />
          <path d="M3 10h18" />
        </svg>
        Foglalás
      </button>
    </div>
  )
}
