import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { coursePrograms, degreeSummaries } from "@/lib/course-data";

export default function CoursesPage() {
  const masters = coursePrograms.filter((course) => course.degree === "masters");
  const bachelors = coursePrograms.filter((course) => course.degree === "bachelors");

  return (
    <main className="overflow-x-clip">
      <section className="relative overflow-hidden bg-[var(--surface-alt)] py-20">
        <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top_left,_rgba(97,192,230,0.22),_transparent_50%),radial-gradient(circle_at_top_right,_rgba(255,200,87,0.22),_transparent_45%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Courses"
            title="A structured course explorer built for clear student decisions."
            description="The flow starts with degree selection, then moves into specific courses, and finally into detailed university pages for each program."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {degreeSummaries.map((degree) => (
              <Link
                key={degree.key}
                href={degree.key === "masters" ? "/courses/master" : "/courses/bachelor"}
                className="group overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_22px_50px_rgba(15,23,42,0.08)] transition hover:-translate-y-1"
              >
                <div className="grid gap-0 md:grid-cols-[1fr_0.88fr]">
                  <div className="p-8">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand-blue)]">
                      {degree.accent}
                    </p>
                    <h2 className="mt-4 text-3xl font-semibold text-slate-950">
                      {degree.title}
                    </h2>
                    <p className="mt-4 text-base leading-8 text-slate-600">
                      {degree.description}
                    </p>
                    <div className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white">
                      Open {degree.title} page
                    </div>
                  </div>
                  <div className="relative min-h-64 overflow-hidden">
                    <Image
                      fill
                      src={
                        degree.key === "masters"
                          ? "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                          : "https://images.unsplash.com/photo-1498243691581-b145c3f54a5b?auto=format&fit=crop&w=1200&q=80"
                      }
                      alt={`${degree.title} hero`}
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.18),rgba(15,23,42,0.72))]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,200,87,0.24),transparent_45%)]" />
                    <div className="absolute bottom-4 left-4 right-4 rounded-[24px] bg-white/12 p-4 text-white backdrop-blur-md">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                        Includes
                      </p>
                      <p className="mt-2 text-sm leading-6">
                        {degree.key === "masters"
                          ? "MBA, MS, MSc, MIM, Finance, Public Health"
                          : "BTech, BBA, BCom, BA, BSc, MBBS"}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-[36px] bg-slate-950 p-8 text-white sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
              Popular programs
            </p>
            <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {coursePrograms.slice(0, 6).map((course) => (
                <Link
                  key={course.slug}
                  href={`/courses/program/${course.slug}`}
                  className="rounded-[24px] border border-white/10 bg-white/5 px-5 py-4 transition hover:bg-white/10"
                >
                  <p className="text-lg font-semibold">{course.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {course.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Masters"
            title="Postgraduate courses with stronger specialization and career focus."
            description="These are the programs most students compare first when planning a study abroad master's degree."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {masters.map((course) => (
              <article
                key={course.slug}
                className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_18px_36px_rgba(15,23,42,0.05)]"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-blue)]">
                  Masters
                </p>
                <p className="mt-3 text-2xl font-semibold text-slate-950">
                  {course.title}
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  {course.summary}
                </p>
                <Link
                  href={`/courses/program/${course.slug}`}
                  className="mt-6 inline-flex rounded-full bg-[var(--brand-blue)] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Open {course.shortTitle}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bachelors"
            title="Undergraduate courses for students starting their international journey."
            description="These programs are built for clarity, subject fit, and long-term study progression."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {bachelors.map((course) => (
              <article
                key={course.slug}
                className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_18px_36px_rgba(15,23,42,0.05)]"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-blue)]">
                  Bachelors
                </p>
                <p className="mt-3 text-2xl font-semibold text-slate-950">
                  {course.title}
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  {course.summary}
                </p>
                <Link
                  href={`/courses/program/${course.slug}`}
                  className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Open {course.shortTitle}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
