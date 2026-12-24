"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/college";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

export default function NewsListingClient() {
  const articles = useCmsItems("news", NEWS_ARTICLES);
  const settings = useCmsSettings("news", {
    heading: "The BCN Chronicle",
    description:
      "Latest and archived dispatches covering campus infrastructure, hospital partnerships, merit scholarships, and clinical nursing milestones.",
  });
  const filterOptions = [
    "All News",
    ...Array.from(new Set(articles.map((article) => article.category))),
  ];
  const [selectedCategory, setSelectedCategory] = useState("All News");
  const [query, setQuery] = useState("");

  const filtered = articles.filter((article) => {
    const matchesCat =
      selectedCategory === "All News" || article.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="bg-[#FAF9FC]">
      {/* Gazette Header */}
      <section className="relative overflow-hidden border-b border-[#151126]/10 bg-[#151126] py-20 text-[#FAF9FC] sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-35" />
        <div className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-[#1D82C6]/15 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#news"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#FAF9FC]/85 transition hover:bg-white/15"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
            <span className="font-mono text-xs tracking-[0.18em] text-[#6BC3F5] uppercase">
              Vol. XIV · Complete Gazette Archive · Updated Dec 17, 2026
            </span>
          </div>

          <div className="mt-8 max-w-3xl">
            <h1 className="font-display text-4xl font-medium tracking-tight sm:text-6xl">
              {settings.heading}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#FAF9FC]/75 sm:text-lg">
              {settings.description}
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Dispatches */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#151126]/10 pb-6 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedCategory(opt)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCategory === opt
                      ? "bg-[#151126] text-[#FAF9FC] shadow-md"
                      : "border border-[#151126]/12 bg-white text-[#151126]/70 hover:border-[#5B3391]/40 hover:text-[#5B3391]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-[#151126]/40" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dispatches..."
                className="w-full rounded-full border border-[#151126]/15 bg-white py-2 pl-10 pr-4 text-xs text-[#151126] outline-none transition focus:border-[#5B3391]"
              />
            </div>
          </div>

          {!lead ? (
            <div className="py-20 text-center">
              <p className="font-display text-2xl text-[#151126]">
                No matching dispatches found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All News");
                  setQuery("");
                }}
                className="mt-4 rounded-full bg-[#151126] px-5 py-2 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              {/* Lead Dispatch */}
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                className="group mt-10 overflow-hidden rounded-[2rem] border border-[#151126]/10 bg-white shadow-xl"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  <Link
                    href={`/news/${lead.slug}`}
                    className="relative aspect-[16/10] overflow-hidden bg-[#151126] lg:col-span-6 lg:aspect-auto"
                  >
                    <img
                      src={lead.image}
                      alt={lead.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-5 left-5 rounded-full bg-[#151126]/80 px-3.5 py-1 font-mono text-[11px] font-semibold text-[#6BC3F5] backdrop-blur">
                      {lead.category} · Featured
                    </span>
                  </Link>

                  <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6">
                    <div>
                      <div className="font-mono text-xs text-[#151126]/55">
                        {lead.date} · {lead.readTime}
                      </div>
                      <h2 className="mt-3 font-display text-3xl leading-snug font-medium text-[#151126] transition group-hover:text-[#5B3391] sm:text-4xl">
                        <Link href={`/news/${lead.slug}`}>{lead.title}</Link>
                      </h2>
                      <p className="mt-4 text-sm leading-relaxed text-[#151126]/70 sm:text-base">
                        {lead.excerpt}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-[#151126]/8 pt-5">
                      <span className="text-xs font-medium text-[#151126]/60">
                        By {lead.author} · {lead.photoCount} Photos Inside
                      </span>
                      <Link
                        href={`/news/${lead.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3391] transition hover:gap-2.5"
                      >
                        Read Full Story
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>

              {/* Remaining Dispatches Grid */}
              {rest.length > 0 && (
                <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((article, idx) => (
                    <motion.article
                      key={article.id}
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="group flex flex-col overflow-hidden rounded-3xl border border-[#151126]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <Link
                        href={`/news/${article.slug}`}
                        className="relative aspect-[16/10] w-full overflow-hidden bg-[#151126]"
                      >
                        <img
                          src={article.image}
                          alt={article.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#5B3391] uppercase">
                          {article.category}
                        </span>
                      </Link>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="font-mono text-xs text-[#151126]/50">
                            {article.date}
                          </div>
                          <h3 className="mt-2 font-display text-2xl leading-snug font-medium text-[#151126] transition group-hover:text-[#5B3391]">
                            <Link href={`/news/${article.slug}`}>
                              {article.title}
                            </Link>
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#151126]/68">
                            {article.excerpt}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-[#151126]/8 pt-4">
                          <span className="font-mono text-xs text-[#151126]/50">
                            {article.photoCount} Photos
                          </span>
                          <Link
                            href={`/news/${article.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B3391] transition hover:gap-2"
                          >
                            Read Full Story
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
