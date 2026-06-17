import { SectionHeading } from "@/components/section-heading";
import { processSteps, serviceHighlights } from "@/lib/site-data";

export default function AboutPage() {
  return (
    <main>
      <section className="bg-[var(--surface-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About GlobalEd"
            title="A supportive study abroad partner for students and parents."
            description="GlobalEd is positioned as a trust-led counselling brand that simplifies international admissions, exams, funding clarity, and student readiness."
          />
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[34px] bg-slate-950 p-8 text-white shadow-[0_24px_55px_rgba(15,23,42,0.16)]">
              <p className="text-2xl font-semibold">What makes the approach different</p>
              <div className="mt-6 grid gap-5">
                {serviceHighlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[24px] border border-white/10 bg-white/5 p-5"
                  >
                    <p className="text-lg font-semibold">{item.title}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[34px] border border-slate-200 bg-white p-8 shadow-[0_20px_40px_rgba(15,23,42,0.05)]">
              <p className="text-2xl font-semibold text-[var(--brand-blue)]">
                How a student journey is managed
              </p>
              <div className="mt-6 space-y-4">
                {processSteps.map((item, index) => (
                  <div
                    key={item.title}
                    className="rounded-[24px] bg-[var(--surface-alt)] p-5"
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-blue)]">
                      Step {index + 1}
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
