import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/site-data";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata() {
  return {
    title: "Blog | GlobalEd",
    description: "Study abroad insights, exam guidance, and student essentials.",
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link href="/blog" className="text-sm font-semibold text-[var(--brand-blue)]">
          Back to blog
        </Link>
        <article className="mt-6 rounded-[36px] border border-slate-200 bg-white p-8 shadow-[0_20px_44px_rgba(15,23,42,0.05)] sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand-blue)]">
            {post.category}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            {post.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-500">
            <span>{post.readTime}</span>
            <span>{post.publishedAt}</span>
          </div>
          <p className="mt-6 text-lg leading-8 text-slate-600">{post.excerpt}</p>
          <div className="mt-10 space-y-6">
            {post.content.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-slate-600">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
