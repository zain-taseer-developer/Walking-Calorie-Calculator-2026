import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { BlogCard } from "./BlogCard";

export function RecentBlogsSection() {
  const latestPosts = getAllPosts().slice(0, 4);

  return (
    <section
      id="latest-guides"
      className="mx-auto my-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      aria-labelledby="latest-guides-heading"
    >
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-50/70 via-white to-slate-50 p-4 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 sm:p-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-brand-100/70 px-3 py-1 text-xs font-semibold text-brand-800 dark:bg-brand-950/80 dark:text-brand-300">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Fresh from the blog</span>
            </div>
            <h2
              id="latest-guides-heading"
              className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
            >
              Latest Walking &amp; Fitness Guides
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800 dark:text-brand-400 dark:hover:text-brand-300"
          >
            Explore all blogs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="grid min-w-[1120px] grid-cols-4 gap-3">
            {latestPosts.map((post) => (
              <BlogCard key={post.frontmatter.slug} post={post} compact />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
