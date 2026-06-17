import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { blogPosts } from "@/lib/site-data";

export default function BlogPage() {
  const featured = blogPosts[0];

  return (
    <main>
      <section className="bg-[var(--surface-alt)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Blog"
            title="Insights that help students make better study abroad decisions."
            description="A polished blog section gives the brand more credibility, better SEO potential, and an easy way to showcase expertise without cluttering the main service pages."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-[34px] bg-slate-950 p-8 text-white shadow-[0_28px_60px_rgba(15,23,42,0.18)] sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                Featured article
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
                <span className="rounded-full border border-white/10 px-4 py-2">
                  {featured.category}
                </span>
                <span className="rounded-full border border-white/10 px-4 py-2">
                  {featured.readTime}
                </span>
                <span className="rounded-full border border-white/10 px-4 py-2">
                  {featured.publishedAt}
                </span>
              </div>
              <Link
                href={`/blog/${featured.slug}`}
                className="mt-8 inline-flex rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-semibold text-slate-950"
              >
                Read featured post
              </Link>
            </article>

            <div className="grid gap-6">
              {blogPosts.slice(1).map((post) => (
                <article
                  key={post.slug}
                  className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_18px_36px_rgba(15,23,42,0.05)]"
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
                  <div className="mt-6 flex items-center justify-between gap-4 text-sm text-slate-500">
                    <span>{post.readTime}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-semibold text-[var(--brand-blue)]"
                    >
                      Read more
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
