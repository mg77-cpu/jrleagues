import Navbar from "@/components/shared/navbar";

const highlights = [
  "Complete league management and scheduling",
  "All game equipment (balls, goals, nets, scoreboards)",
  "Online registration and payment processing",
  "Playoff brackets and championship tournaments",
  "Liability insurance coverage",
  "Certified officials and referees for all games",
  "Team uniforms with numbers",
  "Season standings and statistics tracking",
  "Trophies, medals, and participation awards",
];

const formats = [
  { label: "Season Structure", value: "8-week regular season + 2-week playoffs" },
  { label: "Game Days", value: "Weeknights (5–8 PM) or Saturdays (9 AM–6 PM)" },
  { label: "Game Length", value: "40–60 minutes depending on age division" },
  { label: "Teams", value: "8–12 teams per division, expandable on demand" },
];

const divisions = [
  { division: "Tiny Tykes", ages: "4–5", format: "3v3 / 4v4", competition: "No scores kept" },
  { division: "Rookies", ages: "6–7", format: "4v4 / 5v5", competition: "Recreational" },
  { division: "Juniors", ages: "8–10", format: "5v5 / 7v7", competition: "Standings + Playoffs" },
  { division: "Seniors", ages: "11–13", format: "Full team", competition: "Competitive" },
  { division: "Elite", ages: "14–16", format: "Full team", competition: "Tournament Level" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f8f4f1] text-[#1c1917]">
      <div className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-10 top-6 h-28 w-28 rounded-full border border-[#f4511e]/30" />
          <div className="absolute right-12 top-20 h-24 w-24 rounded-full border border-[#f4511e]/20" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[#f4511e]/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-8 sm:px-10">
          <Navbar />
          <div className="mx-auto mt-14 max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f4511e]/20 bg-[#fff7f2] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#f4511e]">
              About
            </div>
            <h1 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
              Organized Match Play & Competition
            </h1>
            <p className="mt-4 text-sm text-[#6b625d] sm:text-base">
              For schools, recreation centers, and community programs seeking a
              premium league experience.
            </p>
          </div>
        </div>
      </div>

      <section className="mx-auto mt-10 max-w-6xl px-6 pb-16 sm:px-10">
        <div className="rounded-3xl border border-[#f4511e]/15 bg-white p-8 shadow-[0_20px_40px_rgba(20,17,15,0.08)]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-xl font-semibold text-[#f4511e]">
                Program Overview
              </h2>
              <p className="mt-3 text-sm text-[#6b625d]">
                Jr Sports Leagues delivers turnkey recreational and competitive
                league play for schools, recreation centers, and community
                organizations. We handle logistics — from scheduling to
                officials to awards — so you can focus on serving your
                community.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#f4511e]/10 bg-[#fff7f2] px-4 py-3 text-sm text-[#6b625d]"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#f4511e]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-[#f4511e]/15 bg-white p-8 shadow-[0_20px_40px_rgba(20,17,15,0.08)]">
          <h2 className="text-xl font-semibold text-[#f4511e]">
            League Format
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {formats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#f4511e]/10 bg-[#fff7f2] px-5 py-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9c8f86]">
                  {item.label}
                </p>
                <p className="mt-3 text-sm text-[#1f160f]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-[#f4511e]/15 bg-white p-8 shadow-[0_20px_40px_rgba(20,17,15,0.08)]">
          <h2 className="text-xl font-semibold text-[#f4511e]">Age Divisions</h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-[#f4511e]/10">
            <div className="grid grid-cols-4 bg-[#fff7f2] text-xs font-semibold uppercase tracking-[0.2em] text-[#9c8f86]">
              <div className="px-4 py-3">Division</div>
              <div className="px-4 py-3">Ages</div>
              <div className="px-4 py-3">Format</div>
              <div className="px-4 py-3">Competition</div>
            </div>
            {divisions.map((division) => (
              <div
                key={division.division}
                className="grid grid-cols-4 border-t border-[#f4511e]/10 text-sm text-[#6b625d]"
              >
                <div className="px-4 py-3 font-semibold text-[#1f160f]">
                  {division.division}
                </div>
                <div className="px-4 py-3">{division.ages}</div>
                <div className="px-4 py-3">{division.format}</div>
                <div className="px-4 py-3">{division.competition}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
