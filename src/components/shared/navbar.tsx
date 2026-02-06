export default function Navbar() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30">
          <div className="h-3 w-3 rounded-full bg-white" />
        </div>
        <span className="text-sm font-semibold tracking-[0.2em] uppercase">
          Jr Sports Leagues
        </span>
      </div>
      <nav className="hidden items-center gap-6 text-sm text-white/80 md:flex">
        <a className="transition hover:text-white" href="/about">
          About
        </a>
        <a className="transition hover:text-white" href="/leagues">
          Sports
        </a>
        <a className="transition hover:text-white" href="#">
          Pricing
        </a>
        <a className="transition hover:text-white" href="/coming-soon">
          Leagues
        </a>
        <a className="transition hover:text-white" href="/coming-soon">
          Shop
        </a>
        <a className="transition hover:text-white" href="/contact">
          Contact
        </a>
      </nav>
      <button className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#14110f] shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition hover:-translate-y-0.5">
        Login
      </button>
    </header>
  );
}
