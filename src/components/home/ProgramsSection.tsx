"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Clock, Sparkles } from "lucide-react";
import Link from "next/link";
import { PROGRAMS } from "@/data/college";
import { PROGRAM_ELIGIBILITY_SLUG_BY_ID } from "@/data/eligibility";
import { useApplyModal } from "@/components/ApplyModalProvider";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

const DEFAULT_CATEGORIES = [
  "All Programs",
  "Degree",
  "Diploma",
  "Certificate & Fellowship",
];

export default function ProgramsSection() {
  const { openApplyModal } = useApplyModal();
  const programs = useCmsItems("programs", PROGRAMS);
  const settings = useCmsSettings("programs", {
    eyebrow: "Academic Programs · 5 Accredited Tracks",
    heading: "Offered Nursing",
    highlightedHeading: "Courses",
    description:
      "Transparent course fees, accredited clinical hours, and clear pathways from foundational bedside care to advanced nursing leadership.",
    categories: DEFAULT_CATEGORIES,
    applyButtonPrefix: "Inquire about",
    eligibilityLinkLabel: "View PNMC eligibility criteria",
  });
  const categories = settings.categories;
  const [selectedCategory, setSelectedCategory] = useState(
    categories[0] ?? "All Programs"
  );

  const filtered =
    selectedCategory === categories[0]
      ? programs
      : programs.filter((p) => p.category === selectedCategory);

  return (
    <section id="courses" className="relative bg-[#FAF9FC] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#5B3391] uppercase">
              {settings.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#151126] sm:text-5xl">
              {settings.heading} <span className="italic text-[#5B3391]">{settings.highlightedHeading}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#151126]/68">
              {settings.description}
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? "bg-[#151126] text-[#FAF9FC] shadow-md"
                    : "border border-[#151126]/12 bg-white text-[#151126]/70 hover:border-[#5B3391]/40 hover:text-[#5B3391]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((program, idx) => {
            const isFlagship = program.flagship;
            const eligibilitySlug = PROGRAM_ELIGIBILITY_SLUG_BY_ID[program.id];
            return (
              <motion.article
                key={program.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-[#151126]/10 bg-white p-7 text-[#151126] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D5C5E6] hover:bg-[#F2EFF8] hover:shadow-xl hover:shadow-[#151126]/[0.06]"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EFF8] px-3 py-1 font-mono text-[11px] font-medium text-[#151126]/75"
                    >
                      <Clock className="h-3 w-3" />
                      {program.duration}
                    </span>
                    {isFlagship ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#EEE8F5] px-3 py-1 text-[11px] font-semibold text-[#5B3391]">
                        <Sparkles className="h-3 w-3" />
                        Flagship
                      </span>
                    ) : (
                      <span className="font-mono text-xs font-semibold tracking-wider text-[#5B3391]">
                        {program.code}
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-5 font-display text-2xl leading-snug font-medium">
                    {program.code} — {program.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#151126]/65">
                    {program.subtitle}
                  </p>

                  {/* Tuition Block */}
                  <div
                    className="mt-6 flex items-baseline justify-between border-y border-[#151126]/8 py-4"
                  >
                    <div>
                      <span className="font-display text-3xl font-semibold tracking-tight">
                        {program.tuition}
                      </span>
                      <span className="ml-1.5 text-xs text-[#151126]/55">
                        {program.tuitionUnit}
                      </span>
                    </div>
                    <span
                      className="font-mono text-[11px] font-medium text-[#13854E]"
                    >
                      {program.clinicalHours}
                    </span>
                  </div>

                  {/* Highlights */}
                  <ul className="mt-6 space-y-3">
                    {program.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#151126]/80"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#5B3391]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer CTA */}
                <div className="mt-8 space-y-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openApplyModal(`${program.code} — ${program.name}`)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B4233B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F1D32]"
                  >
                    {settings.applyButtonPrefix} {program.code}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  {eligibilitySlug && (
                    <Link
                      href={`/admissions/eligibility/${eligibilitySlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3391] transition hover:text-[#B4233B]"
                    >
                      {settings.eligibilityLinkLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
