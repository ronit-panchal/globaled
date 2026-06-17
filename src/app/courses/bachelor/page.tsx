import Link from "next/link";
import { CourseCollection } from "@/components/course-collection";
import { coursePrograms, degreeSummaries } from "@/lib/course-data";

export default function BachelorCoursesPage() {
  const bachelors = coursePrograms.filter((course) => course.degree === "bachelors");

  return (
    <main className="overflow-x-clip">
      <CourseCollection summary={degreeSummaries[1]} programs={bachelors} />
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[34px] bg-[var(--surface-alt)] p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-blue)]">
              Quick picks
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {bachelors.map((course) => (
                <Link
                  key={course.slug}
                  href={`/courses/program/${course.slug}`}
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:text-[var(--brand-blue)]"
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
