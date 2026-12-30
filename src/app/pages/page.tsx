import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import {
  contentText,
  getDirectoryPages,
  parseCourseMeta,
} from "@/lib/custom-pages";
import { stripFormatting } from "@/components/content/FormattedText";
import { getSiteContent } from "@/lib/site-content-api";

export const metadata: Metadata = {
  title: "All Pages | British College of Nursing",
  description:
    "Browse published pages, articles, galleries, learning resources, and campus information from British College of Nursing.",
};

const PAGE_TYPE_LABELS: Record<string, string> = {
  standard: "Page",
  article: "Article",
  course: "Course",
  gallery: "Gallery",
  library: "E-Library",
  video: "Video",
};

function CustomPagesFallback() {
  return (
    <div className="grid min-h-[55vh] place-items-center bg-[#FAF9FC] px-4 text-sm text-[#151126]/60">
      Loading pages…
    </div>
  );
}

export default function CustomPagesIndex() {
  return (
    <Suspense fallback={<CustomPagesFallback />}>
      <CustomPagesContent />
    </Suspense>
  );
}

async function CustomPagesContent() {
  await connection();
  const content = await getSiteContent();
  const pages = getDirectoryPages(content);

  return (
    <SiteShell content={content}>
      <section className="bg-[#FAF9FC] px-4 py-16 text-[#151126] sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#5B3391] uppercase">
              British College of Nursing
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#151126] sm:text-5xl">
              All <span className="italic text-[#5B3391]">pages</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#151126]/68">
              Published pages, articles, photo galleries, e-library resources, and campus information.
            </p>
          </div>

          {pages.length > 0 ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map((page) => {
                const rawType = contentText(page.content.pageType).toLowerCase() || "standard";
                const badgeLabel =
                  PAGE_TYPE_LABELS[rawType] ??
                  rawType.replace(/[-_]/g, " ");
                const rawExcerpt =
                  rawType === "course"
                    ? parseCourseMeta(page).leadSummary
                    : contentText(page.content.summary).split(/\r?\n/).find((l) => l.trim()) ?? "";
                const excerpt = stripFormatting(rawExcerpt);

                return (
                  <Link
                    key={page.slug}
                    href={`/pages/${page.slug}`}
                    className="group flex flex-col justify-between rounded-3xl border border-[#151126]/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#D5C5E6] hover:shadow-lg sm:p-7"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-[#F2EFF8] px-3 py-1 font-mono text-[11px] font-semibold tracking-wide text-[#5B3391] uppercase">
                        {badgeLabel}
                      </span>
                      <h2 className="mt-5 font-display text-2xl font-medium leading-snug text-[#151126] transition group-hover:text-[#5B3391]">
                        {page.title}
                      </h2>
                      {excerpt && (
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#151126]/65">
                          {excerpt}
                        </p>
                      )}
                    </div>

                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#B4233B] transition group-hover:text-[#8F1D32]">
                      Open page
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="mt-12 rounded-3xl border border-dashed border-[#151126]/18 bg-white p-8 text-sm leading-relaxed text-[#151126]/65 sm:p-10">
              No pages are currently listed under All Pages. Pages with{" "}
              <strong className="font-semibold text-[#151126]">Show under “All Pages”</strong>{" "}
              enabled in the admin panel appear here automatically, while direct-URL pages remain accessible from their links.
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
