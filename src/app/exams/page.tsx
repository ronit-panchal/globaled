import { SectionHeading } from "@/components/section-heading";
import { examCards } from "@/lib/site-data";

export default function ExamsPage() {
  return (
    <main>
      <section className="bg-[var(--surface-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Exams"
            title="IELTS, PTE, and spoken English guidance under one roof."
            description="This section is designed to answer one of the first questions students ask: which test should I take, how should I prepare, and what score do I actually need?"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {examCards.map((item) => (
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
