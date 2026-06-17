"use client";

import { useMemo, useState } from "react";
import type { University } from "@/lib/site-data";

type UniversityTickerProps = {
  universities: University[];
};

export function UniversityTicker({ universities }: UniversityTickerProps) {
  const [selectedName, setSelectedName] = useState(universities[0]?.name ?? "");

  const selectedUniversity = useMemo(
    () => universities.find((item) => item.name === selectedName) ?? universities[0],
    [selectedName, universities],
  );

  if (!selectedUniversity) {
    return null;
  }

  return (
    <div className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-[0_20px_40px_rgba(15,23,42,0.07)]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-blue)]">
            Trending universities
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
            Use this floating shortlist style section to highlight active interest
            destinations and drive more enquiries from students comparing options.
          </p>
        </div>
        <a
          href="/contact"
          className="rounded-full bg-[var(--brand-gold)] px-5 py-2.5 text-center text-sm font-semibold text-slate-950"
        >
          Request shortlist
        </a>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 pb-2 md:flex-nowrap md:overflow-x-auto">
        {universities.map((item) => {
          const active = item.name === selectedName;

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setSelectedName(item.name)}
              className={`shrink-0 snap-start rounded-full border px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "border-[var(--brand-blue)] bg-[var(--brand-blue)] text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]"
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 rounded-[28px] bg-slate-950 p-5 text-white md:p-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-2xl font-semibold">{selectedUniversity.name}</p>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-300">
            {selectedUniversity.country}
          </p>
          <p className="mt-5 text-sm leading-7 text-slate-300">
            Popular courses: {selectedUniversity.courses.join(", ")}
          </p>
        </div>
        <div className="grid gap-4 rounded-[24px] bg-white/8 p-5 text-sm text-slate-100 sm:grid-cols-2">
          <div>
            <p className="font-caption uppercase tracking-[0.24em] text-slate-300">
              Intake
            </p>
            <p className="mt-2 text-base font-semibold">{selectedUniversity.intake}</p>
          </div>
          <div>
            <p className="font-caption uppercase tracking-[0.24em] text-slate-300">
              Tuition
            </p>
            <p className="mt-2 text-base font-semibold">{selectedUniversity.tuition}</p>
          </div>
          <div className="sm:col-span-2">
            <a
              href="/contact"
              className="inline-flex rounded-full bg-[var(--brand-gold)] px-5 py-2.5 font-semibold text-slate-950"
            >
              Enquire about this university
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
