"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog";
import { BlogCard } from "./BlogCard";

type BlogPostSummary = Pick<BlogPost, "frontmatter" | "readingTimeMinutes">;

export function RecentBlogsSection({
  posts,
  suppressArticle = false,
  articleLayout = false,
}: {
  posts: BlogPostSummary[];
  suppressArticle?: boolean;
  articleLayout?: boolean;
}) {
  const pathname = usePathname();
  const slug = pathname.startsWith("/blog/")
    ? pathname.split("/")[2]
    : "";

  const hideRecentBlogsRoutes = [
    "/blog",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/medical-disclaimer",
    "/editorial-policy-and-methodology",
    "/cookie-policy",
  ];

  if (
    hideRecentBlogsRoutes.includes(pathname) ||
    pathname.startsWith("/blog/category/")
  ) {
    return null;
  }

  const currentPost = posts.find((post) => post.frontmatter.slug === slug);
  const latestPosts = posts.slice(0, 3);

  if (suppressArticle && currentPost) return null;

  let displayPosts = latestPosts;
  let heading = "Latest Walking & Fitness Guides";

  if (currentPost) {
    const explicitRelated = currentPost.frontmatter.relatedPosts || [];
    const relatedBySlug = explicitRelated
      .map((relatedSlug) => posts.find((post) => post.frontmatter.slug === relatedSlug))
      .filter((post): post is BlogPostSummary => Boolean(post));
    const relatedByCategory = posts.filter(
      (post) =>
        post.frontmatter.slug !== currentPost.frontmatter.slug &&
        post.frontmatter.category === currentPost.frontmatter.category
    );
    const relatedPosts = [...relatedBySlug, ...relatedByCategory]
      .filter(
        (post, index, allPosts) =>
          post.frontmatter.slug !== currentPost.frontmatter.slug &&
          allPosts.findIndex((item) => item.frontmatter.slug === post.frontmatter.slug) === index
      )
      .slice(0, 3);

    displayPosts = relatedPosts.length > 0
      ? relatedPosts
      : posts.filter((post) => post.frontmatter.slug !== currentPost.frontmatter.slug).slice(0, 3);
    heading = "Related Blogs";
  }

  return (
    <section
      id="latest-guides"
      className={
        articleLayout
          ? "static mx-auto mt-16 mb-0 w-full max-w-[1100px] px-5 box-border"
          : "mx-auto my-6 w-full max-w-5xl px-4 sm:px-6 lg:px-8"
      }
      aria-labelledby="latest-guides-heading"
    >
      <div className={`rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-50/70 via-white to-slate-50 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 ${articleLayout ? "p-3" : "p-4 sm:p-6"}`}>
        <div className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${articleLayout ? "mb-3" : "mb-4"}`}>
          <div>
            <h2
              id="latest-guides-heading"
              className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
            >
              {heading}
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

        <div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {displayPosts.map((post) => (
              <BlogCard key={post.frontmatter.slug} post={post} compact />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
