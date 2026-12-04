import type { ReactNode } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getBlogPost, BLOG_POSTS } from "../data/blog";
import { usePageMeta, buildBreadcrumbsSchema } from "../lib/seo";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CtaBand, InfoDisclosure } from "../components/ui";
import { openWaitlistModal } from "../lib/waitlist";
import { CheckIcon, InfoIcon } from "../components/icons";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function renderContentWithLinks(text: string): ReactNode {
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const linkText = match[1];
    const href = match[2];
    const isInternal = href.startsWith("/");

    if (isInternal) {
      parts.push(
        <Link
          key={match.index}
          to={href}
          className="font-medium text-brand-600 underline decoration-brand-500/40 underline-offset-2 hover:text-brand-700 hover:decoration-brand-500 dark:text-brand-400 dark:decoration-brand-400/40 dark:hover:text-brand-300"
        >
          {linkText}
        </Link>,
      );
    } else {
      parts.push(
        <a
          key={match.index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand-600 underline decoration-brand-500/40 underline-offset-2 hover:text-brand-700 hover:decoration-brand-500 dark:text-brand-400 dark:decoration-brand-400/40 dark:hover:text-brand-300"
        >
          {linkText}
        </a>,
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}

export default function BlogPost() {
  const { slug = "" } = useParams();
  const post = getBlogPost(slug);

  const breadcrumbs = [
    { name: "Blog", path: "/blog" },
    { name: post?.title ?? "Article", path: `/blog/${slug}` },
  ];

  usePageMeta({
    title: post ? post.metaTitle : "Article Not Found — GTMSip",
    description: post ? post.metaDescription : "The requested article could not be found.",
    canonicalUrl: `/blog/${slug}`,
    ogType: "article",
    jsonLd: post
      ? [
          buildBreadcrumbsSchema(breadcrumbs),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.metaDescription,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://gtmsip.com/blog/${post.slug}`,
            },
            author: {
              "@type": "Person",
              name: post.author.name,
              jobTitle: post.author.role,
            },
            publisher: {
              "@type": "Organization",
              name: "GTMSip",
              logo: {
                "@type": "ImageObject",
                url: "https://gtmsip.com/images/logo-256.png",
              },
            },
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            image: "https://gtmsip.com/images/og-image.png",
          },
        ]
      : undefined,
  });

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const related = BLOG_POSTS.filter((p) => post.relatedPosts.includes(p.slug)).slice(0, 3);

  const formattedDate = new Date(post.datePublished).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      {/* Article Header */}
      <header className="container-x max-w-3xl pt-8 pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 dark:text-[#7a8296]">
          <span className="chip font-mono">
            {post.category}
          </span>
          <span>·</span>
          <time dateTime={post.datePublished}>{formattedDate}</time>
          <span>·</span>
          <span className="font-mono tabular-nums">{post.readTime}</span>
        </div>

        <h1 className="mt-4 text-3xl font-medium leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]">
          {post.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
          {post.excerpt}
        </p>

        {/* Clean editorial byline */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-y border-stone-200 py-3.5 text-sm dark:border-[#eef0f5]/[0.08]">
          <div>
            <span className="font-medium text-stone-900 dark:text-[#eef0f5]">
              {post.author.name}
            </span>
            <span className="mx-2 text-stone-400 dark:text-[#7a8296]">·</span>
            <span className="text-stone-500 dark:text-[#a3a9b8]">
              {post.author.role}
            </span>
          </div>
        </div>
      </header>

      {/* Article Content Layout */}
      <article className="container-x max-w-3xl pb-16">
        {/* Compact Key Takeaways & Contents strip */}
        <div className="mb-10 grid gap-5 md:grid-cols-2">
          <aside className="min-w-0 rounded-2xl border border-stone-200 bg-stone-50 p-5 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
            <p className="font-mono text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
              Key takeaways
            </p>
            <ul className="mt-3 space-y-2 text-[13px] leading-snug text-stone-700 dark:text-[#a3a9b8]">
              {post.takeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckIcon size={14} className="mt-0.5 shrink-0 text-stone-500 dark:text-[#7a8296]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </aside>

          <nav
            aria-label="Table of Contents"
            className="min-w-0 rounded-2xl border border-stone-200 bg-stone-50 p-5 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]"
          >
            <p className="font-mono text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
              In this article
            </p>
            <ol className="mt-3 space-y-2 text-[13px] leading-snug">
              {post.sections.map((section, idx) => {
                const anchor = slugify(section.heading);
                return (
                  <li key={idx}>
                    <a
                      href={`#${anchor}`}
                      className="group flex items-baseline gap-2 text-stone-600 transition-colors hover:text-stone-900 dark:text-[#a3a9b8] dark:hover:text-[#eef0f5]"
                    >
                      <span className="font-mono text-[11px] font-medium tabular-nums text-stone-400 dark:text-[#7a8296]">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span className="underline-offset-4 group-hover:underline">
                        {section.heading}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>

        {/* Sections */}
        <div className="prose-legal space-y-10 text-[16px] leading-relaxed text-stone-700 dark:text-[#a3a9b8]">
          {post.sections.map((section, idx) => {
            const sectionId = slugify(section.heading);
            return (
              <section key={idx} id={sectionId} className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl font-medium tracking-[-0.015em] text-stone-900 dark:text-[#eef0f5] sm:text-3xl">
                  {section.heading}
                </h2>

                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{renderContentWithLinks(p)}</p>
                ))}

                {section.callout &&
                  (section.callout.type === "warning" ? (
                    <InfoDisclosure
                      compact
                      className="not-prose mt-4"
                      label="Platform caution"
                      summary={section.callout.text.split(/[.!?](?:\s|$)/)[0] + "."}
                    >
                      <p className="text-xs leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                        {renderContentWithLinks(section.callout.text)}
                      </p>
                    </InfoDisclosure>
                  ) : (
                    <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-4 text-sm leading-relaxed text-stone-700 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c] dark:text-[#a3a9b8]">
                      <p className="mb-1 flex items-center gap-1.5 font-mono text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                        <InfoIcon size={14} className="shrink-0 text-stone-500 dark:text-[#7a8296]" />
                        Key tip
                      </p>
                      <p>{renderContentWithLinks(section.callout.text)}</p>
                    </div>
                  ))}
              </section>
            );
          })}
        </div>

        {/* Product Integration Callout Card */}
        <div className="mt-14 rounded-2xl border border-stone-200 bg-stone-50 p-7 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
          <span className="eyebrow">See it in action</span>
          <h3 className="mt-2 text-xl font-medium text-stone-900 dark:text-[#eef0f5]">
            Implement this workflow with GTMSip
          </h3>
          <p className="mt-2 text-sm text-stone-600 dark:text-[#a3a9b8]">
            GTMSip brings together Google Maps &amp; Firecrawl lead discovery, Claude MCP workflows, and shared WhatsApp &amp; Instagram inboxes into one compliant workspace.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={openWaitlistModal}
              className="btn-primary"
            >
              Join the waitlist
            </button>
            <Link
              to={`/solutions/${post.relatedSolutionSlug}`}
              className="btn-secondary"
            >
              Explore related solution →
            </Link>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="section border-y border-stone-200 bg-stone-50/50 dark:border-[#eef0f5]/[0.08] dark:bg-[#0b0d14]" aria-labelledby="related-articles-heading">
          <div className="container-x">
            <h2 id="related-articles-heading" className="text-xl font-medium sm:text-2xl">
              Related playbooks &amp; articles
            </h2>

            <div
              className={`mt-6 grid gap-5 ${
                related.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {related.map((item) => (
                <article key={item.slug} className="min-w-0">
                  <Link
                    to={`/blog/${item.slug}`}
                    className="card card-hover group flex h-full flex-col justify-between p-6"
                  >
                    <div>
                      <span className="font-mono text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                        {item.category}
                      </span>
                      <h3 className="mt-2 text-base font-medium leading-snug text-stone-900 dark:text-[#eef0f5]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-[#a3a9b8] line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                    <span className="mt-4 text-xs font-medium text-stone-900 transition-colors group-hover:text-brand-600 dark:text-[#eef0f5] dark:group-hover:text-brand-300">
                      Read playbook →
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand className="pt-16 sm:pt-20 lg:pt-24" />
    </>
  );
}
