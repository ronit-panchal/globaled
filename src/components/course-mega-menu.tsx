"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { courseQuickGroups, degreeSummaries } from "@/lib/course-data";

const degreeKeyMap = {
  masters: "masters",
  bachelors: "bachelors",
} as const;

export function CourseMegaMenu() {
  const [open, setOpen] = useState(false);
  const [activeDegree, setActiveDegree] = useState<"masters" | "bachelors">("masters");
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeGroup = useMemo(
    () => courseQuickGroups[degreeKeyMap[activeDegree]],
    [activeDegree],
  );

  function clearCloseTimer() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function openMenu() {
    clearCloseTimer();
    setOpen(true);
  }

  function closeMenuSoon() {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setOpen(false), 120);
  }

  return (
    <div className="relative hidden lg:block">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={`inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium transition-all duration-200 ${
          open
            ? "bg-[var(--brand-blue)] text-white shadow-[0_16px_30px_rgba(30,115,190,0.22)]"
            : "text-slate-700 hover:bg-slate-100 hover:text-[var(--brand-blue)]"
        }`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="courses-mega-menu"
        onMouseEnter={openMenu}
        onMouseLeave={closeMenuSoon}
      >
        Courses
        <span className="text-xs leading-none" aria-hidden="true">
          ▾
        </span>
      </button>

      <div
        id="courses-mega-menu"
        className={`fixed inset-x-4 top-20 z-50 mx-auto max-w-[78rem] rounded-[34px] border border-slate-200 bg-white p-4 shadow-[0_30px_70px_rgba(15,23,42,0.16)] transition duration-200 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
        onMouseEnter={openMenu}
        onMouseLeave={closeMenuSoon}
      >
        <div className="grid gap-4 lg:grid-cols-3 xl:grid-cols-[0.7fr_1.1fr_0.9fr]">
          <div className="rounded-[28px] bg-slate-950 p-5 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
              Degree types
            </p>
            <div className="mt-4 grid gap-3">
              {degreeSummaries.map((item) => {
                const isActive = item.key === activeDegree;

                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveDegree(item.key)}
                    className={`rounded-[22px] border px-4 py-4 text-left transition ${
                      isActive
                        ? "border-white/20 bg-white/10"
                        : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <p className="text-lg font-semibold">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {item.description}
                    </p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                      {item.accent}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-[var(--surface-alt)] p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-blue)]">
                  {activeDegree === "masters" ? "Masters" : "Bachelors"}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Select a course to open its university page.
                </p>
              </div>
              <Link
                href={activeDegree === "masters" ? "/courses/master" : "/courses/bachelor"}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--brand-blue)] shadow-sm transition hover:-translate-y-0.5"
              >
                View all
              </Link>
            </div>

            <div className="mt-4 grid gap-2 max-h-[24rem] overflow-y-auto">
              {activeGroup.map((course) => (
                <Link
                  key={course.slug}
                  href={`/courses/program/${course.slug}`}
                  className="group rounded-[20px] border border-slate-200 bg-white p-3 transition hover:-translate-y-0.5 hover:border-[var(--brand-blue)] hover:shadow-md"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                    {course.shortTitle}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">
                    {course.title}
                  </p>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                    {course.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-4 rounded-[28px] bg-slate-950 p-5 text-white">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                Popular routes
              </p>
              <div className="mt-4 grid gap-3">
                <Link
                  href="/courses/program/mba"
                  className="rounded-2xl bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/10"
                >
                  MBA and MIM
                </Link>
                <Link
                  href="/courses/program/btech"
                  className="rounded-2xl bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/10"
                >
                  BTech and BSc
                </Link>
                <Link
                  href="/courses/program/bba"
                  className="rounded-2xl bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/10"
                >
                  BBA and BCom
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-white/10">
              <div className="relative min-h-56 overflow-hidden">
                <Image
                  fill
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9d5?auto=format&fit=crop&w=1200&q=80"
                  alt="Study abroad scene"
                  className="object-cover"
                  sizes="30vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.18),rgba(15,23,42,0.72))]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,200,87,0.22),transparent_55%)]" />
                <div className="relative p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
                    Showcase ready
                  </p>
                  <p className="mt-3 max-w-xs text-xl font-semibold leading-7">
                    AECC-style course exploration with better visual hierarchy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
