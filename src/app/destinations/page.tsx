import { SectionHeading } from "@/components/section-heading";
import { destinations } from "@/lib/site-data";

export default function DestinationsPage() {
  return (
    <main>
      <section className="bg-[var(--surface-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Destinations"
            title="Compare countries with clarity before you apply."
            description="Each destination page is designed to reduce confusion around tuition, fit, work opportunities, and course demand so students can shortlist with confidence."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {destinations.map((item) => (
              <article
                key={item.slug}
                className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_20px_40px_rgba(15,23,42,0.06)]"
              >
                <p className="text-2xl font-semibold text-[var(--brand-blue)]">
                  {item.title}
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600">{item.blurb}</p>
                <div className="mt-6 grid gap-4 rounded-[24px] bg-slate-50 p-5 text-sm text-slate-700 sm:grid-cols-2">
                  <div>
                    <p className="font-semibold text-slate-900">Average tuition</p>
                    <p className="mt-2">{item.tuition}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Work rights snapshot</p>
                    <p className="mt-2">{item.workRights}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.topCourses.map((course) => (
                    <span
                      key={course}
                      className="rounded-full bg-[var(--surface-alt)] px-3 py-2 text-sm font-medium text-slate-700"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
