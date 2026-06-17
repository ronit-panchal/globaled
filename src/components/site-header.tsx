import Link from "next/link";
import { CourseMegaMenu } from "@/components/course-mega-menu";
import { navItems } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/88 backdrop-blur-xl duration-200 overflow-visible">
      <div className="mx-auto max-w-7xl px-3 py-3 sm:px-6 lg:px-8 overflow-visible">
        <div className="flex items-center gap-4 overflow-visible">
          {/* Logo - Left */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--brand-blue)] text-lg font-bold text-white shadow-[0_14px_32px_rgba(30,115,190,0.28)] duration-200">
              G
            </div>
            <div className="hidden min-w-0 md:block">
              <p className="truncate text-sm font-semibold text-[var(--brand-blue)] duration-200">
                GlobalEd
              </p>
              <p className="font-caption truncate text-xs uppercase tracking-[0.25em] text-slate-500">
                Study Abroad Guidance
              </p>
            </div>
          </Link>

          {/* Navigation - Center */}
          <nav className="hidden items-center justify-center gap-0.5 flex-1 lg:flex overflow-visible">
            <CourseMegaMenu />
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-9 items-center whitespace-nowrap rounded-full px-3 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-100 hover:text-[var(--brand-blue)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons - Right */}
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <a
              href="tel:+919999999999"
              className="hidden lg:inline-flex h-9 items-center rounded-full border border-slate-200 px-4 text-sm font-medium text-slate-700 transition-all duration-200 hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] hover:bg-slate-50 whitespace-nowrap"
            >
              Call Now
            </a>
            <Link
              href="/contact"
              className="hidden lg:inline-flex h-9 items-center rounded-full bg-[var(--brand-gold)] px-4 text-sm font-semibold text-slate-950 shadow-[0_14px_32px_rgba(255,200,87,0.32)] transition-all duration-200 hover:shadow-[0_18px_40px_rgba(255,200,87,0.4)] hover:scale-105 whitespace-nowrap"
            >
              Book Free Consultation
            </Link>
          </div>

          {/* Mobile Menu */}
          <details className="group relative lg:hidden shrink-0">
            <summary className="list-none rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer transition-all duration-200 hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] hover:bg-slate-50">
              Menu
            </summary>
            <div className="absolute right-0 top-[calc(100%+12px)] w-[min(92vw,20rem)] rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl">
              <div className="grid gap-2">
                <Link
                  href="/courses"
                  className="rounded-2xl bg-[var(--brand-blue)] px-4 py-3 text-sm font-semibold text-white"
                >
                  Courses
                </Link>
                <Link
                  href="/courses/master"
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-50 hover:text-[var(--brand-blue)]"
                >
                  Masters
                </Link>
                <Link
                  href="/courses/bachelor"
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-50 hover:text-[var(--brand-blue)]"
                >
                  Bachelors
                </Link>
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-50 hover:text-[var(--brand-blue)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="mt-4 grid gap-2">
                <a
                  href="tel:+919999999999"
                  className="rounded-2xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] hover:bg-slate-50"
                >
                  Call Now
                </a>
                <Link
                  href="/contact"
                  className="rounded-2xl bg-[var(--brand-gold)] px-4 py-3 text-center text-sm font-semibold text-slate-950 transition-all duration-200 hover:shadow-[0_14px_32px_rgba(255,200,87,0.4)] hover:scale-105"
                >
                  Book Free Consultation
                </Link>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
