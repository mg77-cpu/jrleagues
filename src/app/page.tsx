import Navbar from "@/components/shared/navbar";

const features = [
  {
    title: "Multi-Sport Support",
    description:
      "Manage soccer, tennis, volleyball, basketball, and lacrosse with sport-specific rules and scoring.",
    icon: "🏆",
  },
  {
    title: "Team Management",
    description:
      "Coaches create teams, upload logos, manage rosters, and invite players with unique codes.",
    icon: "👥",
  },
  {
    title: "Smart Scheduling",
    description:
      "Automated conflict-free scheduling for fields, courts, and multi-sport seasons.",
    icon: "📅",
  },
  {
    title: "League Shop",
    description:
      "Sell uniforms and gear with custom names and numbers, fully integrated.",
    icon: "🛍️",
  },
  {
    title: "Live Scores & Standings",
    description:
      "Real-time updates keep families and coaches informed all season long.",
    icon: "📈",
  },
  {
    title: "Role-Based Dashboards",
    description:
      "Admin, coach, parent, and player views — each with the right tools.",
    icon: "🛡️",
  },
];

const pricingTiers = [
  {
    name: "Tiny Tykes",
    ages: "Ages 4-5",
    price: "$145",
    highlight: false,
    perks: [
      "Team jersey with number",
      "8 regular season games",
      "Playoff eligibility",
      "Trophy/medal",
      "Insurance coverage",
      "No scores kept · focus on fun!",
    ],
  },
  {
    name: "Rookies",
    ages: "Ages 6-7",
    price: "$175",
    highlight: false,
    perks: [
      "Team jersey with number",
      "8 regular season games",
      "Playoff eligibility",
      "Trophy/medal",
      "Insurance coverage",
      "Recreational competition",
    ],
  },
  {
    name: "Juniors",
    ages: "Ages 8-10",
    price: "$205",
    highlight: true,
    perks: [
      "Team jersey with number",
      "8 regular season games",
      "Playoff eligibility",
      "Trophy/medal",
      "Insurance coverage",
      "Standings + playoffs",
    ],
  },
  {
    name: "Seniors",
    ages: "Ages 11-13",
    price: "$235",
    highlight: false,
    perks: [
      "Team jersey with number",
      "8 regular season games",
      "Playoff eligibility",
      "Trophy/medal",
      "Insurance coverage",
      "Competitive league play",
    ],
  },
  {
    name: "Elite",
    ages: "Ages 14-16",
    price: "$265",
    highlight: false,
    perks: [
      "Team jersey with number",
      "8 regular season games",
      "Playoff eligibility",
      "Trophy/medal",
      "Insurance coverage",
      "Tournament-level competition",
    ],
  },
];

const discounts = [
  {
    label: "15% OFF",
    title: "Multi-Sport Discount",
    detail: "Register for 2+ sports in the same season.",
  },
  {
    label: "10% OFF",
    title: "Sibling Discount",
    detail: "For each additional sibling registered.",
  },
  {
    label: "$10 OFF",
    title: "Early Bird Special",
    detail: "Register 3+ weeks before season start.",
  },
];

const partnerships = [
  {
    title: "For Schools · Intramural League Model",
    price: "$3,500–$6,500 per season (50–150 students)",
    perks: [
      "Games during/after school hours",
      "All equipment provided",
      "Certified referees included",
      "Complete league management",
      "No cost to students",
    ],
  },
  {
    title: "For Recreation Centers & Communities",
    price: "Custom pricing based on partnership model",
    perks: [
      "Co-branded marketing",
      "Community engagement programs",
      "Turnkey league operations",
      "Flexible scheduling options",
      "Revenue sharing opportunities",
    ],
  },
];

