import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { coursePrograms } from "@/lib/course-data";

type ProgramPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return coursePrograms.map((program) => ({ slug: program.slug }));
}

export function generateMetadata() {
  return {
    title: "Course | GlobalEd",
    description: "Detailed course page with universities, country options, and application guidance.",
  };
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const course = coursePrograms.find((item) => item.slug === slug);

  if (!course) {
    notFound();
  }

  return (
    <main className="overflow-x-clip">
      <section className="relative overflow-hidden bg-[var(--surface-alt)] py-16">
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_left,_rgba(97,192,230,0.22),_transparent_55%),radial-gradient(circle_at_top_right,_rgba(255,200,87,0.22),_transparent_45%)]" />
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand-blue)]">
              {course.degree === "masters" ? "Masters pathway" : "Bachelors pathway"}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              {course.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              {course.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {course.countries.map((country) => (
                <span
                  key={country}
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm"
                >
                  {country}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-[var(--brand-blue)] px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_36px_rgba(30,115,190,0.25)]"
              >
                Get expert guidance
              </Link>
              <Link
                href="/courses"
                className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700"
              >
                Back to courses
              </Link>
            </div>
          </div>

          <div className="relative z-10 grid gap-4">
            <div className="rounded-[34px] bg-slate-950 p-6 text-white shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                Course snapshot
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Degree
                  </p>
                  <p className="mt-2 text-base font-semibold">
                    {course.degree === "masters" ? "Masters" : "Bachelors"}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Best for
                  </p>
                  <p className="mt-2 text-base font-semibold">{course.spotlight}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Universities
                  </p>
                  <p className="mt-2 text-base font-semibold">
                    {course.universityCards.length}+ options
                  </p>
                </div>
              </div>
            </div>

            <div className="relative min-h-80 overflow-hidden rounded-[34px] shadow-[0_24px_60px_rgba(15,23,42,0.16)]">
              {course.universityCards[0]?.imageUrl ? (
                <Image
                  fill
                  src={course.universityCards[0].imageUrl}
                  alt={course.title}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 30vw"
                />
              ) : null}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.1),rgba(15,23,42,0.78))]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,200,87,0.22),transparent_45%)]" />
              <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-900">
                {course.shortTitle}
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-[24px] bg-black/42 p-5 text-white backdrop-blur-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">
                  Why it matters
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-7">
                  {course.whyItMatters.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {course.universityCards.map((university) => (
              <article
                key={university.name}
                className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_18px_36px_rgba(15,23,42,0.05)]"
              >
                <div className="relative min-h-48 overflow-hidden">
                  {university.imageUrl ? (
                    <Image
                      fill
                      src={university.imageUrl}
                      alt={university.name}
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.08),rgba(15,23,42,0.72))]" />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900">
                    {university.country}
                  </div>
                  <Image
                    src={university.flagUrl}
                    alt={`${university.country} flag`}
                    width={36}
                    height={36}
                    className="absolute right-4 top-4 h-9 w-9 rounded-full border border-white object-cover shadow-md"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xl font-semibold text-slate-950">
                    {university.name}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{university.note}</p>
                  <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-2xl bg-[var(--surface-alt)] p-3">
                      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                        Tuition
                      </p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {university.tuition}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[var(--surface-alt)] p-3">
                      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                        Duration
                      </p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {university.duration}
                      </p>
                    </div>
                    <div className="col-span-2 rounded-2xl bg-[var(--surface-alt)] p-3">
                      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                        Intake
                      </p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {university.intake}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
