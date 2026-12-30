"use client";

import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { useApplyModal } from "@/components/ApplyModalProvider";
import { SITE_INFO } from "@/data/college";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

const DEFAULT_ADMISSION_PROGRAMS = [
  {
    code: "GBSN",
    name: "Bachelor of Science in Nursing",
    openSeats: 40,
    totalSeats: 180,
  },
  {
    code: "CMW",
    name: "Community Midwifery",
    openSeats: 31,
    totalSeats: 110,
  },
  {
    code: "CNA",
    name: "Certified Nursing Assistant",
    openSeats: 29,
    totalSeats: 90,
  },
  {
    code: "POST RN",
    name: "Post-RN BSN Completion",
    openSeats: 25,
    totalSeats: 70,
  },
];

export default function AdmissionsOverviewSection() {
  const { openApplyModal } = useApplyModal();
  const programs = useCmsItems("admissions", DEFAULT_ADMISSION_PROGRAMS);
  const siteInfo = useCmsSettings("site", SITE_INFO);
  const settings = useCmsSettings("admissions", {
    eyebrow: "Spring 2027 Admissions",
    heading: "Seats Are Filling Fast",
    description:
      "Explore our five nursing and midwifery programs, compare available places, and ask about the path that suits you.",
    availablePlacesLabel: "places available",
    openPlacesLabel: "places still open",
    enrollmentLabel: "Enrollment open",
    applyButtonLabel: "Ask About This Program",
    deadlinePrefix: "Apply by",
    deadlineDescription: "for priority scheduling and scholarship review.",
  });
  const totalOpenSeats = programs.reduce(
    (total, program) => total + Number(program.openSeats || 0),
    0
  );

  return (
    <section
      id="admissions-counter"
      aria-label={settings.eyebrow}
      className="bg-[#F2EFF8] py-20 text-[#151126] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#EDE7F7] px-4 py-1.5 font-mono text-xs font-semibold tracking-wide text-[#5B3391]">
              {settings.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
              {settings.heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#151126]/70 sm:text-lg">
              {settings.description}
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#5B3391]/10 bg-white px-6 py-4 shadow-sm">
            <span className="font-display text-4xl font-semibold tabular-nums text-[#5B3391]">
              {totalOpenSeats}
            </span>
            <span className="max-w-24 text-sm font-medium leading-snug text-[#151126]/70">
              {settings.availablePlacesLabel}
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {programs.map((program) => {
            const filledPercent = program.totalSeats > 0
              ? Math.min(100, Math.max(0, Math.round(
                  ((program.totalSeats - program.openSeats) / program.totalSeats) * 100
                )))
              : 0;

            return (
              <article
                key={program.code}
                className="flex flex-col rounded-2xl border border-[#151126]/8 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#151126]/[0.06]"
              >
                <div className="min-h-16">
                  <p className="font-mono text-xs font-semibold tracking-wide text-[#5B3391]">
                    {program.code}
                  </p>
                  <h3 className="mt-2 font-display text-lg leading-snug font-semibold text-[#151126]">
                    {program.name}
                  </h3>
                </div>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-semibold tabular-nums text-[#5B3391]">
                    {program.openSeats}
                  </span>
                  <span className="text-sm text-[#151126]/65">{settings.openPlacesLabel}</span>
                </div>

                <div className="mt-4">
                  <div
                    role="progressbar"
                    aria-label={`${program.name} places filled`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={filledPercent}
                    aria-valuetext={`${filledPercent}% filled, ${program.openSeats} places available`}
                    className="h-2 overflow-hidden rounded-full bg-[#EDE7F7]"
                  >
                    <div
                      className="h-full rounded-full bg-[#5B3391]"
                      style={{ width: `${filledPercent}%` }}
                    />
                  </div>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#13854E]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {settings.enrollmentLabel}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openApplyModal(`${program.code} — ${program.name}`)}
                  className="group mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-[#B4233B] transition hover:text-[#8F1D32]"
                >
                  {settings.applyButtonLabel}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#151126]/10 pt-5 text-sm text-[#151126]/65">
          <Clock className="h-4 w-4 shrink-0 text-[#5B3391]" />
          <span>
            {settings.deadlinePrefix} <strong className="font-semibold text-[#151126]">{siteInfo.priorityDeadline}</strong> {settings.deadlineDescription}
          </span>
        </div>
      </div>
    </section>
  );
}