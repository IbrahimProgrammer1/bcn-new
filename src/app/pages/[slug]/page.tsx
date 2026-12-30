import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import CourseApplyButton from "@/components/CourseApplyButton";
import FormattedText, {
  renderInlineFormatting,
  stripFormatting,
} from "@/components/content/FormattedText";
import ContentBlocksRenderer, {
  VideoFrame,
} from "@/components/content/ContentBlocksRenderer";
import {
  contentText,
  getCustomPages,
  parseCourseMeta,
  resolveRelatedCourses,
  safePageHref,
  type CustomPageData,
  type CustomPageRecord,
} from "@/lib/custom-pages";
import { getSiteContent } from "@/lib/site-content-api";
import type { SiteContent } from "@/lib/site-content";

function safeImageSource(value: unknown): string | null {
  const source = safePageHref(value);
  return source && !source.startsWith("#") ? source : null;
}

function pageData(page: CustomPageRecord): CustomPageData {
  return page.content as CustomPageData;
}

function findPage(
  content: SiteContent,
  slug: string
): CustomPageRecord | undefined {
  return getCustomPages(content).find((record) => record.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  await connection();
  const [{ slug }, content] = await Promise.all([params, getSiteContent()]);
  const page = findPage(content, slug);
  if (!page) {
    return { title: "British College of Nursing" };
  }
  const meta = parseCourseMeta(page);
  return {
    title: `${stripFormatting(page.title)} | British College of Nursing`,
    description:
      stripFormatting(meta.leadSummary) ||
      `Explore ${stripFormatting(page.title)} at British College of Nursing.`,
  };
}

function CustomPageFallback() {
  return (
    <div className="grid min-h-[55vh] place-items-center bg-[#FAF9FC] px-4 text-sm text-[#151126]/60">
      Loading program details…
    </div>
  );
}

export default function CustomPage(props: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<CustomPageFallback />}>
      <CustomPageContent params={props.params} />
    </Suspense>
  );
}

