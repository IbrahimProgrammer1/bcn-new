import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getSiteContent } from "@/lib/site-content-api";
import {
  ELIGIBILITY_PROGRAMS,
  PNMC_ADMISSION_CRITERIA_URL,
  PNMC_CRITERIA_CHECKED,
  REMAINING_OFFERINGS_WITHOUT_PNMC_CRITERIA,
  type EligibilityProgram,
} from "@/data/eligibility";

export const metadata: Metadata = {
  title: "Admission Eligibility | British College of Nursing",
  description:
    "Review PNMC-published admission requirements for British College of Nursing programs and see which courses are not listed on the PNMC criteria page.",
};

export default function EligibilityOverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[50vh] place-items-center bg-[#FAF9FC] px-4 text-sm text-[#151126]/60">
          Loading admission criteria…
        </div>
      }
    >
      <EligibilityOverviewContent />
    </Suspense>
  );
}

async function EligibilityOverviewContent() {
  const siteContent = await getSiteContent();
  const eligibilityRecords = siteContent.eligibility ?? [];
  const hasCmsSection = Object.prototype.hasOwnProperty.call(siteContent, "eligibility");
  const programs: EligibilityProgram[] = hasCmsSection
    ? eligibilityRecords
        .filter((record) => !["settings", "main", "__managed"].includes(record.slug))
        .map((record) => ({
          ...record.content,
          slug: record.slug,
        }) as unknown as EligibilityProgram)
    : ELIGIBILITY_PROGRAMS;
  const defaultSettings = {
    eyebrow: "Admissions · Official Criteria",
    heading: "Find your",
    highlightedHeading: "entry path",
    description:
      "These summaries are based on the programs and requirements published by the Pakistan Nursing and Midwifery Council (PNMC). Choose a program to review its criteria, or check the list below for college courses not covered on PNMC’s admission-criteria page.",
    sourceChecked: PNMC_CRITERIA_CHECKED,
    sourceLabel: "Visit PNMC source",
    sourceUrl: PNMC_ADMISSION_CRITERIA_URL,
    remainingEyebrow: "Follow-up list",
    remainingHeading: "Courses without PNMC-published criteria here",
    remainingDescription:
      "These requested navbar courses are not listed on the PNMC admission-criteria page checked above, so they do not have eligibility pages yet. Share verified admission requirements for them and separate course pages can be created without assuming any criteria.",
    remainingOfferings: REMAINING_OFFERINGS_WITHOUT_PNMC_CRITERIA,
  };
  const settings = {
    ...defaultSettings,
    ...(eligibilityRecords.find((record) => record.slug === "settings")?.content ?? {}),
  } as typeof defaultSettings;
  const remainingCount = settings.remainingOfferings.reduce(
    (total, group) => total + group.courses.length,
    0
  );

  return (
    <SiteShell>
      <section className="bg-[#FAF9FC] px-4 py-16 text-[#151126] sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#5B3391] uppercase">
              {settings.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-6xl">
              {settings.heading} <span className="italic text-[#5B3391]">{settings.highlightedHeading}</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#151126]/70 sm:text-lg">
              {settings.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#151126]/60">
              <span>Source checked {settings.sourceChecked}</span>
              <span aria-hidden="true">·</span>
              <a
                href={settings.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#5B3391] transition hover:text-[#B4233B]"
              >
                {settings.sourceLabel}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {programs.map((program) => (
              <article
                key={program.slug}
                className="flex flex-col rounded-3xl border border-[#151126]/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#D5C5E6] hover:shadow-lg hover:shadow-[#151126]/[0.06] sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#F2EFF8] px-3 py-1 font-mono text-xs font-semibold text-[#5B3391]">
                    {program.code}
                  </span>
                  <span className="text-right text-xs font-medium text-[#151126]/55">
                    {program.officialDuration}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold leading-snug">
                  {program.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#151126]/65">
                  {program.summary}
                </p>
                <Link
                  href={`/admissions/eligibility/${program.slug}`}
                  className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-[#B4233B] transition hover:text-[#8F1D32]"
                >
                  View eligibility criteria
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <section
            aria-labelledby="remaining-courses-title"
            className="mt-20 rounded-[2rem] border border-[#151126]/10 bg-white p-6 sm:p-10"
          >
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#5B3391] uppercase">
                {settings.remainingEyebrow} · {remainingCount} courses
              </p>
              <h2
                id="remaining-courses-title"
                className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl"
              >
                {settings.remainingHeading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#151126]/65 sm:text-base">
                {settings.remainingDescription}
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {settings.remainingOfferings.map((group) => (
                <div key={group.heading} className="rounded-2xl bg-[#FAF9FC] p-5">
                  <h3 className="text-sm font-semibold leading-snug text-[#151126]">
                    {group.heading}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {group.courses.map((course) => (
                      <li
                        key={course}
                        className="border-l-2 border-[#D5C5E6] pl-3 text-sm leading-snug text-[#151126]/70"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <p className="mt-8 text-xs leading-relaxed text-[#151126]/55">
            Eligibility requirements can change. Confirm the latest rules and any
            college-specific requirements with PNMC and the British College of Nursing
            admissions office before applying.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}