import Navbar from "@/components/shared/navbar";

const timelines = [
  { label: "Now", detail: "Early access list open" },
  { label: "Spring 2026", detail: "Beta leagues pilot" },
  { label: "Summer 2026", detail: "Multi-region rollout" },
];

const focusAreas = [
  "Premium scheduling and conflict resolution",
  "Family experience dashboards and updates",
  "Referee staffing and certification workflow",
];

export default function ComingSoonPage() {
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
              Coming Soon
            </div>
            <h1 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
              A New Era of League Management Is Almost Here
            </h1>
            <p className="mt-4 text-sm text-[#6b625d] sm:text-base">
              We’re preparing a premium experience for clubs, schools, and
              community programs. Join the early access list to receive launch
              details first.
            </p>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-10">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-[#f4511e]/15 bg-white p-8 shadow-[0_20px_40px_rgba(20,17,15,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f4511e]">
              Launch Timeline
            </p>
            <div className="mt-6 space-y-5">
              {timelines.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-[#f4511e]/10 bg-[#fff7f2] px-6 py-4"
                >
                  <span className="text-sm font-semibold text-[#1f160f]">
                    {item.label}
                  </span>
                  <span className="text-sm text-[#6b625d]">{item.detail}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-[#f4511e]/15 bg-[#fff2e8] px-6 py-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f160f]">
                Early Access List
              </p>
              <p className="mt-2 text-sm text-[#6b625d]">
                Secure priority onboarding, pilot pricing, and staff training.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  className="flex-1 rounded-full border border-[#f4511e]/20 bg-white px-4 py-2 text-sm text-[#1f160f] outline-none"
                  placeholder="Email address"
                />
                <button className="rounded-full bg-[#f4511e] px-6 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-[0_14px_30px_rgba(244,81,30,0.35)] transition hover:-translate-y-0.5 hover:bg-[#e24414]">
                  Notify Me
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#f4511e]/20 bg-[#12100f] p-8 text-white shadow-[0_20px_40px_rgba(20,17,15,0.2)]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              Focus Areas
            </p>
            <h2 className="mt-4 text-2xl font-semibold">
              Built for the highest-performing sports organizations
            </h2>
            <ul className="mt-6 space-y-4 text-sm text-white/70">
              {focusAreas.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#f4511e]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-2xl border border-white/15 bg-white/5 px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Need a demo today?
              </p>
              <p className="mt-2 text-sm text-white/70">
                We can still walk you through our current platform and roadmap.
              </p>
              <button className="mt-4 w-full rounded-full border border-white/30 bg-white/10 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:-translate-y-0.5 hover:bg-[#f4511e]">
                Book a Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
