"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Newspaper } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/college";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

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
                {settings.homeHeading} <span className="italic text-[#5B3391]">{settings.homeHighlightedHeading}</span>
              </h2>
              <p className="mt-2 text-sm text-[#151126]/68 sm:text-base">
                {settings.homeDescription}
              </p>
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
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#151126]/10 bg-white shadow-sm transition-all duration-300 hover:shadow-xl lg:col-span-7"
          >
            <Link
              href={`/news/${lead.slug}`}
              className="relative aspect-[16/10] w-full overflow-hidden bg-[#151126]"
            >
              <img
                src={lead.image}
                alt={lead.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-5 left-5 rounded-full bg-[#151126]/80 px-3.5 py-1 font-mono text-[11px] font-semibold text-[#6BC3F5] backdrop-blur">
                {settings.leadStoryLabel} · {lead.category}
              </span>
            </Link>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="font-mono text-xs text-[#151126]/55">
                  By {lead.author} · {lead.authorRole}
                </div>
                <h3 className="mt-3 font-display text-2xl leading-snug font-medium text-[#151126] transition group-hover:text-[#5B3391] sm:text-3xl">
                  <Link href={`/news/${lead.slug}`}>{lead.title}</Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#151126]/70 sm:text-base">
                  {lead.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#151126]/8 pt-5">
                <span className="font-mono text-xs text-[#151126]/50">
                  {lead.readTime} · {lead.photoCount} Photos Inside
                </span>
                <Link
                  href={`/news/${lead.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3391] transition hover:gap-2.5"
                >
                  {settings.leadReadAction}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.article>

          {/* Secondary Dispatches */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {secondary.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-1 flex-col justify-between rounded-3xl border border-[#151126]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#5B3391]/30 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EDE7F7] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#5B3391] uppercase">
                      {article.category}
                    </span>
                    <span className="font-mono text-xs text-[#151126]/50">
                      {article.date}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl leading-snug font-medium text-[#151126] transition group-hover:text-[#5B3391]">
                    <Link href={`/news/${article.slug}`}>{article.title}</Link>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#151126]/68">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#151126]/8 pt-4">
                  <span className="text-xs font-medium text-[#151126]/55">
                    {article.author}
                  </span>
                  <Link
                    href={`/news/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B3391] transition hover:gap-2"
                  >
                    {settings.secondaryReadAction}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
