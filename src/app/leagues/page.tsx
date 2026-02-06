import Navbar from "@/components/shared/navbar";

const sports = [
  {
    name: "Soccer",
    season: "Spring · Fall",
    ages: "Ages 4–16",
    detail: "Skill-first training, small-sided formats, weekend showcases.",
    accent: "#f4511e",
  },
  {
    name: "Basketball",
    season: "Winter",
    ages: "Ages 6–16",
    detail: "Indoor leagues with live scoring, standings, and playoffs.",
    accent: "#f68b1f",
  },
  {
    name: "Volleyball",
    season: "Spring · Summer",
    ages: "Ages 8–16",
    detail: "Clinic + league format with certified coaching staff.",
    accent: "#ff7b54",
  },
  {
    name: "Lacrosse",
    season: "Spring",
    ages: "Ages 7–16",
    detail: "Stick skills, game IQ, and competitive league play.",
    accent: "#e24d42",
  },
  {
    name: "Tennis",
    season: "Summer",
    ages: "Ages 6–14",
    detail: "Match play ladders and private coaching options.",
    accent: "#f2a93b",
  },
  {
    name: "Flag Football",
    season: "Fall",
    ages: "Ages 6–14",
    detail: "Fast-paced, contact-free play with weekly highlights.",
    accent: "#d9472b",
  },
];

const divisions = [
  { division: "Tiny Tykes", ages: "4–5", format: "3v3 / 4v4", competition: "No scores kept" },
  { division: "Rookies", ages: "6–7", format: "4v4 / 5v5", competition: "Recreational" },
  { division: "Juniors", ages: "8–10", format: "5v5 / 7v7", competition: "Standings + Playoffs" },
  { division: "Seniors", ages: "11–13", format: "Full team", competition: "Competitive" },
  { division: "Elite", ages: "14–16", format: "Full team", competition: "Tournament Level" },
];

const benefits = [
  "Certified officials and sport-specific coaching",
  "Team uniforms, medals, and participation awards",
  "Live scoring, standings, and parent updates",
  "Flexible scheduling and multi-sport discounts",
];

export default function LeaguesPage() {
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
              Leagues & Sports
            </div>
            <h1 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
              Premium Youth Leagues Built for Growth
            </h1>
            <p className="mt-4 text-sm text-[#6b625d] sm:text-base">
              Explore season schedules, age divisions, and competitive formats
              designed for every athlete.
            </p>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sports.map((sport) => (
            <div
              key={sport.name}
              className="group relative overflow-hidden rounded-3xl border border-[#f4511e]/15 bg-white p-8 shadow-[0_20px_40px_rgba(20,17,15,0.08)]"
            >
              <div
                className="absolute right-6 top-6 h-10 w-10 rounded-full opacity-20"
                style={{ backgroundColor: sport.accent }}
              />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9c8f86]">
                {sport.season}
              </p>
              <h2 className="mt-3 text-xl font-semibold text-[#1f160f]">
                {sport.name}
              </h2>
              <p className="mt-2 text-sm text-[#f4511e]">{sport.ages}</p>
              <p className="mt-4 text-sm text-[#6b625d]">{sport.detail}</p>
              <button className="mt-6 rounded-full border border-[#f4511e]/30 bg-[#fff7f2] px-6 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#f4511e] transition hover:-translate-y-0.5 hover:bg-[#f4511e] hover:text-white">
                View League
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-10">
        <div className="rounded-3xl border border-[#f4511e]/15 bg-white p-8 shadow-[0_20px_40px_rgba(20,17,15,0.08)]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f4511e]">
                League Format
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-[#1f160f]">
                Structured for competition and player development
              </h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 rounded-2xl border border-[#f4511e]/10 bg-[#fff7f2] px-4 py-3 text-sm text-[#6b625d]"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#f4511e]" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-10">
        <div className="rounded-3xl border border-[#f4511e]/15 bg-white p-8 shadow-[0_20px_40px_rgba(20,17,15,0.08)]">
          <h3 className="text-xl font-semibold text-[#f4511e]">Age Divisions</h3>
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
