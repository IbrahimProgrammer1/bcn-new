"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Quote,
} from "lucide-react";
import { NEWS_ARTICLES } from "@/data/college";
import { useApplyModal } from "@/components/ApplyModalProvider";
import { useCmsItems } from "@/lib/site-content";
import FormattedText, {
  renderInlineFormatting,
} from "@/components/content/FormattedText";
import ContentBlocksRenderer from "@/components/content/ContentBlocksRenderer";
import {
  getNewsSummary,
  NewsItemLink,
  resolveNewsExternalUrl,
} from "@/lib/news-utils";

export default function NewsDetailClient({
  articleParam,
}: {
  articleParam?: string;
}) {
  const articles = useCmsItems("news", NEWS_ARTICLES);
  const article = articles.find(
    (item) => item.slug === articleParam || item.id === articleParam
  );
  const [activePhoto, setActivePhoto] = useState(0);
  const { openApplyModal } = useApplyModal();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  if (!article) {
    return (
      <div className="grid min-h-[50vh] place-items-center bg-[#FAF9FC] px-4 py-16 text-center">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#5B3391] uppercase">
            Article unavailable
          </p>
          <h1 className="mt-3 font-display text-3xl font-medium text-[#151126]">
            This story is no longer available.
          </h1>
          <Link
            href="/news"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#151126] px-5 py-3 text-sm font-semibold text-white"
          >
            Browse all news <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  const related = articles
    .filter((a) => (a.slug || a.id) !== (article.slug || article.id))
    .slice(0, 3);

  const validGallery = Array.isArray(article.gallery)
    ? article.gallery.filter(
        (g) =>
          g &&
          typeof g === "object" &&
          typeof g.image === "string" &&
          g.image.trim() !== ""
      )
    : [];

  const gallery =
    validGallery.length > 0
      ? validGallery
      : typeof article.image === "string" && article.image.trim() !== ""
        ? [{ image: article.image, label: "Featured", caption: article.title }]
        : [];

  const currentPhoto = gallery[activePhoto] ?? gallery[0] ?? null;

  const bodyParagraphs = Array.isArray(article.body)
    ? article.body.filter(
        (p): p is string => typeof p === "string" && p.trim() !== ""
      )
    : [];

  const highlights = Array.isArray(article.highlights)
    ? article.highlights.filter(
        (item): item is string => typeof item === "string" && item.trim() !== ""
      )
    : [];

  const summary = getNewsSummary(article);
  const externalUrl = resolveNewsExternalUrl(article);
  const hasAuthorMeta = Boolean(
    article.author?.trim() ||
      article.authorRole?.trim() ||
      article.readTime?.trim()
  );

  return (
    <div className="bg-[#FAF9FC]">
      {/* Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-[74px] z-30 h-1 origin-left bg-gradient-to-r from-[#5B3391] to-[#1D82C6]"
      />

      {/* Article Header */}
      <section className="relative border-b border-[#151126]/10 bg-[#FAF9FC] pt-14 pb-12 sm:pt-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-full border border-[#151126]/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#151126] transition hover:border-[#5B3391] hover:text-[#5B3391]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All College News
            </Link>
            {article.category?.trim() && (
              <span className="rounded-full bg-[#EDE7F7] px-3.5 py-1 font-mono text-xs font-semibold text-[#5B3391]">
                {article.category}
              </span>
            )}
            {article.date?.trim() && (
              <span className="font-mono text-xs text-[#151126]/55">
                {article.date}
              </span>
            )}
          </div>

          <h1 className="mt-6 font-display text-4xl leading-[1.1] font-medium tracking-tight text-[#151126] sm:text-6xl">
            {renderInlineFormatting(article.title || "Untitled Story", true)}
          </h1>

          {summary && (
            <FormattedText
              text={summary}
              className="mt-5 max-w-3xl text-lg leading-relaxed text-[#151126]/70"
            />
          )}

          {externalUrl && (
            <div className="mt-6">
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#5B3391] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#472475]"
              >
                Open External Link
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}

          {hasAuthorMeta && (
            <div className="mt-8 flex items-center gap-4 border-t border-[#151126]/10 pt-6">
              {article.authorImage?.trim() ? (
                <img
                  src={article.authorImage}
                  alt={article.author || "Author"}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-[#5B3391]/20"
                />
              ) : article.author?.trim() ? (
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EDE7F7] font-display text-base font-semibold text-[#5B3391] ring-2 ring-[#5B3391]/15">
                  {article.author.trim().slice(0, 2).toUpperCase()}
                </span>
              ) : null}
              <div>
                {(article.author?.trim() || article.authorRole?.trim()) && (
                  <div className="text-sm font-semibold text-[#151126]">
                    {[article.author?.trim(), article.authorRole?.trim()]
                      .filter(Boolean)
                      .join(" · ")}
                  </div>
                )}
                <div className="font-mono text-xs text-[#151126]/55">
                  {[article.readTime?.trim(), "Campus Development Gazette"]
                    .filter(Boolean)
                    .join(" · ")}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Gallery + Body */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Gallery (shown when at least one photo exists) */}
          {currentPhoto && (
            <div className="mb-14 overflow-hidden rounded-3xl border border-[#151126]/10 bg-white shadow-xl">
              <div className="relative aspect-[16/9] w-full bg-[#151126]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentPhoto.image + activePhoto}
                    src={currentPhoto.image}
                    alt={currentPhoto.caption || article.title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
              {(currentPhoto.caption || gallery.length > 1) && (
                <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-7">
                  <p className="text-sm text-[#151126]/70">
                    {currentPhoto.caption}
                  </p>
                  {gallery.length > 1 && (
                    <div className="flex flex-wrap gap-2">
                      {gallery.map((g, idx) => (
                        <button
                          key={`${idx}-${g.label}`}
                          type="button"
                          onClick={() => setActivePhoto(idx)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                            idx === activePhoto
                              ? "bg-[#151126] text-[#FAF9FC]"
                              : "bg-[#F2EFF8] text-[#151126]/70 hover:bg-[#EDE7F7] hover:text-[#5B3391]"
                          }`}
                        >
                          {g.label || `Photo ${idx + 1}`}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Article Grid */}
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Prose */}
            <div className="space-y-6 text-base leading-[1.85] text-[#151126]/82 sm:text-lg lg:col-span-8">
              {bodyParagraphs.slice(0, 2).map((p, idx) => (
                <FormattedText
                  key={`p1-${idx}`}
                  text={p}
                  className="text-base leading-[1.85] text-[#151126]/82 sm:text-lg"
                />
              ))}

              {/* Editorial Pull Quote */}
              {article.pullQuote?.trim() && (
                <blockquote className="my-8 rounded-3xl border-l-4 border-[#5B3391] bg-[#F2EFF8] p-7 sm:p-9">
                  <Quote className="h-6 w-6 text-[#5B3391]" />
                  <p className="mt-3 font-display text-2xl leading-snug italic text-[#151126]">
                    &ldquo;{renderInlineFormatting(article.pullQuote)}&rdquo;
                  </p>
                </blockquote>
              )}

              {bodyParagraphs.slice(2).map((p, idx) => (
                <FormattedText
                  key={`p2-${idx}`}
                  text={p}
                  className="text-base leading-[1.85] text-[#151126]/82 sm:text-lg"
                />
              ))}

              {Array.isArray(article.blocks) && article.blocks.length > 0 && (
                <div className="pt-2">
                  <ContentBlocksRenderer blocks={article.blocks} />
                </div>
              )}

              {bodyParagraphs.length === 0 &&
                !article.pullQuote?.trim() &&
                (!Array.isArray(article.blocks) || article.blocks.length === 0) &&
                !summary && (
                  <p className="text-sm italic text-[#151126]/50">
                    Full story details will be published shortly.
                  </p>
                )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-[#151126]/10 bg-[#151126] p-7 text-[#FAF9FC] shadow-xl">
                <h2 className="font-display text-xl font-medium text-[#6BC3F5]">
                  {highlights.length > 0
                    ? "Dispatch Highlights"
                    : "Nursing Admissions"}
                </h2>

                {highlights.length > 0 ? (
                  <ul className="mt-5 space-y-3.5">
                    {highlights.map((item, idx) => (
                      <li
                        key={`${idx}-${item}`}
                        className="flex items-start gap-2.5 text-sm text-[#FAF9FC]/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6BC3F5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-[#FAF9FC]/75">
                    Explore accredited degree, diploma, and allied health tracks
                    at British College of Nursing.
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => openApplyModal()}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#B4233B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F1D32]"
                >
                  Ask Admissions on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-[#151126]/10 bg-white p-7">
                  <h2 className="font-display text-xl font-semibold text-[#151126]">
                    More College Dispatches
                  </h2>
                  <div className="mt-5 space-y-4">
                    {related.map((item) => {
                      const isExternal = Boolean(resolveNewsExternalUrl(item));
                      return (
                        <NewsItemLink
                          key={item.id || item.slug}
                          article={item}
                          className="group block border-b border-[#151126]/8 pb-4 last:border-none last:pb-0"
                        >
                          {(item.category?.trim() || item.date?.trim()) && (
                            <div className="font-mono text-[10px] font-semibold tracking-wider text-[#5B3391] uppercase">
                              {[item.category?.trim(), item.date?.trim()]
                                .filter(Boolean)
                                .join(" · ")}
                            </div>
                          )}
                          <div className="mt-1 inline-flex items-center gap-1.5 font-display text-base font-medium text-[#151126] transition group-hover:text-[#5B3391]">
                            <span>{item.title}</span>
                            {isExternal && (
                              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
                            )}
                          </div>
                        </NewsItemLink>
                      );
                    })}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
