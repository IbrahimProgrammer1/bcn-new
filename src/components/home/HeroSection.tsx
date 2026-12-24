"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Award,
  Users,
  Building2,
  Sparkles,
} from "lucide-react";
import { HERO_SLIDES, HERO_STATS, SITE_INFO } from "@/data/college";
import { useApplyModal } from "@/components/ApplyModalProvider";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

const statIcons = [Award, Users, Building2];

export default function HeroSection() {
  const { openApplyModal } = useApplyModal();
  const slides = useCmsItems("hero", HERO_SLIDES);
  const stats = useCmsItems("hero_statistics", HERO_STATS);
  const siteInfo = useCmsSettings("site", SITE_INFO);
  const content = useCmsSettings("hero", {
    heading: "Compassion Guided by",
    highlightedHeading: "Clinical Science.",
    description:
      "British College of Nursing prepares the next generation of registered nurses, midwives, and clinical educators through high-fidelity simulation and unhurried bedside mentorship.",
    applyLabel: "Apply for 2027 Intake",
    applyProgram: "GBSN",
    exploreLabel: "Explore 5 Programs",
    exploreHref: "#courses",
    proofPoints: ["PNMC Approved", "DUHS Affiliated", "1,600+ Clinical Hours"],
  });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides.length > 0 ? slides[activeIndex % slides.length] : null;

  const handlePrev = () => {
    if (slides.length > 0) {
      setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
    }
  };
  const handleNext = () => {
    if (slides.length > 0) {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF9FC] pt-10 pb-20 sm:pt-14 sm:pb-28">
      {/* Subtle Architectural Backdrop echoing BCN Crest colors */}
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid-light opacity-60" />
      <div className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[#5B3391]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-[#1D82C6]/10 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/3 h-[300px] w-[300px] rounded-full bg-[#13854E]/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#5B3391]/20 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#5B3391] shadow-sm backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#13854E] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#13854E]" />
              </span>
              {siteInfo.intake}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-6 font-display text-4xl leading-[1.06] font-medium tracking-tight text-[#151126] sm:text-6xl lg:text-[4.15rem]"
            >
            {content.heading}{" "}
              <span className="italic text-[#5B3391]">{content.highlightedHeading}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#151126]/72 sm:text-lg"
            >
              {content.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => openApplyModal(content.applyProgram)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#B4233B] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#B4233B]/20 transition-all hover:bg-[#8F1D32] hover:shadow-[#B4233B]/30"
              >
                {content.applyLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <Link
                href={content.exploreHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#151126]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#151126] transition hover:border-[#5B3391]/40 hover:text-[#5B3391]"
              >
                {content.exploreLabel}
              </Link>
            </motion.div>

            {/* Quick Editorial Accreditation Note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#151126]/10 pt-6 text-xs font-medium text-[#151126]/60"
            >
              {content.proofPoints.map((point, index) => (
                <React.Fragment key={point}>
                  {index > 0 && <span>•</span>}
                  <span className="inline-flex items-center gap-1.5 text-[#151126]/80">
                    {index === 0 && <Sparkles className="h-3.5 w-3.5 text-[#1D82C6]" />}
                    {point}
                  </span>
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* Right Interactive Campus Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative lg:col-span-6"
          >
            {current ? <div className="relative overflow-hidden rounded-[2rem] border border-[#151126]/10 bg-[#151126] shadow-2xl shadow-[#151126]/15">
              <div className="relative aspect-[4/3] w-full sm:aspect-[16/12]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id || `slide-img-${activeIndex}`}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>

                {/* Gradient Scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151126]/90 via-[#151126]/25 to-transparent" />

                {/* Bottom Caption & Controls */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id || `slide-copy-${activeIndex}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35 }}
                    >
                      <h2 className="font-display text-2xl font-medium text-white sm:text-3xl">
                        {current.title}
                      </h2>
                      <p className="mt-1.5 max-w-md text-sm text-white/80">
                        {current.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-5 flex items-center justify-between">
                    {/* Slide indicators */}
                    <div className="flex items-center gap-2">
                      {slides.map((slide, idx) => (
                        <button
                          key={slide.id || `slide-${idx}`}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Show slide ${idx + 1}: ${slide.title || slide.tag || "Hero slide"}`}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            idx === activeIndex
                              ? "w-8 bg-[#6BC3F5]"
                              : "w-2.5 bg-white/35 hover:bg-white/60"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Arrow buttons */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous campus slide"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white hover:text-[#151126]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next campus slide"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white hover:text-[#151126]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div> : <div className="grid aspect-[4/3] place-items-center rounded-[2rem] border border-dashed border-[#151126]/15 bg-white p-8 text-center text-sm text-[#151126]/55 sm:aspect-[16/12]">No hero slides are currently published.</div>}
          </motion.div>
        </div>

        {/* Clinical Excellence Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-14 grid gap-4 rounded-3xl border border-[#151126]/10 bg-white/90 p-6 shadow-xl shadow-[#151126]/[0.04] backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-[#151126]/10 sm:p-8"
        >
          {stats.map((stat, idx) => {
            const Icon = statIcons[idx % statIcons.length];
            return (
              <div
                key={stat.label}
                className={`flex items-start gap-4 ${idx > 0 ? "sm:pl-8" : ""}`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EDE7F7] text-[#5B3391]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold tracking-tight text-[#151126] sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#151126]">
                    {stat.label}
                  </div>
                  <div className="text-xs text-[#151126]/55">{stat.detail}</div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
