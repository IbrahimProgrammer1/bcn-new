"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Quote,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Trophy,
  UserCheck,
  UserRound,
  Users,
  Utensils,
} from "lucide-react";
import FormattedText, {
  renderInlineFormatting,
} from "@/components/content/FormattedText";
import { useApplyModal } from "@/components/ApplyModalProvider";
import {
  contentText,
  safePageHref,
  safeVideoEmbed,
  type CustomPageData,
} from "@/lib/custom-pages";

function safeImageSource(value: unknown): string | null {
  const source = safePageHref(value);
  return source && !source.startsWith("#") ? source : null;
}

export function VideoFrame({ url, title }: { url: unknown; title: string }) {
  const embedUrl = safeVideoEmbed(url);
  const linkUrl = safePageHref(url);

  if (embedUrl) {
    return (
      <div className="aspect-video overflow-hidden rounded-3xl bg-[#151126] shadow-lg">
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
      className="inline-flex items-center gap-2 rounded-full bg-[#B4233B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F1D32]"
    >
      Watch video
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  ) : null;
}

function InteractiveGalleryBlock({
  heading,
  photos,
}: {
  heading: string;
  photos: { image: string; label: string; caption: string }[];
}) {
  const [active, setActive] = useState(0);
  const current = photos[active] ?? photos[0];
  if (!current) return null;

  return (
    <section className="space-y-4">
      {heading && (
        <h2 className="font-display text-2xl font-semibold text-[#151126]">
          {renderInlineFormatting(heading, true)}
        </h2>
      )}
      <div className="overflow-hidden rounded-3xl border border-[#151126]/10 bg-white shadow-lg">
        <div className="relative aspect-[16/9] w-full bg-[#151126]">
          <img
            src={current.image}
            alt={current.caption || current.label || heading}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-7">
          <p className="text-sm text-[#151126]/72">{current.caption}</p>
          {photos.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {photos.map((photo, idx) => (
                <button
                  key={`${idx}-${photo.label}`}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    idx === active
                      ? "bg-[#151126] text-[#FAF9FC]"
                      : "bg-[#F2EFF8] text-[#151126]/70 hover:bg-[#EDE7F7] hover:text-[#5B3391]"
                  }`}
                >
                  {photo.label || `Photo ${idx + 1}`}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function SingleContentBlock({
  block,
  isCoursePage = false,
  programLabel = "GBSN",
}: {
  block: CustomPageData;
  isCoursePage?: boolean;
  programLabel?: string;
}) {
  const { openApplyModal } = useApplyModal();
  const type = contentText(block.type) || "text";
  const eyebrow = contentText(block.eyebrow).trim();
  const heading = contentText(block.heading).trim();
  const body = (contentText(block.body) || contentText(block.quote)).trim();
  const image = safeImageSource(block.image);
  const rawActionUrl = contentText(block.linkUrl) || contentText(block.fileUrl);
  const isApplyAction = rawActionUrl.trim().toLowerCase() === "#apply";
  const href = isApplyAction ? "#apply" : safePageHref(rawActionUrl);
  const linkLabel = (
    contentText(block.linkLabel) || contentText(block.fileLabel)
  ).trim();

  // 1. Section Heading
  if (type === "heading") {
    if (!heading && !eyebrow) return null;
    return (
      <div className="pt-2">
        {eyebrow && (
          <span className="block font-mono text-xs font-semibold tracking-[0.2em] text-[#5B3391] uppercase">
            {eyebrow}
          </span>
        )}
        {heading && (
          <h2 className="mt-1 font-display text-2xl font-medium tracking-tight text-[#151126] sm:text-3xl">
            {renderInlineFormatting(heading, true)}
          </h2>
        )}
        {body && (
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#151126]/68 sm:text-base">
            {renderInlineFormatting(body)}
          </p>
        )}
      </div>
    );
  }

  // 2. Committee / Team Member Cards Grid (QEC Committees & Governance style)
  if (type === "committee") {
    const members = Array.isArray(block.members)
      ? block.members
          .map((entry) => {
            if (!entry || typeof entry !== "object") return null;
            const rec = entry as Record<string, unknown>;
            const designation =
              contentText(rec.designation).trim() ||
              contentText(rec.title).trim();
            const role = contentText(rec.role).trim() || "Member";
            const accent = contentText(rec.accent).trim();
            return designation ? { designation, role, accent } : null;
          })
          .filter(
            (
              m
            ): m is { designation: string; role: string; accent: string } =>
              m !== null
          )
      : [];

    if (!heading && members.length === 0) return null;

    const iconKey = contentText(block.icon).trim().toLowerCase();
    const CommitteeIcon =
      iconKey === "academic"
        ? GraduationCap
        : iconKey === "shield"
          ? ShieldCheck
          : iconKey === "sports"
            ? Trophy
            : iconKey === "dining"
              ? Utensils
              : iconKey === "exams"
                ? ClipboardCheck
                : iconKey === "recruitment"
                  ? Briefcase
                  : iconKey === "social"
                    ? HeartHandshake
                    : iconKey === "selection"
                      ? UserCheck
                      : Users;

    return (
      <section className="rounded-3xl border border-[#151126]/10 bg-white p-6 shadow-2xs transition hover:border-[#D5C5E6] sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#151126]/[0.08] pb-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F2EFF8] text-[#5B3391]">
              <CommitteeIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              {eyebrow && (
                <span className="block font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#5B3391] uppercase">
                  {eyebrow}
                </span>
              )}
              {heading && (
                <h2 className="font-display text-xl font-semibold tracking-tight text-[#151126] sm:text-2xl">
                  {renderInlineFormatting(heading, true)}
                </h2>
              )}
              {body && (
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#151126]/65">
                  {renderInlineFormatting(body)}
                </p>
              )}
            </div>
          </div>

          {members.length > 0 && (
            <span className="self-start rounded-full bg-[#FAF9FC] px-3 py-1 font-mono text-[11px] font-semibold text-[#151126]/65 ring-1 ring-[#151126]/10 sm:self-center">
              {members.length} {members.length === 1 ? "Member" : "Members"}
            </span>
          )}
        </div>

        {members.length > 0 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member, idx) => {
              const slot =
                member.accent === "purple"
                  ? 0
                  : member.accent === "blue"
                    ? 1
                    : member.accent === "crimson"
                      ? 2
                      : idx % 3;

              const badgeStyle =
                slot === 0
                  ? "rounded-2xl bg-[#5B3391] text-white shadow-sm shadow-[#5B3391]/25"
                  : slot === 1
                    ? "rounded-full bg-[#1D82C6] text-white shadow-sm shadow-[#1D82C6]/25"
                    : "rounded-full border-2 border-[#B4233B] bg-white text-[#B4233B]";

              return (
                <div
                  key={`${idx}-${member.designation}`}
                  className="group flex flex-col items-center rounded-2xl border border-[#151126]/[0.07] bg-[#FAF9FC] px-5 py-6 text-center transition hover:-translate-y-0.5 hover:border-[#D5C5E6] hover:bg-white hover:shadow-md hover:shadow-[#151126]/[0.04]"
                >
                  <span
                    className={`flex h-14 w-14 items-center justify-center transition-transform duration-200 group-hover:scale-105 ${badgeStyle}`}
                  >
                    <UserRound
                      className="h-6 w-6"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[#151126]">
                    {renderInlineFormatting(member.designation)}
                  </h3>
                  <span className="mt-2 inline-flex rounded-full bg-white px-3 py-0.5 font-mono text-[11px] font-medium text-[#151126]/65 ring-1 ring-[#151126]/10">
                    {member.role}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>
    );
  }

  // 3. 2-Column Feature Cards (Course "Why Choose This Program" style)
  if (type === "feature_cards") {
    const cards = Array.isArray(block.cards)
      ? block.cards
          .map((entry) => {
            if (!entry || typeof entry !== "object") return null;
            const rec = entry as Record<string, unknown>;
            const title = contentText(rec.title).trim();
            const description = contentText(rec.description).trim();
            return title ? { title, description } : null;
          })
          .filter(
            (c): c is { title: string; description: string } => c !== null
          )
      : [];

    if (cards.length === 0) return null;

    return (
      <section className="space-y-5">
        {(eyebrow || heading) && (
          <div>
            {eyebrow && (
              <span className="block font-mono text-xs font-semibold tracking-[0.2em] text-[#5B3391] uppercase">
                {eyebrow}
              </span>
            )}
            {heading && (
              <h2 className="mt-1 font-display text-2xl font-medium tracking-tight text-[#151126] sm:text-3xl">
                {renderInlineFormatting(heading, true)}
              </h2>
            )}
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          {cards.map((card, idx) => (
            <div
              key={`${idx}-${card.title}`}
              className="rounded-2xl border border-[#151126]/10 bg-white p-6 shadow-2xs transition hover:border-[#D5C5E6] hover:shadow-md hover:shadow-[#151126]/[0.04]"
            >
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2EFF8] text-[#5B3391]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold leading-snug text-[#151126]">
                    {renderInlineFormatting(card.title)}
                  </h3>
                  {card.description && (
                    <p className="mt-2 text-sm leading-relaxed text-[#151126]/70">
                      {renderInlineFormatting(card.description)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // 3. 3-Column Stats / At-a-Glance Strip
  if (type === "stats_strip") {
    const stats = Array.isArray(block.stats)
      ? block.stats
          .map((entry) => {
            if (!entry || typeof entry !== "object") return null;
            const rec = entry as Record<string, unknown>;
            const label = contentText(rec.label).trim();
            const value = contentText(rec.value).trim();
            return label || value ? { label, value } : null;
          })
          .filter((s): s is { label: string; value: string } => s !== null)
      : [];

    if (stats.length === 0) return null;

    return (
      <section className="rounded-2xl border border-[#151126]/10 bg-white p-5 shadow-2xs sm:p-6">
        {heading && (
          <h2 className="mb-4 font-display text-lg font-semibold text-[#151126]">
            {renderInlineFormatting(heading, true)}
          </h2>
        )}
        <div className="grid gap-3 rounded-2xl border border-[#151126]/[0.07] bg-[#FAF9FC] p-4 sm:grid-cols-3 sm:p-5">
          {stats.map((stat, idx) => (
            <div key={`${idx}-${stat.label}`} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F2EFF8] text-[#5B3391]">
                {idx % 3 === 0 ? (
                  <Clock className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
              <div>
                <span className="block font-mono text-[10px] font-semibold tracking-wider text-[#151126]/50 uppercase">
                  {stat.label}
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-[#151126]">
                  {stat.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // 4. Numbered Pathway Cards (01, 02, 03) OR Checklist Card (list / checklist)
  if (type === "numbered_cards" || type === "list" || type === "checklist") {
    const items = Array.isArray(block.items)
      ? block.items.filter(
          (item): item is string => typeof item === "string" && item.trim() !== ""
        )
      : [];

    if (items.length === 0) return null;

    const useNumberedLayout =
      type === "numbered_cards" ||
      (type === "list" &&
        isCoursePage &&
        /career|setting|pathway|opportunity/i.test(heading));

    return (
      <section className="rounded-2xl border border-[#151126]/10 bg-white p-6 shadow-2xs sm:p-8">
        {heading && (
          <div className="flex items-center gap-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                useNumberedLayout
                  ? "bg-[#E7F6EE] text-[#13854E]"
                  : "bg-[#F2EFF8] text-[#5B3391]"
              }`}
            >
              {useNumberedLayout ? (
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Stethoscope className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
            <h2 className="font-display text-xl font-semibold text-[#151126] sm:text-2xl">
              {renderInlineFormatting(heading, true)}
            </h2>
          </div>
        )}

        {body && (
          <FormattedText
            text={body}
            className="mt-3 text-sm leading-relaxed text-[#151126]/70"
          />
        )}

        <ul
          className={`mt-5 ${
            useNumberedLayout ? "grid gap-3 sm:grid-cols-3" : "space-y-3.5"
          }`}
        >
          {items.map((item, itemIndex) =>
            useNumberedLayout ? (
              <li
                key={`${itemIndex}-${item}`}
                className="rounded-xl border border-[#151126]/[0.07] bg-[#FAF9FC] p-4 text-sm leading-relaxed text-[#151126]/80"
              >
                <span className="mb-2 block font-mono text-[11px] font-semibold text-[#13854E]">
                  {String(itemIndex + 1).padStart(2, "0")}
                </span>
                {renderInlineFormatting(item)}
              </li>
            ) : (
              <li
                key={`${itemIndex}-${item}`}
                className="flex gap-3 text-sm leading-relaxed text-[#151126]/78 sm:text-base"
              >
                <span
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4233B]"
                  aria-hidden="true"
                />
                <span>{renderInlineFormatting(item)}</span>
              </li>
            )
          )}
        </ul>
      </section>
    );
  }

  // 5. Schedule / Timeline Rows (Events & Curriculum style)
  if (type === "schedule") {
    const rows = Array.isArray(block.rows)
      ? block.rows
          .map((entry) => {
            if (!entry || typeof entry !== "object") return null;
            const rec = entry as Record<string, unknown>;
            const badge =
              contentText(rec.badge).trim() || contentText(rec.time).trim();
            const title = contentText(rec.title).trim();
            const detail = contentText(rec.detail).trim();
            return badge || title ? { badge, title, detail } : null;
          })
          .filter(
            (r): r is { badge: string; title: string; detail: string } =>
              r !== null
          )
      : [];

    if (rows.length === 0) return null;

    return (
      <section className="space-y-5">
        {heading && (
          <h2 className="font-display text-2xl font-medium text-[#151126]">
            {renderInlineFormatting(heading, true)}
          </h2>
        )}
        <div className="space-y-3.5">
          {rows.map((row, idx) => (
            <div
              key={`${idx}-${row.badge}-${row.title}`}
              className="flex flex-col gap-3 rounded-2xl border border-[#151126]/10 bg-white p-6 shadow-2xs sm:flex-row sm:items-start sm:gap-6"
            >
              {row.badge && (
                <span className="shrink-0 self-start rounded-full bg-[#EDE7F7] px-3.5 py-1 font-mono text-xs font-semibold text-[#5B3391]">
                  {row.badge}
                </span>
              )}
              <div>
                {row.title && (
                  <h3 className="font-display text-lg font-semibold text-[#151126]">
                    {renderInlineFormatting(row.title)}
                  </h3>
                )}
                {row.detail && (
                  <p className="mt-1 text-sm leading-relaxed text-[#151126]/70">
                    {renderInlineFormatting(row.detail)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // 6. Highlighted Callout / Notice Box (Purple Info / Crimson Important / Dark Navy Dispatch)
  if (type === "callout") {
    const variant = contentText(block.variant) || "purple";
    const items = Array.isArray(block.items)
      ? block.items.filter(
          (item): item is string => typeof item === "string" && item.trim() !== ""
        )
      : [];

    if (!heading && !body && items.length === 0) return null;

    const isDark = variant === "dark";
    const isCrimson = variant === "crimson";

    const boxClass = isDark
      ? "rounded-3xl border border-[#151126]/10 bg-[#151126] p-6 text-[#FAF9FC] shadow-xl sm:p-8"
      : isCrimson
        ? "rounded-2xl border border-[#B4233B]/18 bg-[#B4233B]/[0.045] p-6 sm:p-7"
        : "rounded-2xl border border-[#5B3391]/15 bg-[#F2EFF8] p-6 sm:p-8";

    return (
      <aside className={boxClass}>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="max-w-3xl space-y-2.5">
            {heading && (
              <h2
                className={`font-display text-xl font-semibold ${
                  isDark
                    ? "text-[#6BC3F5]"
                    : isCrimson
                      ? "text-[#8F1D32]"
                      : "text-[#151126]"
                }`}
              >
                {renderInlineFormatting(heading)}
              </h2>
            )}
            {body && (
              <FormattedText
                text={body}
                dark={isDark}
                className={`text-sm leading-relaxed ${
                  isDark ? "text-[#FAF9FC]/82" : "text-[#151126]/75"
                }`}
              />
            )}
            {items.length > 0 && (
              <ul className="space-y-2.5 pt-1">
                {items.map((item, idx) => (
                  <li
                    key={`${idx}-${item}`}
                    className={`flex items-start gap-2.5 text-sm ${
                      isDark ? "text-[#FAF9FC]/85" : "text-[#151126]/78"
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isDark
                          ? "text-[#6BC3F5]"
                          : isCrimson
                            ? "text-[#B4233B]"
                            : "text-[#5B3391]"
                      }`}
                    />
                    <span>{renderInlineFormatting(item)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {linkLabel && (isApplyAction || href) && (
            <div className="shrink-0">
              {isApplyAction ? (
                <button
                  type="button"
                  onClick={() => openApplyModal(programLabel)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#B4233B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F1D32]"
                >
                  {linkLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : href && href.startsWith("/") ? (
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#B4233B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F1D32]"
                >
                  {linkLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : href ? (
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex items-center gap-2 rounded-full bg-[#B4233B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F1D32]"
                >
                  {linkLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          )}
        </div>
      </aside>
    );
  }

  // 7. Editorial Pull Quote (News Gazette style)
  if (type === "quote") {
    if (!body) return null;
    return (
      <blockquote className="rounded-3xl border-l-4 border-[#5B3391] bg-[#F2EFF8] p-7 shadow-2xs sm:p-8">
        <Quote className="h-6 w-6 text-[#5B3391]" aria-hidden="true" />
        <p className="mt-3 font-display text-xl leading-snug italic text-[#151126] sm:text-2xl">
          &ldquo;{renderInlineFormatting(body)}&rdquo;
        </p>
        {contentText(block.attribution) && (
          <cite className="mt-3 block text-sm font-medium not-italic text-[#151126]/60">
            — {contentText(block.attribution)}
          </cite>
        )}
      </blockquote>
    );
  }

  // 8. Interactive Tabbed Photo Gallery (News & Events style)
  if (type === "gallery") {
    const photos = Array.isArray(block.photos)
      ? block.photos
          .map((entry) => {
            if (!entry || typeof entry !== "object") return null;
            const rec = entry as Record<string, unknown>;
            const src = safeImageSource(rec.image);
            if (!src) return null;
            return {
              image: src,
              label: contentText(rec.label).trim(),
              caption: contentText(rec.caption).trim(),
            };
          })
          .filter(
            (p): p is { image: string; label: string; caption: string } =>
              p !== null
          )
      : [];

    if (photos.length === 0) return null;
    return <InteractiveGalleryBlock heading={heading} photos={photos} />;
  }

  // 9. Single Captioned Image
  if (type === "image") {
    if (!image) return null;
    return (
      <figure className="overflow-hidden rounded-3xl border border-[#151126]/10 bg-white shadow-sm">
        <img
          src={image}
          alt={contentText(block.imageAlt) || heading}
          loading="lazy"
          className="max-h-[620px] w-full object-cover"
        />
        {(heading || contentText(block.caption) || body) && (
          <figcaption className="p-5 text-sm leading-6 text-[#151126]/65">
            {heading && <strong className="mr-2 text-[#151126]">{heading}</strong>}
            {contentText(block.caption) || body}
          </figcaption>
        )}
      </figure>
    );
  }

  // 10. Video Embed
  if (type === "video") {
    return (
      <section className="space-y-4">
        {heading && (
          <h2 className="font-display text-2xl font-semibold text-[#151126]">
            {renderInlineFormatting(heading, true)}
          </h2>
        )}
        <VideoFrame
          url={block.videoUrl || block.linkUrl}
          title={heading || "British College of Nursing video"}
        />
        {body && (
          <FormattedText
            text={body}
            className="text-sm leading-7 text-[#151126]/70"
          />
        )}
      </section>
    );
  }

  // 11. Action Button / File Download Card
  if (type === "link" || type === "download") {
    if (!heading && !body && !linkLabel) return null;
    return (
      <section className="rounded-2xl border border-[#151126]/10 bg-white p-6 shadow-sm sm:p-7">
        {heading && (
          <h2 className="font-display text-xl font-semibold text-[#151126]">
            {renderInlineFormatting(heading, true)}
          </h2>
        )}
        {body && (
          <FormattedText
            text={body}
            className="mt-2 text-sm leading-7 text-[#151126]/70"
          />
        )}
        {linkLabel && (isApplyAction || href) && (
          <div className="mt-5">
            {isApplyAction ? (
              <button
                type="button"
                onClick={() => openApplyModal(programLabel)}
                className="inline-flex items-center gap-2 rounded-full bg-[#B4233B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F1D32]"
              >
                {linkLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : href ? (
              <a
                href={href}
                target={href.startsWith("https://") ? "_blank" : undefined}
                rel={href.startsWith("https://") ? "noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-full bg-[#B4233B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F1D32]"
              >
                {type === "download" && (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
                {linkLabel}
                {type !== "download" && (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
              </a>
            ) : null}
          </div>
        )}
      </section>
    );
  }

  // 12. Rich Text / Paragraph Card (default)
  if (!heading && !body && !image) return null;
  return (
    <section className="rounded-2xl border border-[#151126]/10 bg-white p-6 shadow-2xs sm:p-8">
      {eyebrow && (
        <span className="mb-1 block font-mono text-xs font-semibold tracking-[0.18em] text-[#5B3391] uppercase">
          {eyebrow}
        </span>
      )}
      {heading && (
        <h2 className="font-display text-xl font-semibold text-[#151126] sm:text-2xl">
          {renderInlineFormatting(heading, true)}
        </h2>
      )}
      {body && (
        <FormattedText
          text={body}
          className={`${heading ? "mt-3 " : ""}text-sm leading-7 text-[#151126]/75 sm:text-base`}
        />
      )}
      {image && (
        <img
          src={image}
          alt={contentText(block.imageAlt) || heading}
          loading="lazy"
          className="mt-5 max-h-[620px] w-full rounded-2xl object-cover"
        />
      )}
    </section>
  );
}

export default function ContentBlocksRenderer({
  blocks,
  isCoursePage = false,
  isGalleryGrid = false,
  programLabel = "GBSN",
}: {
  blocks?: unknown;
  isCoursePage?: boolean;
  isGalleryGrid?: boolean;
  programLabel?: string;
}) {
  const validBlocks = Array.isArray(blocks)
    ? blocks.filter(
        (b): b is CustomPageData =>
          Boolean(b) && typeof b === "object" && !Array.isArray(b)
      )
    : [];

  if (validBlocks.length === 0) return null;

  return (
    <div className={isGalleryGrid ? "grid gap-5 sm:grid-cols-2" : "space-y-6"}>
      {validBlocks.map((block, index) => (
        <SingleContentBlock
          key={index}
          block={block}
          isCoursePage={isCoursePage}
          programLabel={programLabel}
        />
      ))}
    </div>
  );
}
