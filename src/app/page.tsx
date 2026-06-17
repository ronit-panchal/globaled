/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import type { CSSProperties } from "react";
import { FaqAccordion } from "@/components/faq-accordion";
import { LeadForm } from "@/components/lead-form";
import { SectionHeading } from "@/components/section-heading";
import { UniversityTicker } from "@/components/university-ticker";
import {
  blogPosts,
  costEstimateTable,
  courseCategories,
  destinations,
  examCards,
  faqs,
  processSteps,
  serviceHighlights,
  stats,
  studentEssentials,
  testimonials,
  universities,
} from "@/lib/site-data";
import { heroBackdropCards } from "@/lib/course-data";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <section className="relative overflow-hidden bg-[var(--surface-alt)]">
        <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top_left,_rgba(97,192,230,0.22),_transparent_55%),radial-gradient(circle_at_top_right,_rgba(255,200,87,0.22),_transparent_42%)]" />
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {heroBackdropCards.map((card) => (
            <div
              key={`${card.country}-${card.title}`}
              className="hero-float absolute overflow-hidden rounded-[28px] border border-white/50 bg-white/75 shadow-[0_24px_70px_rgba(15,23,42,0.12)] backdrop-blur-md"
              style={{
                top: card.top,
                left: card.left,
                width: card.width,
                animationDelay: card.delay,
                ["--rotate-angle"]: card.rotate,
              } as CSSProperties}
            >
              <div className="relative min-h-40 overflow-hidden">
                {card.imageUrl ? (
                  <Image
                    fill
                    src={card.imageUrl}
                    alt=""
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 360px"
                  />
                ) : null}
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.12),rgba(15,23,42,0.78))]" />
              </div>
              <div className="flex items-center gap-3 p-4">
                <Image
                  src={card.flagUrl}
                  width={40}
                  height={40}
                  alt={`${card.country} flag`}
                  className="h-10 w-10 rounded-full border border-white object-cover shadow-sm"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand-blue)]">
                    {card.country}
                  </p>
                  <p className="truncate text-sm font-semibold text-slate-950">
                    {card.title}
                  </p>
                  <p className="truncate text-xs text-slate-500">{card.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-24 lg:pt-20">
          <div className="relative">
            <div className="inline-flex rounded-full border border-[var(--brand-blue)]/15 bg-white px-4 py-2 text-sm font-semibold text-[var(--brand-blue)] shadow-[0_14px_30px_rgba(30,115,190,0.08)]">
              Trusted global education guidance for students and parents
            </div>
            <h1 className="mt-8 max-w-3xl text-5xl font-semibold tracking-tight text-[var(--brand-blue)] sm:text-6xl">
              Build your future abroad with a clearer, calmer, smarter plan.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              GlobalEd helps students move from confusion to confident action
              through personalized counselling, university shortlisting, exam
              guidance, visa support, and student essentials.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[var(--brand-blue)] px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_36px_rgba(30,115,190,0.25)] transition hover:-translate-y-0.5"
              >
                Book Free Consultation
              </a>
              <a
                href="#cost-estimator"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]"
              >
                Check Cost Estimate
              </a>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[26px] border border-white/70 bg-white/90 p-5 shadow-[0_18px_40px_rgba(15,23,42,0.05)]"
                >
                  <p className="text-3xl font-semibold text-[var(--brand-blue)]">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <LeadForm
              formType="hero"
              sourcePage="/"
              title="Start with a quick profile check"
              description="Share your destination, course, and timeline. The team can use this to guide the first conversation with more clarity."
              compact
            />
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <UniversityTicker universities={universities} />
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why GlobalEd"
            title="Everything a student needs to move from interest to admission readiness."
            description="This section is built to feel more trustworthy and actionable than a generic service grid. It explains the support model in plain language and keeps the focus on outcomes."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {serviceHighlights.map((item) => (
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
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Blog"
            title="Expert insights that make GlobalEd feel active, credible, and SEO-ready."
            description="A small featured blog section on the homepage gives the showcase a more complete business presence and makes the blog button feel purposeful instead of decorative."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <article className="rounded-[34px] bg-slate-950 p-8 text-white shadow-[0_28px_60px_rgba(15,23,42,0.18)] sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                Featured blog
              </p>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                {blogPosts[0].title}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
                {blogPosts[0].excerpt}
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
                <span className="rounded-full border border-white/10 px-4 py-2">
                  {blogPosts[0].category}
                </span>
                <span className="rounded-full border border-white/10 px-4 py-2">
                  {blogPosts[0].readTime}
                </span>
              </div>
              <a
                href={`/blog/${blogPosts[0].slug}`}
                className="mt-8 inline-flex rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-semibold text-slate-950"
              >
                Read featured article
              </a>
            </article>

            <div className="grid gap-6">
              {blogPosts.slice(1).map((post) => (
                <article
                  key={post.slug}
                  className="rounded-[30px] border border-slate-200 bg-white p-7 shadow-[0_18px_36px_rgba(15,23,42,0.05)]"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-blue)]">
                    {post.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-950">
                    {post.title}
                  </h3>
                  <p className="mt-4 text-base leading-8 text-slate-600">
                    {post.excerpt}
                  </p>
                  <a
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex text-sm font-semibold text-[var(--brand-blue)]"
                  >
                    Read article
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Destinations"
            title="Popular study destinations with the right mix of outcomes and affordability."
            description="Give students a strong first comparison layer instead of overwhelming them with too much information too early."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {destinations.map((item) => (
              <article
                key={item.slug}
                className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_18px_36px_rgba(15,23,42,0.05)]"
              >
                <p className="text-2xl font-semibold text-[var(--brand-blue)]">
                  {item.title}
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600">{item.blurb}</p>
                <p className="mt-6 text-sm font-semibold text-slate-900">
                  Average tuition
                </p>
                <p className="mt-2 text-sm text-slate-600">{item.tuition}</p>
                <a
                  href="/contact"
                  className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Explore this destination
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Courses"
            title="Show high-interest courses before students ask for them."
            description="This section is designed to capture intent early and move students toward a consultation based on subject interest."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {courseCategories.map((item) => (
              <article
                key={item.title}
                className="rounded-[30px] border border-slate-200 bg-white p-7 shadow-[0_18px_36px_rgba(15,23,42,0.05)]"
              >
                <p className="text-xl font-semibold text-[var(--brand-blue)]">
                  {item.title}
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Exams"
            title="IELTS, PTE, and spoken English support should feel visible and conversion-ready."
            description="Students often want to know where they stand before they commit to counselling. This layout helps answer that early."
            tone="light"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {examCards.map((item) => (
              <article
                key={item.title}
                className="rounded-[30px] border border-white/10 bg-white/5 p-8"
              >
                <p className="text-xl font-semibold text-white">{item.title}</p>
                <p className="mt-4 text-base leading-8 text-slate-300">
                  {item.description}
                </p>
                <p className="mt-6 font-caption text-xs uppercase tracking-[0.22em] text-slate-400">
                  {item.meta}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Student Essentials"
            title="An IDP-style essentials section that makes the site feel genuinely useful."
            description="This utility-led section helps the brand feel complete by covering the real planning concerns students and parents care about after admission."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {studentEssentials.map((item) => (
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
                <p className="mt-6 font-caption text-xs uppercase tracking-[0.22em] text-slate-500">
                  {item.meta}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cost-estimator" className="bg-[var(--surface-alt)] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
          <LeadForm
            formType="consultation"
            sourcePage="/#cost-estimator"
            title="Book your consultation"
            description="Inspired by AECC's consultation intent, this block combines a high-value lead form with a practical cost estimation experience."
          />

          <div className="rounded-[34px] border border-slate-200 bg-white p-6 shadow-[0_20px_40px_rgba(15,23,42,0.06)] sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-blue)]">
              Cost estimate table
            </p>
            <h3 className="mt-4 text-3xl font-semibold text-slate-950">
              Give students a realistic first budget before they commit.
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
              This section should help GlobalEd qualify better leads by showing an
              honest annual estimate range for tuition, living, and mandatory
              student expenses.
            </p>
            <div className="mt-8 overflow-x-auto rounded-[26px] border border-slate-200">
              <table className="min-w-[760px] border-collapse text-left text-sm">
                <thead className="bg-slate-950 text-white">
                  <tr>
                    <th className="px-4 py-4 font-semibold">Country</th>
                    <th className="px-4 py-4 font-semibold">Tuition</th>
                    <th className="px-4 py-4 font-semibold">Living</th>
                    <th className="px-4 py-4 font-semibold">Visa + insurance</th>
                    <th className="px-4 py-4 font-semibold">Annual estimate</th>
                  </tr>
                </thead>
                <tbody>
                  {costEstimateTable.map((row) => (
                    <tr key={row.country} className="border-t border-slate-200">
                      <td className="px-4 py-4 font-semibold text-slate-900">
                        {row.country}
                      </td>
                      <td className="px-4 py-4 text-slate-600">{row.tuition}</td>
                      <td className="px-4 py-4 text-slate-600">{row.living}</td>
                      <td className="px-4 py-4 text-slate-600">{row.visaInsurance}</td>
                      <td className="px-4 py-4 text-slate-600">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="A six-step journey that makes the process feel guided, not overwhelming."
            description="This is where the brand earns trust by showing that the student journey is structured, not ad hoc."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {processSteps.map((item, index) => (
              <article
                key={item.title}
                className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_18px_36px_rgba(15,23,42,0.05)]"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-blue)]">
                  Step {index + 1}
                </p>
                <p className="mt-4 text-xl font-semibold text-slate-900">{item.title}</p>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Success stories"
            title="Use social proof to lower hesitation and increase enquiry quality."
            description="The cards below are shaped more like mini narratives than plain testimonials so the site feels more premium and believable."
            tone="light"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.title}
                className="rounded-[30px] border border-white/10 bg-white/5 p-8"
              >
                <p className="text-xl font-semibold text-white">{item.title}</p>
                <p className="mt-4 text-base leading-8 text-slate-300">
                  {item.description}
                </p>
                <p className="mt-6 font-caption text-xs uppercase tracking-[0.22em] text-slate-400">
                  {item.meta}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="A cleaner, Yocket-inspired FAQ experience that answers the real objections."
            description="This FAQ section is intentionally prominent because it reduces friction around exams, cost, timeline, and trust before a student reaches out."
          />
          <div className="mt-12">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[36px] bg-[linear-gradient(135deg,var(--brand-blue),#0f4d82)] p-8 text-white shadow-[0_28px_60px_rgba(30,115,190,0.28)] sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/80">
              Final call to action
            </p>
            <h3 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Help the next student feel informed, supported, and ready to move.
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-8 text-blue-50">
              This closing section is designed to work as the final conversion push
              for students who have scrolled through destinations, costs, and FAQs.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-semibold text-slate-950"
              >
                Book Consultation
              </a>
              <a
                href="https://wa.me/919999999999"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