async function CustomPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const [{ slug }, content] = await Promise.all([params, getSiteContent()]);
  const page = findPage(content, slug);
  if (!page) notFound();

  const data = pageData(page);
  const pageType = contentText(data.pageType) || "standard";
  const heroImage = safeImageSource(data.heroImage);
  const rootVideoUrl = contentText(data.videoUrl).trim();

  if (pageType === "course") {
    const courseMeta = parseCourseMeta(page);
    const listedInDirectory = data.showInDirectory !== false;
    const backHref = listedInDirectory ? "/pages" : "/#courses";
    const backLabel = listedInDirectory ? "All pages" : "Back to courses";
    const siblingCourses = resolveRelatedCourses(page, getCustomPages(content));
    const allSameTrack =
      siblingCourses.length > 0 &&
      siblingCourses.every((c) => parseCourseMeta(c).track === courseMeta.track);

    const applyButtonLabel =
      contentText(data.applyButtonLabel).trim() || "Inquire About This Course";
    const secondaryButtonLabel =
      contentText(data.secondaryButtonLabel).trim() ||
      "Compare Degree & Diploma Tracks";
    const secondaryButtonUrl =
      safePageHref(data.secondaryButtonUrl) || "/#courses";

    const highlightsEyebrow =
      contentText(data.highlightsEyebrow).trim() || "Key Advantages";
    const highlightsHeading =
      contentText(data.highlightsHeading).trim() || "Why choose *this program*";

    const showAdmissionsCallout = data.showAdmissionsCallout !== false;
    const admissionsHeading =
      contentText(data.admissionsHeading).trim() ||
      "Admissions & intake counseling";
    const admissionsText =
      contentText(data.admissionsText).trim() ||
      `Contact the British College of Nursing Admissions Desk to confirm current seat availability, fee schedules, practical rotation timings, and entry document requirements for ${page.title}.`;
    const admissionsButtonLabel =
      contentText(data.admissionsButtonLabel).trim() ||
      "Contact Admissions on WhatsApp";

    const programLabel = `${courseMeta.code} — ${page.title}`;

    return (
      <SiteShell content={content}>
        <article className="bg-[#FAF9FC] px-4 py-14 text-[#151126] sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B3391] transition hover:text-[#B4233B]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {backLabel}
            </Link>

            {/* Elevated Academic Hero Card (consistent with Degree & Diploma pages) */}
            <header className="mt-8 overflow-hidden rounded-[2rem] border border-[#151126]/10 bg-white p-7 shadow-sm sm:p-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#F2EFF8] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#5B3391]">
                  {courseMeta.code}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#151126]/10 bg-[#FAF9FC] px-3.5 py-1.5 font-mono text-xs font-medium text-[#151126]/75">
                  <Clock className="h-3.5 w-3.5 text-[#5B3391]" aria-hidden="true" />
                  {courseMeta.duration}
                </span>
                <span className="text-xs font-medium text-[#151126]/55 sm:text-sm">
                  · {courseMeta.track}
                </span>
              </div>

              <h1 className="mt-5 max-w-4xl font-display text-3xl font-medium tracking-tight text-[#151126] sm:text-5xl">
                {renderInlineFormatting(page.title, true)}
              </h1>

              {courseMeta.leadSummary && (
                <FormattedText
                  text={courseMeta.leadSummary}
                  className="mt-5 max-w-3xl text-base leading-relaxed text-[#151126]/72 sm:text-lg"
                />
              )}

              {/* At-a-Glance Summary Strip */}
              <div className="mt-8 grid gap-3 rounded-2xl border border-[#151126]/[0.08] bg-[#FAF9FC] p-4 sm:grid-cols-3 sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F2EFF8] text-[#5B3391]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] font-semibold tracking-wider text-[#151126]/50 uppercase">
                      Program Duration
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-[#151126]">
                      {courseMeta.duration}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F2EFF8] text-[#5B3391]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] font-semibold tracking-wider text-[#151126]/50 uppercase">
                      Qualification Track
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-[#151126]">
                      {courseMeta.track}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E7F6EE] text-[#13854E]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] font-semibold tracking-wider text-[#151126]/50 uppercase">
                      Clinical Focus
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-[#151126]">
                      {courseMeta.clinicalFocus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <CourseApplyButton
                  programLabel={programLabel}
                  buttonText={applyButtonLabel}
                />
                {secondaryButtonLabel && (
                  <Link
                    href={secondaryButtonUrl}
                    className="inline-flex items-center gap-2 rounded-full border border-[#151126]/12 bg-white px-5 py-3 text-sm font-semibold text-[#151126]/80 transition hover:border-[#5B3391]/40 hover:text-[#5B3391]"
                  >
                    {secondaryButtonLabel}
                  </Link>
                )}
              </div>
            </header>

            {heroImage && (
              <img
                src={heroImage}
                alt={page.title}
                loading="eager"
                className="mt-8 max-h-[520px] w-full rounded-[2rem] border border-[#151126]/10 object-cover shadow-md"
              />
            )}

            {rootVideoUrl && (
              <div className="mt-8">
                <VideoFrame url={rootVideoUrl} title={page.title} />
              </div>
            )}

            {/* Program Highlights & Career Advantages */}
            {courseMeta.highlights.length > 0 && (
              <section aria-labelledby="highlights-heading" className="mt-12">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#5B3391] uppercase">
                    {highlightsEyebrow}
                  </span>
                  <h2
                    id="highlights-heading"
                    className="font-display text-2xl font-medium tracking-tight text-[#151126] sm:text-3xl"
                  >
                    {renderInlineFormatting(highlightsHeading, true)}
                  </h2>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {courseMeta.highlights.map((highlight) => (
                    <div
                      key={highlight.title}
                      className="rounded-2xl border border-[#151126]/10 bg-white p-6 shadow-2xs transition hover:border-[#D5C5E6] hover:shadow-md hover:shadow-[#151126]/[0.04]"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2EFF8] text-[#5B3391]">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-base font-semibold leading-snug text-[#151126]">
                            {renderInlineFormatting(highlight.title)}
                          </h3>
                          {highlight.description && (
                            <p className="mt-2 text-sm leading-relaxed text-[#151126]/70">
                              {renderInlineFormatting(highlight.description)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Structured Training, Career & Custom Visual Blocks */}
            <div className="mt-10">
              <ContentBlocksRenderer
                blocks={data.blocks}
                isCoursePage
                programLabel={programLabel}
              />
            </div>

            {/* Admissions & Intake Guidance Callout (toggleable & editable from Admin) */}
            {showAdmissionsCallout && (
              <aside className="mt-8 rounded-2xl border border-[#5B3391]/15 bg-[#F2EFF8] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div className="max-w-2xl">
                    <h2 className="font-display text-xl font-semibold text-[#151126]">
                      {renderInlineFormatting(admissionsHeading)}
                    </h2>
                    <FormattedText
                      text={admissionsText}
                      className="mt-2 text-sm leading-relaxed text-[#151126]/75"
                    />
                  </div>
                  <div className="shrink-0">
                    <CourseApplyButton
                      programLabel={programLabel}
                      buttonText={admissionsButtonLabel}
                    />
                  </div>
                </div>
              </aside>
            )}

            {/* Related Courses (Admin-Controlled or Same-Track Default) */}
            {siblingCourses.length > 0 && (
              <section aria-labelledby="related-courses-heading" className="mt-14">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#5B3391] uppercase">
                      {allSameTrack ? courseMeta.track : "Recommended Pathways"}
                    </span>
                    <h2
                      id="related-courses-heading"
                      className="mt-1.5 font-display text-2xl font-medium tracking-tight text-[#151126]"
                    >
                      Related <span className="italic text-[#5B3391]">courses</span>
                    </h2>
                  </div>
                  <Link
                    href={backHref}
                    className="text-sm font-semibold text-[#5B3391] transition hover:text-[#B4233B]"
                  >
                    {listedInDirectory ? "View all pages →" : "Explore all courses →"}
                  </Link>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {siblingCourses.map((sibling) => {
                    const sibMeta = parseCourseMeta(sibling);
                    return (
                      <Link
                        key={sibling.slug}
                        href={`/pages/${sibling.slug}`}
                        className="group flex flex-col justify-between rounded-2xl border border-[#151126]/10 bg-white p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#D5C5E6] hover:bg-[#F2EFF8]/50 hover:shadow-md"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-[#F2EFF8] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#5B3391]">
                              {sibMeta.code}
                            </span>
                            <span className="text-[11px] font-medium text-[#151126]/55">
                              {sibMeta.duration}
                            </span>
                          </div>
                          <h3 className="mt-3.5 font-display text-lg font-medium leading-snug text-[#151126] group-hover:text-[#5B3391]">
                            {sibling.title}
                          </h3>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B4233B]">
                          View course
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Bottom Navigation Footer (matches Degree/Diploma pages) */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#151126]/10 pt-6">
              <Link
                href={backHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B3391] transition hover:text-[#B4233B]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {backLabel}
              </Link>
              <Link
                href="/admissions/eligibility"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B3391] transition hover:text-[#B4233B]"
              >
                PNMC Degree &amp; Diploma Eligibility
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      </SiteShell>
    );
  }

  // Standard / Article / Gallery / E-Library / Video Custom Pages
  const summary = contentText(data.summary);
  const customEyebrow = contentText(data.eyebrow).trim();
  const listedInDirectory = data.showInDirectory !== false;
  const standardBackHref = listedInDirectory ? "/pages" : "/";
  const standardBackLabel = listedInDirectory ? "All pages" : "Back to home";

  return (
    <SiteShell content={content}>
      <article className="bg-[#FAF9FC] px-4 py-14 text-[#151126] sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Link
            href={standardBackHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B3391] transition hover:text-[#B4233B]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {standardBackLabel}
          </Link>

          <header className="mt-8 rounded-[2rem] border border-[#151126]/10 bg-white p-7 shadow-sm sm:p-10">
            <span className="inline-flex rounded-full bg-[#F2EFF8] px-3.5 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#5B3391] uppercase">
              {customEyebrow || pageType.replace(/[-_]/g, " ")}
            </span>
            <h1 className="mt-4 max-w-4xl font-display text-3xl font-medium tracking-tight text-[#151126] sm:text-5xl">
              {renderInlineFormatting(page.title, true)}
            </h1>
            {summary && (
              <FormattedText
                text={summary}
                className="mt-5 max-w-3xl text-base leading-relaxed text-[#151126]/70 sm:text-lg"
              />
            )}
          </header>

          {heroImage && (
            <img
              src={heroImage}
              alt={page.title}
              loading="eager"
              className="mt-9 max-h-[560px] w-full rounded-[2rem] border border-[#151126]/10 object-cover shadow-lg"
            />
          )}

          {rootVideoUrl && (
            <div className="mt-9">
              <VideoFrame url={rootVideoUrl} title={page.title} />
            </div>
          )}

          <div className="mt-10">
            <ContentBlocksRenderer
              blocks={data.blocks}
              isGalleryGrid={pageType === "gallery"}
            />
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
