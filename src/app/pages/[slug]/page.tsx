import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { connection } from "next/server";
import SiteShell from "@/components/SiteShell";
import {
  contentText,
  getCustomPages,
  safePageHref,
  safeVideoEmbed,
  type CustomPageData,
  type CustomPageRecord,
} from "@/lib/custom-pages";
import { getSiteContent } from "@/lib/site-content-api";
import type { SiteContent } from "@/lib/site-content";

function safeImageSource(value: unknown): string | null {
  const source = safePageHref(value);
  return source && !source.startsWith("#") ? source : null;
}

function VideoFrame({ url, title }: { url: unknown; title: string }) {
  const embedUrl = safeVideoEmbed(url);
  const linkUrl = safePageHref(url);

  if (embedUrl) {
    return (
      <div className="aspect-video overflow-hidden rounded-3xl bg-[#14121D] shadow-lg">
        <iframe
          className="h-full w-full"
          src={embedUrl}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return linkUrl ? (
    <a
      href={linkUrl}
      target={linkUrl.startsWith("https://") ? "_blank" : undefined}
      rel={linkUrl.startsWith("https://") ? "noreferrer" : undefined}
      className="inline-flex rounded-full bg-[#C8102E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A20D25]"
    >
      Watch video
    </a>
  ) : null;
}

function PageBlock({ block, index }: { block: CustomPageData; index: number }) {
  const type = contentText(block.type) || "text";
  const heading = contentText(block.heading);
  const body = contentText(block.body) || contentText(block.quote);
  const image = safeImageSource(block.image);
  const href = safePageHref(block.linkUrl) || safePageHref(block.fileUrl);
  const linkLabel = contentText(block.linkLabel) || contentText(block.fileLabel);

  if (type === "heading") {
    return heading ? (
      <h2 key={index} className="font-display text-2xl font-semibold tracking-tight text-[#14121D] sm:text-3xl">
        {heading}
      </h2>
    ) : null;
  }

  if (type === "image") {
    return image ? (
      <figure key={index} className="overflow-hidden rounded-3xl bg-white shadow-sm">
        <img src={image} alt={contentText(block.imageAlt) || heading} loading="lazy" className="max-h-[620px] w-full object-cover" />
        {(heading || contentText(block.caption) || body) && (
          <figcaption className="p-4 text-sm leading-6 text-[#14121D]/65">
            {heading && <strong className="mr-2 text-[#14121D]">{heading}</strong>}
            {contentText(block.caption) || body}
          </figcaption>
        )}
      </figure>
    ) : null;
  }

  if (type === "video") {
    return (
      <section key={index} className="space-y-4">
        {heading && <h2 className="font-display text-2xl font-semibold text-[#14121D]">{heading}</h2>}
        <VideoFrame url={block.videoUrl || block.linkUrl} title={heading || "British College of Nursing video"} />
        {body && <p className="whitespace-pre-line text-sm leading-7 text-[#14121D]/70">{body}</p>}
      </section>
    );
  }

  if (type === "link" || type === "download") {
    return (
      <section key={index} className="rounded-3xl border border-[#14121D]/10 bg-white p-6 shadow-sm">
        {heading && <h2 className="font-display text-xl font-semibold text-[#14121D]">{heading}</h2>}
        {body && <p className="mt-2 whitespace-pre-line text-sm leading-7 text-[#14121D]/70">{body}</p>}
        {href && linkLabel && (
          <a
            href={href}
            target={href.startsWith("https://") ? "_blank" : undefined}
            rel={href.startsWith("https://") ? "noreferrer" : undefined}
            className="mt-5 inline-flex rounded-full bg-[#C8102E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A20D25]"
          >
            {linkLabel}
          </a>
        )}
      </section>
    );
  }

  if (type === "quote") {
    return body ? (
      <blockquote key={index} className="rounded-3xl border-l-4 border-[#C8102E] bg-white px-6 py-5 text-lg leading-8 text-[#14121D]/80 shadow-sm">
        <p className="whitespace-pre-line">{body}</p>
        {contentText(block.attribution) && <cite className="mt-3 block text-sm not-italic text-[#14121D]/55">{contentText(block.attribution)}</cite>}
      </blockquote>
    ) : null;
  }

  if (type === "list") {
    const items = Array.isArray(block.items)
      ? block.items.filter((item): item is string => typeof item === "string" && item.trim() !== "")
      : [];

    return items.length > 0 ? (
      <section key={index} className="rounded-3xl bg-white p-6 shadow-sm">
        {heading && <h2 className="mb-4 font-display text-xl font-semibold text-[#14121D]">{heading}</h2>}
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#14121D]/75">
          {items.map((item, itemIndex) => <li key={`${itemIndex}-${item}`}>{item}</li>)}
        </ul>
      </section>
    ) : null;
  }

  return heading || body ? (
    <section key={index} className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
      {heading && <h2 className="font-display text-xl font-semibold text-[#14121D] sm:text-2xl">{heading}</h2>}
      {body && <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#14121D]/75 sm:text-base">{body}</p>}
      {image && <img src={image} alt={contentText(block.imageAlt) || heading} loading="lazy" className="mt-5 max-h-[620px] w-full rounded-2xl object-cover" />}
    </section>
  ) : null;
}

function pageData(page: CustomPageRecord): CustomPageData {
  return page.content as CustomPageData;
}

function findPage(content: SiteContent, slug: string): CustomPageRecord | undefined {
  return getCustomPages(content).find((record) => record.slug === slug);
}

function CustomPageFallback() {
  return (
    <article className="min-h-[55vh] bg-[#FAF9FC] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl text-sm text-[#14121D]/60">Loading page…</div>
    </article>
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
  const summary = contentText(data.summary);
  const blocks = Array.isArray(data.blocks)
    ? data.blocks.filter((block): block is CustomPageData => Boolean(block) && typeof block === "object" && !Array.isArray(block))
    : [];
  const rootVideoUrl = pageType === "video" ? contentText(data.videoUrl) : "";

  return (
    <SiteShell content={content}>
      <article className="bg-[#FAF9FC] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Link href="/pages" className="text-sm font-semibold text-[#A20D25] hover:underline">
            ← All pages
          </Link>
          <header className="mt-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C8102E] uppercase">
              {pageType.replace(/[-_]/g, " ")}
            </p>
            <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold tracking-tight text-[#14121D] sm:text-5xl">
              {page.title}
            </h1>
            {summary && <p className="mt-5 max-w-3xl whitespace-pre-line text-base leading-7 text-[#14121D]/65 sm:text-lg">{summary}</p>}
          </header>

          {heroImage && (
            <img src={heroImage} alt={page.title} loading="eager" className="mt-9 max-h-[560px] w-full rounded-[2rem] object-cover shadow-lg" />
          )}

          {rootVideoUrl && (
            <div className="mt-9">
              <VideoFrame url={rootVideoUrl} title={page.title} />
            </div>
          )}

          {blocks.length > 0 && (
            <div className={`mt-10 ${pageType === "gallery" ? "grid gap-5 sm:grid-cols-2" : "space-y-6"}`}>
              {blocks.map((block, index) => <PageBlock key={index} block={block} index={index} />)}
            </div>
          )}
        </div>
      </article>
    </SiteShell>
  );
}