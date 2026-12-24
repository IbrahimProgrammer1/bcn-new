import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import { getSiteContent } from "@/lib/site-content-api";
import {
  ELIGIBILITY_PROGRAMS,
  PNMC_ADMISSION_CRITERIA_URL,
  type EligibilityProgram,
} from "@/data/eligibility";

type EligibilityPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ELIGIBILITY_PROGRAMS.map(({ slug }) => ({ slug }));
}

async function getEligibilityContent() {
  const siteContent = await getSiteContent();
  const records = siteContent.eligibility ?? [];
  const hasCmsSection = Object.prototype.hasOwnProperty.call(siteContent, "eligibility");
  const programs = hasCmsSection
    ? records
        .filter((record) => !["settings", "main", "__managed"].includes(record.slug))
        .map((record) => ({
          ...record.content,
          slug: record.slug,
        }) as unknown as EligibilityProgram)
    : ELIGIBILITY_PROGRAMS;

  return {
    programs,
    settings: records.find((record) => record.slug === "settings")?.content ?? {},
  };
}

export async function generateMetadata({ params }: EligibilityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = ELIGIBILITY_PROGRAMS.find((item) => item.slug === slug);

  if (!program) {
    return { title: "Program Eligibility | British College of Nursing" };
  }

  return {
    title: `${program.title} Eligibility | British College of Nursing`,
    description: `Review the PNMC-published admission requirements for ${program.title}.`,
  };
}

export default function ProgramEligibilityPage({ params }: EligibilityPageProps) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[50vh] place-items-center bg-[#FAF9FC] px-4 text-sm text-[#151126]/60">
          Loading program eligibility…
        </div>
      }
    >
      <ProgramEligibilityContent params={params} />
    </Suspense>
  );
}

async function ProgramEligibilityContent({ params }: EligibilityPageProps) {
  const { slug } = await params;
  const { programs, settings } = await getEligibilityContent();
  const program = programs.find((item) => item.slug === slug);

  if (!program) notFound();

  const sourceLinks = program.sourceLinks ?? [
    { label: "PNMC Admission Criteria", href: PNMC_ADMISSION_CRITERIA_URL },
  ];

  return (
    <SiteShell>
      <article className="bg-[#FAF9FC] px-4 py-14 text-[#151126] sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/admissions/eligibility"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B3391] transition hover:text-[#B4233B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All eligibility criteria
          </Link>

          <header className="mt-10 rounded-[2rem] bg-white p-7 shadow-sm sm:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#F2EFF8] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#5B3391]">
                {program.code}
              </span>
              <span className="text-sm font-medium text-[#151126]/55">
                PNMC-listed · {program.officialDuration}
              </span>
            </div>
            <h1 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
              {program.title} —{" "}
              <span className="italic text-[#5B3391]">eligibility</span>
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#151126]/70 sm:text-lg">
              {program.summary}
            </p>
          </header>

          <section aria-labelledby="requirements-heading" className="mt-8">
            <h2 id="requirements-heading" className="font-display text-2xl font-semibold">
              Admission requirements
            </h2>
            <div className="mt-5 space-y-4">
              {program.rules.map((rule) => (
                <section
                  key={rule.heading}
                  className="rounded-2xl border border-[#151126]/10 bg-white p-6 sm:p-7"
                >
                  <h3 className="text-base font-semibold text-[#151126]">{rule.heading}</h3>
                  <ul className="mt-4 space-y-3">
                    {rule.details.map((detail) => (
                      <li key={detail} className="flex gap-3 text-sm leading-relaxed text-[#151126]/75 sm:text-base">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4233B]"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>

          {program.notes?.length ? (
            <aside className="mt-6 rounded-2xl border border-[#B4233B]/15 bg-[#B4233B]/[0.045] p-6">
              <h2 className="text-sm font-semibold text-[#8F1D32]">Please note</h2>
              <ul className="mt-3 space-y-2">
                {program.notes.map((note) => (
                  <li key={note} className="text-sm leading-relaxed text-[#151126]/75">
                    {note}
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}

          <aside className="mt-6 rounded-2xl border border-[#5B3391]/15 bg-[#F2EFF8] p-6 sm:p-7">
            <h2 className="font-semibold text-[#151126]">PNMC pre-registration</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#151126]/75">
              {typeof settings.preRegistrationDescription === "string"
                  ? settings.preRegistrationDescription
                  : "PNMC states that online pre-registration through PNMC-MIS is mandatory for all inducted students in the professional educational programs listed on its admission-criteria page."}
            </p>
          </aside>

          <section className="mt-8 rounded-2xl border border-[#151126]/10 bg-white p-6 sm:p-7">
            <h2 className="font-semibold text-[#151126]">
              {typeof settings.officialSourcesHeading === "string" ? settings.officialSourcesHeading : "Official sources"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#151126]/65">
              {typeof settings.officialSourcesDescription === "string"
                ? settings.officialSourcesDescription
                : "This page summarizes PNMC-published criteria; it is not a substitute for the current regulator notice or any additional college admission steps."}
            </p>
            <ul className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {sourceLinks.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B3391] transition hover:text-[#B4233B]"
                  >
                    {source.label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#151126]/10 pt-6">
            <Link
              href="/admissions/eligibility"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B3391] transition hover:text-[#B4233B]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Eligibility overview
            </Link>
            <Link
              href="/#courses"
              className="inline-flex items-center gap-2 rounded-full bg-[#B4233B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F1D32]"
            >
              Explore courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}