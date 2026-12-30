"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Newspaper } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/college";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";
import { stripFormatting } from "@/components/content/FormattedText";
import {
  getNewsPhotoCount,
  getNewsSummary,
  NewsItemLink,
  resolveNewsExternalUrl,
} from "@/lib/news-utils";

export default function NewsShowcaseSection() {
  const articles = useCmsItems("news", NEWS_ARTICLES);
  const settings = useCmsSettings("news", {
    homeVolume: "Vol. XIV · Issue 08",
    homePublisher: "Campus Development Gazette",
    homeDate: "December 15, 2026",
    homeHeading: "The BCN",
    homeHighlightedHeading: "Chronicle",
    homeDescription:
      "Official dispatches on campus infrastructure, clinical partnerships, and nursing scholarships.",
    homeButtonLabel: "View All Dispatches",
    leadStoryLabel: "Lead Story",
    leadReadAction: "Read Full Story",
    secondaryReadAction: "Read Dispatch",
  });
  const lead = articles[0];
  const secondary = articles.slice(1, 3);

  if (!lead) return null;

  const leadExternal = Boolean(resolveNewsExternalUrl(lead));
  const leadSummary = stripFormatting(getNewsSummary(lead));
  const leadPhotos = getNewsPhotoCount(lead);
  const leadAuthorLine = [
    lead.author?.trim() ? `By ${lead.author.trim()}` : "",
    lead.authorRole?.trim() ?? "",
  ]
    .filter(Boolean)
    .join(" · ");
  const leadFooterMeta = [
    lead.readTime?.trim() ?? "",
    leadPhotos > 0
      ? `${leadPhotos} ${leadPhotos === 1 ? "Photo" : "Photos"}`
      : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <section
      id="news"
      className="relative border-y border-[#151126]/10 bg-[#F2EFF8]/75 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Gazette Masthead */}
        <div className="border-y border-[#151126]/15 py-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-medium tracking-[0.18em] text-[#151126]/55 uppercase">
            <span>{settings.homeVolume}</span>
            <span className="text-[#5B3391]">{settings.homePublisher}</span>
            <span>{settings.homeDate}</span>
          </div>
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-4xl font-medium tracking-tight text-[#151126] sm:text-6xl">
                {settings.homeHeading}{" "}
                <span className="italic text-[#5B3391]">
                  {settings.homeHighlightedHeading}
                </span>
              </h2>
              {settings.homeDescription?.trim() && (
                <p className="mt-2 text-sm text-[#151126]/68 sm:text-base">
                  {settings.homeDescription}
                </p>
              )}
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#151126]/15 bg-white px-5 py-2.5 text-xs font-semibold text-[#151126] transition hover:border-[#5B3391] hover:text-[#5B3391] sm:self-auto"
            >
              <Newspaper className="h-3.5 w-3.5 text-[#5B3391]" />
              {settings.homeButtonLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Lead Story */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className={`group flex flex-col overflow-hidden rounded-3xl border border-[#151126]/10 bg-white shadow-sm transition-all duration-300 hover:shadow-xl ${
              secondary.length > 0 ? "lg:col-span-7" : "lg:col-span-12"
            }`}
          >
            <NewsItemLink
              article={lead}
              className="relative aspect-[16/10] max-h-[420px] w-full overflow-hidden bg-gradient-to-br from-[#151126] via-[#261942] to-[#5B3391]"
            >
              {lead.image?.trim() ? (
                <img
                  src={lead.image}
                  alt={lead.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-3 p-8 text-center text-[#FAF9FC]/75">
                  <Newspaper className="h-10 w-10 text-[#6BC3F5]" />
                  <span className="font-mono text-xs tracking-widest uppercase">
                    BCN Chronicle Dispatch
                  </span>
                </div>
              )}
              <span className="absolute top-5 left-5 rounded-full bg-[#151126]/80 px-3.5 py-1 font-mono text-[11px] font-semibold text-[#6BC3F5] backdrop-blur">
                {[settings.leadStoryLabel, lead.category?.trim()]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            </NewsItemLink>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                {(leadAuthorLine || lead.date?.trim()) && (
                  <div className="font-mono text-xs text-[#151126]/55">
                    {leadAuthorLine || lead.date}
                  </div>
                )}
                <h3 className="mt-3 font-display text-2xl leading-snug font-medium text-[#151126] transition group-hover:text-[#5B3391] sm:text-3xl">
                  <NewsItemLink article={lead}>{lead.title}</NewsItemLink>
                </h3>
                {leadSummary && (
                  <p className="mt-3 text-sm leading-relaxed text-[#151126]/70 sm:text-base">
                    {leadSummary}
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#151126]/8 pt-5">
                <span className="font-mono text-xs text-[#151126]/50">
                  {leadFooterMeta || "British College of Nursing"}
                </span>
                <NewsItemLink
                  article={lead}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3391] transition hover:gap-2.5"
                >
                  {leadExternal ? "Open Link" : settings.leadReadAction}
                  {leadExternal ? (
                    <ExternalLink className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </NewsItemLink>
              </div>
            </div>
          </motion.article>

          {/* Secondary Dispatches */}
          {secondary.length > 0 && (
            <div className="flex flex-col gap-6 lg:col-span-5">
              {secondary.map((article, idx) => {
                const isExternal = Boolean(resolveNewsExternalUrl(article));
                const summary = stripFormatting(getNewsSummary(article));

                return (
                  <motion.article
                    key={article.id || article.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="group flex flex-1 flex-col justify-between rounded-3xl border border-[#151126]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#5B3391]/30 hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        {article.category?.trim() ? (
                          <span className="rounded-full bg-[#EDE7F7] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#5B3391] uppercase">
                            {article.category}
                          </span>
                        ) : (
                          <span />
                        )}
                        {article.date?.trim() && (
                          <span className="font-mono text-xs text-[#151126]/50">
                            {article.date}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-2xl leading-snug font-medium text-[#151126] transition group-hover:text-[#5B3391]">
                        <NewsItemLink article={article}>
                          {article.title}
                        </NewsItemLink>
                      </h3>

                      {summary && (
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#151126]/68">
                          {summary}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#151126]/8 pt-4">
                      <span className="text-xs font-medium text-[#151126]/55">
                        {article.author?.trim() || "Dispatch"}
                      </span>
                      <NewsItemLink
                        article={article}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B3391] transition hover:gap-2"
                      >
                        {isExternal ? "Open Link" : settings.secondaryReadAction}
                        {isExternal ? (
                          <ExternalLink className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5" />
                        )}
                      </NewsItemLink>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
