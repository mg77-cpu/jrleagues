import Navbar from "@/components/shared/navbar";

const contactCards = [
  {
    title: "Call Us",
    detail: "214.207.4639",
    sub: "Monday - Friday, 9 AM - 6 PM CST",
    icon: "📞",
  },
  {
    title: "Email Us",
    detail: "contact@jnrleagues.com",
    sub: "We’ll respond within 24 hours",
    icon: "✉️",
  },
];

const partnerships = [
  {
    title: "For Schools",
    subtitle: "Intramural League Model",
    items: [
      "Games during/after school hours",
      "We provide all equipment, refs, management",
      "Pricing: $3,500–$6,500 per season (50–150 students)",
    ],
  },
  {
    title: "For Recreation Centers & Communities",
    subtitle: "Partnership Opportunities",
    items: [
      "Facility rental or revenue sharing partnerships",
      "Co-branded marketing and community engagement",
      "Turnkey league operations",
    ],
  },
];

export default function ContactPage() {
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
              Get Started
            </div>
            <h1 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
              Ready to Bring Jr Sports Leagues to Your Organization?
            </h1>
            <p className="mt-4 text-sm text-[#6b625d] sm:text-base">
              Contact us for a free consultation and facility assessment.
            </p>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {contactCards.map((card) => (
            <div
              key={card.title}
              className="rounded-3xl border border-[#f4511e]/15 bg-white p-8 text-center shadow-[0_20px_40px_rgba(20,17,15,0.08)]"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#fff7f2] text-2xl text-[#f4511e] shadow-[0_10px_24px_rgba(244,81,30,0.2)]">
                {card.icon}
              </div>
              <h2 className="mt-5 text-lg font-semibold text-[#1f160f]">
                {card.title}
              </h2>
              <p className="mt-2 text-base font-semibold text-[#f4511e]">
                {card.detail}
              </p>
              <p className="mt-2 text-sm text-[#6b625d]">{card.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9c8f86]">
            Follow Us
          </p>
          <div className="mt-4 inline-flex items-center justify-center rounded-full border border-[#f4511e]/25 bg-white px-6 py-2 text-sm font-semibold text-[#f4511e]">
            @jrsportleagues
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-[#f4511e]/20 bg-[#fff2e8] p-10 shadow-[0_20px_40px_rgba(244,81,30,0.1)]">
          <h3 className="text-center text-2xl font-semibold text-[#f4511e]">
            Partnership Opportunities
          </h3>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {partnerships.map((partner) => (
              <div key={partner.title}>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f160f]">
                  {partner.title}
                </p>
                <p className="mt-2 text-sm text-[#f4511e]">
                  {partner.subtitle}
                </p>
                <ul className="mt-4 space-y-3 text-sm text-[#6b625d]">
                  {partner.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[#f4511e]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f160f]">
              Where Champions Are Made
            </p>
            <button className="mt-4 rounded-full bg-[#f4511e] px-8 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-[0_14px_30px_rgba(244,81,30,0.35)] transition hover:-translate-y-0.5 hover:bg-[#e24414]">
              Schedule Free Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
