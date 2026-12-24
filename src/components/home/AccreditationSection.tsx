"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Award } from "lucide-react";
import { ACCREDITATIONS } from "@/data/college";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

export default function AccreditationSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const accreditations = useCmsItems("accreditations", ACCREDITATIONS);
  const settings = useCmsSettings("accreditations", {
    eyebrow: "Official Accreditations & Affiliations",
    heading: "Recognized, Affiliated, and",
    highlightedHeading: "Approved By",
    description:
      "Every degree, diploma, and clinical certification at British College of Nursing is officially approved and recognized by leading nursing, medical, and technical regulatory bodies.",
    filters: ["All", "Regulator", "University", "Clinical Partner"],
    trustMessage: "100% Nationally Recognized Credentials",
    licensingMessage: "Eligible for Hospital & International Licensing",
  });

  const visible =
    activeFilter === "All"
      ? accreditations
      : accreditations.filter((a) => a.type === activeFilter);

  return (
    <section
      id="accreditation"
      className="relative border-y border-[#151126]/8 bg-[#F2EFF8]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-[#5B3391] uppercase">
              <ShieldCheck className="h-4 w-4 text-[#13854E]" />
              {settings.eyebrow}
            </div>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#151126] sm:text-5xl">
              {settings.heading}{" "}
              <span className="italic text-[#5B3391]">{settings.highlightedHeading}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#151126]/68">
              {settings.description}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {settings.filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? "bg-[#151126] text-[#FAF9FC] shadow-sm"
                    : "border border-[#151126]/12 bg-white text-[#151126]/70 hover:border-[#5B3391]/40 hover:text-[#5B3391]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="group flex flex-col justify-between rounded-2xl border border-[#151126]/8 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#5B3391]/30 hover:shadow-xl hover:shadow-[#151126]/[0.05]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-[#151126]/8 bg-[#FAF9FC] p-1.5 transition-transform duration-300 group-hover:scale-105">
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="rounded-full bg-[#EDE7F7]/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide text-[#5B3391] uppercase">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg leading-snug font-semibold text-[#151126]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#151126]/60">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Footer Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-[#151126]/8 bg-white/80 px-6 py-4 text-xs font-semibold text-[#151126]/75">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#13854E]" />
            {settings.trustMessage}
          </span>
          <span className="hidden text-[#151126]/25 sm:inline">•</span>
          <span className="inline-flex items-center gap-2">
            <Award className="h-4 w-4 text-[#1D82C6]" />
            {settings.licensingMessage}
          </span>
        </div>
      </div>
    </section>
  );
}
