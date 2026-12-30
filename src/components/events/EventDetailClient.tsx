"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Users,
  CheckCircle2,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";
import { EVENTS } from "@/data/college";
import { useCmsItems } from "@/lib/site-content";
import FormattedText, {
  renderInlineFormatting,
} from "@/components/content/FormattedText";
import ContentBlocksRenderer from "@/components/content/ContentBlocksRenderer";

export default function EventDetailClient({
  eventParam,
}: {
  eventParam?: string;
}) {
  const events = useCmsItems("events", EVENTS);
  const event = events.find(
    (item) => item.slug === eventParam || item.id === eventParam
  );
  const [activePhoto, setActivePhoto] = useState(0);
  const [rsvped, setRsvped] = useState(false);

  if (!event) {
    return (
      <div className="grid min-h-[50vh] place-items-center bg-[#FAF9FC] px-4 py-16 text-center">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#5B3391] uppercase">Event unavailable</p>
          <h1 className="mt-3 font-display text-3xl font-medium text-[#151126]">This event is no longer available.</h1>
          <Link href="/events" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#151126] px-5 py-3 text-sm font-semibold text-white">Browse all events <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    );
  }

  const otherEvents = events.filter((e) => e.slug !== event.slug).slice(0, 3);
  const validGallery = Array.isArray(event.gallery)
    ? event.gallery.filter(
        (g) => g && typeof g === "object" && typeof g.image === "string" && g.image.trim() !== ""
      )
    : [];
  const gallery = validGallery.length
    ? validGallery
    : typeof event.image === "string" && event.image.trim() !== ""
      ? [{ image: event.image, label: "Featured", caption: event.title }]
      : [];
  const currentPhoto = gallery[activePhoto] ?? gallery[0] ?? null;
  const eventHighlights = Array.isArray(event.highlights)
    ? event.highlights.filter((h): h is string => typeof h === "string" && h.trim() !== "")
    : [];

  return (
    <div className="bg-[#FAF9FC]">
      {/* Header Band */}
      <section className="relative overflow-hidden border-b border-[#151126]/10 bg-[#151126] py-16 text-[#FAF9FC] sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-35" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#FAF9FC]/85 transition hover:bg-white/15"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Campus Events
            </Link>
            <span className="rounded-full bg-[#6BC3F5]/20 px-3.5 py-1 font-mono text-xs font-semibold text-[#6BC3F5]">
              {event.statusLabel}
            </span>
            <span className="font-mono text-xs text-[#FAF9FC]/65">
              {event.date}
            </span>
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-4xl leading-tight font-medium sm:text-6xl">
            {renderInlineFormatting(event.title)}
          </h1>
          {event.summary && (
            <FormattedText
              text={event.summary}
              dark
              className="mt-5 max-w-3xl text-base leading-relaxed text-[#FAF9FC]/75 sm:text-lg"
            />
          )}

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm text-[#FAF9FC]/80">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#6BC3F5]" />
              {event.venue}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#6BC3F5]" />
              {event.time}
            </span>
            <span className="inline-flex items-center gap-2">
              <Users className="h-4 w-4 text-[#6BC3F5]" />
              {event.audience}
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Gallery */}
          {currentPhoto && (
          <div className="overflow-hidden rounded-3xl border border-[#151126]/10 bg-white shadow-xl">
            <div className="relative aspect-[16/9] w-full bg-[#151126]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPhoto.image + activePhoto}
                  src={currentPhoto.image}
                  alt={currentPhoto.caption}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-7">
              <p className="text-sm text-[#151126]/70">{currentPhoto.caption}</p>
              <div className="flex flex-wrap gap-2">
                {gallery.map((g, idx) => (
                  <button
                    key={g.label}
                    type="button"
                    onClick={() => setActivePhoto(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      idx === activePhoto
                        ? "bg-[#151126] text-[#FAF9FC]"
                        : "bg-[#F2EFF8] text-[#151126]/70 hover:bg-[#EDE7F7] hover:text-[#5B3391]"
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          )}

          {/* Two Column Body */}
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            {/* Left Overview & Schedule */}
            <div className="space-y-12 lg:col-span-8">
              <div>
                <h2 className="font-display text-3xl font-medium text-[#151126]">
                  {event.status === "past"
                    ? "Event Recap & Outcomes"
                    : "What Is Planned for This Event"}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-[#151126]/78">
                  {(event.overview ?? []).map((paragraph, idx) => (
                    <FormattedText
                      key={`ov-${idx}`}
                      text={paragraph}
                      className="text-base leading-relaxed text-[#151126]/78"
                    />
                  ))}
                </div>
              </div>

              {Array.isArray(event.schedule) && event.schedule.length > 0 && (
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#151126]">
                    Event Schedule &amp; Program
                  </h3>
                  <div className="mt-6 space-y-4">
                    {event.schedule.map((item, idx) => (
                      <div
                        key={`${idx}-${item.time}-${item.title}`}
                        className="flex flex-col gap-3 rounded-2xl border border-[#151126]/10 bg-white p-6 sm:flex-row sm:items-start sm:gap-6"
                      >
                        {item.time && (
                          <span className="shrink-0 self-start rounded-full bg-[#EDE7F7] px-3.5 py-1 font-mono text-xs font-semibold text-[#5B3391]">
                            {item.time}
                          </span>
                        )}
                        <div>
                          <h4 className="font-display text-lg font-semibold text-[#151126]">
                            {renderInlineFormatting(item.title)}
                          </h4>
                          {item.detail && (
                            <p className="mt-1 text-sm text-[#151126]/68">
                              {renderInlineFormatting(item.detail)}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {Array.isArray(event.blocks) && event.blocks.length > 0 && (
                <div>
                  <ContentBlocksRenderer blocks={event.blocks} />
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-[#151126]/10 bg-white p-7 shadow-sm">
                <h2 className="font-display text-xl font-semibold text-[#151126]">
                  Event Highlights
                </h2>
                {eventHighlights.length > 0 && (
                  <ul className="mt-5 space-y-3.5">
                    {eventHighlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-[#151126]/80"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#13854E]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {event.status !== "past" && (
                  <button
                    type="button"
                    onClick={() => setRsvped(true)}
                    className={`mt-7 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                      rsvped
                        ? "bg-[#E4F5EC] text-[#13854E]"
                        : "bg-[#5B3391] text-white hover:bg-[#3E1F6B]"
                    }`}
                  >
                    <CalendarCheck className="h-4 w-4" />
                    {rsvped ? "Seat Reserved — See You There!" : "Reserve Visitor Pass"}
                  </button>
                )}
              </div>

              <div className="rounded-3xl border border-[#151126]/10 bg-[#F2EFF8]/70 p-7">
                <h2 className="font-display text-xl font-semibold text-[#151126]">
                  Other Campus Events
                </h2>
                <div className="mt-5 space-y-4">
                  {otherEvents.map((other) => (
                    <Link
                      key={other.id}
                      href={`/events/${other.slug}`}
                      className="group block rounded-2xl border border-[#151126]/8 bg-white p-4 transition hover:border-[#5B3391]/35"
                    >
                      <div className="font-mono text-[10px] font-semibold tracking-wider text-[#5B3391] uppercase">
                        {other.statusLabel} · {other.date}
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2 font-display text-base font-medium text-[#151126] group-hover:text-[#5B3391]">
                        <span>{other.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
