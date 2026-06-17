import Image from "next/image";
import Link from "next/link";
import type { CourseProgram, DegreeSummary } from "@/lib/course-data";

type CourseCollectionProps = {
  summary: DegreeSummary;
  programs: CourseProgram[];
};

export function CourseCollection({ summary, programs }: CourseCollectionProps) {
  return (
    <section className="bg-[var(--surface-alt)] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.78fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-[var(--brand-blue)]">
              {summary.accent}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              {summary.title} study abroad courses with a clearer route map.
            </h1>
            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              {summary.description} Select a program to open a dedicated page with
              country options, universities, tuition, and visual detail cards.
            </p>
          </div>
          <div className="rounded-[32px] bg-slate-950 p-6 text-white shadow-[0_24px_60px_rgba(15,23,42,0.16)]">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
              Quick actions
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <Link
                href="/courses"
                className="rounded-2xl bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/10"
              >
                View all courses
              </Link>
              <Link
                href="/contact"
                className="rounded-2xl bg-[var(--brand-gold)] px-4 py-3 text-sm font-semibold text-slate-950"
              >
                Book consultation
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program) => (
            <article
              key={program.slug}
              className="group overflow-hidden rounded-[34px] border border-slate-200 bg-white shadow-[0_18px_36px_rgba(15,23,42,0.05)] transition hover:-translate-y-1"
            >
              <div className="relative min-h-48 overflow-hidden">
                {program.universityCards[0]?.imageUrl ? (
                  <Image
                    fill
                    src={program.universityCards[0].imageUrl}
                    alt={program.title}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ) : null}
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.08),rgba(15,23,42,0.72))]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,200,87,0.22),transparent_45%)]" />
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900">
                  {program.shortTitle}
                </div>
                <div className="absolute bottom-4 left-4 right-4 rounded-[22px] bg-black/45 p-4 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                    Best for
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white">
                    {program.spotlight}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-2xl font-semibold text-slate-950">
                  {program.title}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {program.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {program.countries.slice(0, 3).map((country) => (
                    <span
                      key={country}
                      className="rounded-full bg-[var(--surface-alt)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700"
                    >
                      {country}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/courses/program/${program.slug}`}
                  className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-blue)]"
                >
                  Explore course
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
