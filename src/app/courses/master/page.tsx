import Link from "next/link";
import { CourseCollection } from "@/components/course-collection";
import { coursePrograms, degreeSummaries } from "@/lib/course-data";

export default function MasterCoursesPage() {
  const masters = coursePrograms.filter((course) => course.degree === "masters");

  return (
    <main className="overflow-x-clip">
      <CourseCollection summary={degreeSummaries[0]} programs={masters} />
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[34px] bg-slate-950 p-8 text-white sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
              Next step
            </p>
            <p className="mt-4 max-w-3xl text-2xl font-semibold">
              Choose a course to open the university page and compare countries.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {masters.map((course) => (
                <Link
                  key={course.slug}
                  href={`/courses/program/${course.slug}`}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
                >
                  {course.shortTitle}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
