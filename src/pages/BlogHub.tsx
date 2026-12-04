import { useState } from "react";
import { Link } from "react-router-dom";
import { BLOG_POSTS, type BlogPost } from "../data/blog";
import { usePageMeta, buildBreadcrumbsSchema } from "../lib/seo";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageHeader, CtaBand } from "../components/ui";
import { ArrowRightIcon } from "../components/icons";

const CATEGORIES = [
  "All",
  "WhatsApp Marketing",
  "AI & Sales Automation",
  "Lead Generation",
  "Social Selling",
] as const;

export default function BlogHub() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredPosts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  const gridColsClass =
    filteredPosts.length === 1
      ? "max-w-xl"
      : filteredPosts.length === 2 || filteredPosts.length === 4
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";

  const breadcrumbs = [{ name: "Blog", path: "/blog" }];

  usePageMeta({
    title: "GTMSip Blog: AI Sales & WhatsApp Marketing Playbooks",
    description:
      "Actionable guides and walkthroughs for WhatsApp marketing automation, Firecrawl lead scraping, Claude MCP sales workflows, and Instagram comment-to-DM.",
    canonicalUrl: "/blog",
    jsonLd: [
      buildBreadcrumbsSchema(breadcrumbs),
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "GTMSip Growth & Technology Blog",
        description:
          "Insights on AI sales automation, WhatsApp CRM, Firecrawl lead scraping, and social selling.",
        url: "https://gtmsip.com/blog",
        blogPost: BLOG_POSTS.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: `https://gtmsip.com/blog/${post.slug}`,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
          author: {
            "@type": "Person",
            name: post.author.name,
          },
        })),
      },
    ],
  });

  const featured = BLOG_POSTS[0];

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow="GTMSip knowledge hub"
        title={
          <>
            Tactics, playbooks &amp;{" "}
            <span className="text-stone-500 dark:text-[#a3a9b8]">
              engineering insights
            </span>
          </>
        }
        description="Learn how modern revenue teams replace manual copy-paste busywork with Firecrawl lead scraping, Claude MCP workflows, and compliant WhatsApp & Instagram sales."
      />

      <section className="section pt-6" aria-label="Blog Articles">
        <div className="container-x">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-6 dark:border-[#eef0f5]/[0.08]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`h-9 rounded-[8px] px-3.5 text-xs font-medium transition-colors duration-150 ${
                  selectedCategory === cat
                    ? "bg-[#111827] text-white dark:bg-[#eef0f5] dark:text-[#0b0d14]"
                    : "border border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c] dark:text-[#a3a9b8] dark:hover:border-[#eef0f5]/[0.16] dark:hover:text-[#eef0f5]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured Post (shown if All is selected) */}
          {selectedCategory === "All" && featured && (
            <div className="mt-8">
              <Link
                to={`/blog/${featured.slug}`}
                className="card card-hover group grid gap-8 p-6 sm:p-10 lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-mono font-medium text-stone-700 dark:text-[#eef0f5]">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                        Featured playbook
                      </span>
                      <span className="text-stone-400 dark:text-[#7a8296]">·</span>
                      <span className="font-mono tabular-nums text-stone-500 dark:text-[#7a8296]">
                        {featured.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 text-2xl font-medium leading-tight tracking-[-0.02em] sm:text-3xl lg:text-4xl">
                      {featured.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8] sm:text-base">
                      {featured.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-4 dark:border-[#eef0f5]/[0.08]">
                    <div>
                      <p className="text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                        {featured.author.name}
                      </p>
                      <p className="text-[11px] text-stone-500 dark:text-[#7a8296]">
                        {featured.author.role} · {new Date(featured.datePublished).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-900 transition-colors group-hover:text-brand-600 dark:text-[#eef0f5] dark:group-hover:text-brand-300">
                      Read guide
                      <ArrowRightIcon
                        size={15}
                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center rounded-xl border border-stone-200 bg-stone-50 p-6 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28] lg:col-span-4">
                  <p className="font-mono text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
                    Key takeaways
                  </p>
                  <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-stone-700 dark:text-[#a3a9b8]">
                    {featured.takeaways.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-400 dark:bg-[#7a8296]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </div>
          )}

          {/* Grid of Articles */}
          <div className={`mt-10 grid gap-5 ${gridColsClass}`}>
            {filteredPosts.map((post) => (
              <article key={post.slug} className="min-w-0">
                <Link
                  to={`/blog/${post.slug}`}
                  className="card card-hover group flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-stone-500 dark:text-[#7a8296]">
                      <span className="font-mono font-medium text-stone-700 dark:text-[#a3a9b8]">
                        {post.category}
                      </span>
                      <span className="font-mono tabular-nums">{post.readTime}</span>
                    </div>

                    <h3 className="mt-3 text-lg font-medium leading-snug tracking-[-0.01em] text-stone-900 dark:text-[#eef0f5]">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8] line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-stone-200/70 pt-4 dark:border-[#eef0f5]/[0.08]">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="block text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                          {post.author.name}
                        </span>
                        <span className="block text-[11px] text-stone-500 dark:text-[#7a8296]">
                          {new Date(post.datePublished).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-stone-900 transition-colors group-hover:text-brand-600 dark:text-[#eef0f5] dark:group-hover:text-brand-300">
                        Read →
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
