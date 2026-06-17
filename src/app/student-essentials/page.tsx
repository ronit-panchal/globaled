import { SectionHeading } from "@/components/section-heading";
import { studentEssentials } from "@/lib/site-data";

export default function StudentEssentialsPage() {
  return (
    <main>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Student Essentials"
            title="Support students beyond admission with the practical things that actually matter."
            description="Inspired by the utility-first feel of IDP, this page positions GlobalEd as a full support partner instead of only an admissions consultant."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {studentEssentials.map((item) => (
              <article
                key={item.title}
                className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_18px_36px_rgba(15,23,42,0.05)]"
              >
                <p className="text-xl font-semibold text-[var(--brand-blue)]">
                  {item.title}
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  {item.description}
                </p>
                <p className="mt-6 font-caption text-xs uppercase tracking-[0.24em] text-slate-500">
                  {item.meta}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
