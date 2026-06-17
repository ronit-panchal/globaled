import Link from "next/link";
import { navItems, studentEssentials } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_0.9fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--brand-blue)] text-lg font-bold text-white">
              G
            </div>
            <div>
              <p className="text-lg font-semibold text-white">GlobalEd</p>
              <p className="font-caption text-xs uppercase tracking-[0.25em] text-slate-400">
                Your Journey Abroad Starts Here
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
            GlobalEd supports students and parents with transparent counselling,
            university shortlisting, applications, visa guidance, and essential
            readiness for studying abroad.
          </p>
          <div className="mt-6 space-y-2 text-sm text-slate-400">
            <p>Phone: +91 99999 99999</p>
            <p>Email: hello@globaled.co.in</p>
            <p>Hours: Monday to Saturday, 10:00 AM to 7:00 PM</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white">
            Explore
          </p>
          <div className="mt-5 grid gap-3">
            <Link
              href="/courses"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Courses
            </Link>
            <Link
              href="/courses/master"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Masters
            </Link>
            <Link
              href="/courses/bachelor"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Bachelors
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-400 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/privacy-policy"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white">
            Student Essentials
          </p>
          <div className="mt-5 grid gap-3">
            {studentEssentials.slice(0, 6).map((item) => (
              <p key={item.title} className="text-sm text-slate-400">
                {item.title}
              </p>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
