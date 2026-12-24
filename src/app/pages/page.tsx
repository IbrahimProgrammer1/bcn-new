import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import SiteShell from "@/components/SiteShell";
import {
  contentText,
  getDirectoryPages,
} from "@/lib/custom-pages";
import { getSiteContent } from "@/lib/site-content-api";

function CustomPagesFallback() {
  return (
    <section className="min-h-[55vh] bg-[#FAF9FC] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl text-sm text-[#14121D]/60">Loading pages…</div>
    </section>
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
      <section className="bg-[#FAF9FC] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C8102E] uppercase">
              British College of Nursing
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#14121D] sm:text-5xl">
              Pages &amp; resources
            </h1>
            <p className="mt-4 text-base leading-7 text-[#14121D]/65">
              Articles, course information, gallery highlights, learning resources, and videos.
            </p>
          </div>

          {pages.length > 0 ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map((page) => {
                const summary = contentText(page.content.summary);
                const pageType = contentText(page.content.pageType) || "Page";

                return (
                  <Link
                    key={page.slug}
                    href={`/pages/${page.slug}`}
                    className="group rounded-3xl border border-[#14121D]/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#C8102E]/25 hover:shadow-lg"
                  >
                    <span className="inline-flex rounded-full bg-[#FCEDEF] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#A20D25] uppercase">
                      {pageType}
                    </span>
                    <h2 className="mt-5 font-display text-xl font-semibold text-[#14121D] group-hover:text-[#A20D25]">
                      {page.title}
                    </h2>
                    {summary && (
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#14121D]/65">
                        {summary}
                      </p>
                    )}
                    <span className="mt-6 inline-flex text-sm font-semibold text-[#A20D25]">
                      Open page <span className="ml-2" aria-hidden="true">→</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-[#14121D]/20 bg-white p-8 text-sm leading-6 text-[#14121D]/65">
              There are no published pages here yet. New pages published from the website admin panel will appear in this directory.
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}