export default function Home() {
  return (
    <div className="bg-[#f4511e] text-white">
      <section className="relative min-h-screen overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full border border-white/25" />
          <div className="absolute -right-28 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border border-white/20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.22)_0,rgba(255,255,255,0)_40%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.25)_0,rgba(0,0,0,0)_45%)]" />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 pb-20 pt-8 sm:px-10">
          <Navbar />

          <main className="flex flex-1 items-center justify-center">
            <div className="mx-auto w-full max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/80">
                League Operations Suite
              </div>
              <h1 className="mt-8 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                <span className="block font-[var(--font-display)] text-[1.05em]">
                  Youth Sports Leagues
                </span>
                Organized, Simplified, and Built for Growth
              </h1>
              <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
                Run multi-sport programs with a premium toolkit for scheduling,
                team management, live scoring, and a unified league shop.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                <button className="rounded-full bg-[#12100f] px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-[0_18px_40px_rgba(18,16,15,0.35)] transition hover:-translate-y-0.5 hover:bg-black">
                  Start Your League
                </button>
                <button className="rounded-full border border-white/40 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/10">
                  Browse Leagues
                </button>
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs uppercase tracking-[0.25em] text-white/70">
                {["Soccer", "Tennis", "Volleyball", "Basketball", "Lacrosse"].map(
                  (sport) => (
                    <div
                      key={sport}
                      className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2"
                    >
                      <span className="h-2 w-2 rounded-full bg-white" />
                      {sport}
                    </div>
                  ),
                )}
              </div>
            </div>
          </main>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f8f4f1] py-20 text-[#1c1917] sm:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-10 top-0 h-32 w-32 rounded-full border border-[#f4511e]/30" />
          <div className="absolute right-16 top-24 h-24 w-24 rounded-full border border-[#f4511e]/20" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[#f4511e]/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#14110f]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f4511e]/20 bg-white px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#f4511e]">
              Everything Included
            </div>
            <h2 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
              <span className="block font-[var(--font-display)] text-[1.08em]">
                Everything You Need
              </span>
              to Run a Modern Youth League
            </h2>
            <p className="mt-4 text-sm text-[#6b625d] sm:text-base">
              Comprehensive tools for league administrators, coaches, and
              families to manage every aspect of youth sports.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-3xl border border-[#f4511e]/15 bg-white p-8 shadow-[0_20px_40px_rgba(20,17,15,0.08)] transition hover:-translate-y-1 hover:border-[#f4511e]/40"
              >
                <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(244,81,30,0.08),transparent)] opacity-0 transition group-hover:opacity-100" />
                <div className="relative flex flex-col gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4511e] text-2xl text-white shadow-[0_12px_24px_rgba(244,81,30,0.35)]">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1f160f]">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#6b625d]">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-20 text-[#1c1917] sm:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-0 top-0 h-32 w-32 rounded-full bg-[#f4511e]/10 blur-2xl" />
          <div className="absolute right-10 top-24 h-24 w-24 rounded-full border border-[#f4511e]/20" />
          <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[#f4511e]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f4511e]/20 bg-[#fff7f2] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#f4511e]">
              League Pricing
            </div>
            <h2 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
              Premium Registration Tiers
            </h2>
            <p className="mt-4 text-sm text-[#6b625d] sm:text-base">
              Per player registration fees · 10-week season.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-3xl border p-8 shadow-[0_18px_40px_rgba(20,17,15,0.08)] transition hover:-translate-y-1 ${
                  tier.highlight
                    ? "border-[#f4511e] bg-[#fff7f2] shadow-[0_24px_60px_rgba(244,81,30,0.2)]"
                    : "border-[#f4511e]/15 bg-white"
                }`}
              >
                {tier.highlight && (
                  <div className="absolute right-6 top-6 rounded-full bg-[#f4511e] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                    Most Popular
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-[#1f160f]">
                      {tier.name}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#9c8f86]">
                      {tier.ages}
                    </p>
                  </div>
                </div>
                <div className="mt-6 flex items-end gap-2">
                  <span className="text-3xl font-semibold text-[#f4511e]">
                    {tier.price}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#9c8f86]">
                    per player / season
                  </span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-[#6b625d]">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[#f4511e]" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
                <button className="mt-8 w-full rounded-full bg-[#f4511e] py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-[0_14px_30px_rgba(244,81,30,0.35)] transition hover:-translate-y-0.5 hover:bg-[#e24414]">
                  Register Now
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[#f4511e]/15 bg-[#fff7f2] p-8 shadow-[0_16px_40px_rgba(244,81,30,0.08)]">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f4511e]">
                  Available Discounts
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-[#1f160f]">
                  Rewarding families who commit early
                </h3>
              </div>
              <div className="grid gap-6 sm:grid-cols-3">
                {discounts.map((discount) => (
                  <div
                    key={discount.title}
                    className="rounded-2xl border border-[#f4511e]/15 bg-white px-6 py-4 text-center"
                  >
                    <p className="text-lg font-semibold text-[#f4511e]">
                      {discount.label}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1f160f]">
                      {discount.title}
                    </p>
                    <p className="mt-1 text-xs text-[#6b625d]">
                      {discount.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f4511e]">
                Partnership Models
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-[#1f160f]">
                Built for schools, centers, and communities
              </h3>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {partnerships.map((partnership) => (
                <div
                  key={partnership.title}
                  className="rounded-3xl border border-[#f4511e]/15 bg-white p-8 shadow-[0_18px_40px_rgba(20,17,15,0.08)]"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f4511e]">
                    {partnership.title}
                  </p>
                  <p className="mt-3 text-lg font-semibold text-[#1f160f]">
                    {partnership.price}
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-[#6b625d]">
                    {partnership.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#f4511e]" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-8 w-full rounded-full border border-[#f4511e]/30 bg-[#fff7f2] py-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#f4511e] transition hover:-translate-y-0.5 hover:bg-[#f4511e] hover:text-white">
                    Contact Us
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-[#12100f] py-16 text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-0 top-0 h-32 w-32 rounded-full bg-[#f4511e]/20 blur-2xl" />
          <div className="absolute right-0 top-10 h-48 w-48 rounded-full bg-[#f4511e]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                  <div className="h-3 w-3 rounded-full bg-white" />
                </div>
                <span className="text-sm font-semibold uppercase tracking-[0.3em]">
                  Jr Sports Leagues
                </span>
              </div>
              <p className="mt-4 text-sm text-white/70">
                Premium league operations for modern youth sports programs.
                Scheduling, staffing, scoring, and commerce in one platform.
              </p>
              <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/60">
                <span className="rounded-full border border-white/15 px-3 py-1">
                  Soccer
                </span>
                <span className="rounded-full border border-white/15 px-3 py-1">
                  Basketball
                </span>
                <span className="rounded-full border border-white/15 px-3 py-1">
                  Lacrosse
                </span>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                Platform
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>Scheduling</li>
                <li>Team Management</li>
                <li>Live Scoring</li>
                <li>League Shop</li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                Resources
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>Pricing</li>
                <li>Partnerships</li>
                <li>Support Center</li>
                <li>Security</li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                Contact
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>hello@jnrleagues.com</li>
                <li>(555) 018-2026</li>
                <li>West Coast · Nationwide</li>
              </ul>
              <button className="mt-6 w-full rounded-full border border-white/30 bg-white/10 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:-translate-y-0.5 hover:bg-[#f4511e]">
                Book a Demo
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 md:flex-row">
            <span>© 2026 Jr Sports Leagues. All rights reserved.</span>
            <div className="flex items-center gap-4 uppercase tracking-[0.2em]">
              <span>Privacy</span>
              <span>Terms</span>
              <span>Accessibility</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
