"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CLINICAL_JOURNEY } from "@/data/college";
import { useApplyModal } from "@/components/ApplyModalProvider";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

export default function ClinicalJourneySection() {
  const [activeStep, setActiveStep] = useState(0);
  const { openApplyModal } = useApplyModal();
  const stages = useCmsItems("clinical_pathway", CLINICAL_JOURNEY);
  const settings = useCmsSettings("clinical_pathway", {
    eyebrow: "The BCN Clinical Pathway",
    heading: "From First Lecture to",
    highlightedHeading: "Bedside Leadership",
    description:
      "Every student follows a structured four-stage clinical progression that bridges foundational sciences, high-fidelity simulation, and live hospital rotations.",
    actionLabel: "Ask About Clinical Training",
  });
  const current = stages.length > 0 ? stages[activeStep % stages.length] : null;

  return (
    <section className="relative border-y border-[#151126]/8 bg-[#F2EFF8]/60 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#5B3391] uppercase">
            {settings.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#151126] sm:text-5xl">
            {settings.heading}{" "}
            <span className="italic text-[#5B3391]">{settings.highlightedHeading}</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#151126]/68">
            {settings.description}
          </p>
        </div>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-12">
          {/* Interactive Stepper List */}
          <div className="space-y-3 lg:col-span-6">
            {stages.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[#151126]/15 bg-white p-6 text-sm text-[#151126]/60">
                No clinical pathway stages are currently published.
              </div>
            )}
            {stages.map((stage, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full rounded-2xl border p-6 text-left transition-all duration-300 ${
                    isActive
                      ? "border-[#5B3391]/35 bg-white shadow-xl shadow-[#151126]/[0.05]"
                      : "border-[#151126]/8 bg-white/50 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-semibold transition ${
                          isActive
                            ? "bg-[#5B3391] text-white"
                            : "bg-[#EDE7F7] text-[#5B3391]"
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div>
                        <div className="font-mono text-[11px] font-medium tracking-wider text-[#151126]/50 uppercase">
                          {stage.phase}
                        </div>
                        <h3 className="font-display text-xl font-medium text-[#151126]">
                          {stage.title}
                        </h3>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#E4F5EC] px-3 py-1 font-mono text-[11px] font-semibold text-[#13854E]">
                      {stage.hours}
                    </span>
                  </div>

                  <p className="mt-3 pl-12 text-sm leading-relaxed text-[#151126]/68">
                    {stage.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Live Stage Visual Card */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            {current ? <div className="overflow-hidden rounded-3xl border border-[#151126]/10 bg-[#151126] shadow-2xl">
              <div className="relative aspect-[4/3] w-full">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.step}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151126] via-[#151126]/20 to-transparent" />
                <div className="absolute top-5 left-5 rounded-full border border-white/20 bg-[#151126]/65 px-3.5 py-1 font-mono text-xs text-[#6BC3F5] backdrop-blur-md">
                  Stage {current.step} · {current.phase}
                </div>
              </div>

              <div className="p-7 text-[#FAF9FC]">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h4 className="font-display text-2xl font-medium">
                      {current.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#FAF9FC]/70">
                      Milestone Target: {current.hours}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openApplyModal("Clinical training")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#B4233B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#8F1D32]"
                  >
                    {settings.actionLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div> : <div className="grid aspect-[4/3] place-items-center rounded-3xl border border-dashed border-[#151126]/15 bg-white p-8 text-center text-sm text-[#151126]/55">Clinical pathway details will appear here when a stage is published.</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
