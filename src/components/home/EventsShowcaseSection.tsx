"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  GraduationCap,
  MapPin,
  Stethoscope,
  UsersRound,
} from "lucide-react";
import { motion } from "framer-motion";
import { EVENTS } from "@/data/college";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

const CARD_ICONS = [CalendarDays, Stethoscope, GraduationCap, UsersRound];
const CARD_GRADIENTS = [
  "from-[#4E316F] via-[#76509A] to-[#B86B91]",
  "from-[#124C5A] via-[#177B82] to-[#76B6A1]",
  "from-[#783F36] via-[#B66C4E] to-[#E0A66B]",
  "from-[#263D67] via-[#486B9A] to-[#8C9CC5]",
];
const CARD_GLOWS = [
  "rgba(111, 69, 150, 0.3)",
  "rgba(27, 128, 132, 0.3)",
  "rgba(183, 103, 70, 0.3)",
  "rgba(68, 96, 153, 0.3)",
];
const RESTING_ROTATIONS = [-6, 5, -4, 3];
const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 24,
  mass: 0.9,
};

export default function EventsShowcaseSection() {
  const events = useCmsItems("events", EVENTS);
  const settings = useCmsSettings("events", {
    homeEyebrow: "Academic & Clinical Playbill · 2026–2027",
    homeHeading: "Upcoming Campus",
    homeHighlightedHeading: "Events",
    homeActionLabel: "Full Calendar",
    homeInteractionHint: "Hover or tap a card to pull an event from the pocket",
    moreButtonLabel: "View More British College of Nursing Events",
    emptyMessage: "No campus events are currently published.",
  });
  const featured = events.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [raisedIndex, setRaisedIndex] = useState<number | null>(null);
  const activeEvent = activeIndex === null ? null : featured[activeIndex];

  const activateCard = (index: number) => {
    setActiveIndex(index);
    setRaisedIndex(index);
  };

  const resetCards = () => setActiveIndex(null);

  const renderEventCard = (event: (typeof featured)[number], index: number, compact = false) => {
    const Icon = CARD_ICONS[index];
    const isActive = index === activeIndex;
    const isRaised = isActive || index === raisedIndex;
    const restingShadow = `0 22px 50px ${CARD_GLOWS[index]}`;
    const activeShadow = `0 34px 72px ${CARD_GLOWS[index]}, 0 16px 34px rgba(21, 17, 38, 0.2)`;

    return (
      <motion.article
        key={event.id}
        onHoverStart={() => activateCard(index)}
        onFocusCapture={() => activateCard(index)}
        onAnimationComplete={() => {
          if (activeIndex === null && raisedIndex === index) {
            setRaisedIndex(null);
          }
        }}
        initial={false}
        animate={{
          y: compact ? (isActive ? -4 : 0) : isActive ? -185 : 90,
          rotate: compact ? 0 : isActive ? 0 : RESTING_ROTATIONS[index],
          scale: isActive ? (compact ? 1.02 : 1.03) : 1,
          zIndex: isRaised ? 10 : index + 1,
          boxShadow: isActive ? activeShadow : restingShadow,
        }}
        transition={CARD_SPRING}
        className={`relative isolate flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-br ${CARD_GRADIENTS[index]} text-left text-white ${compact ? "h-[250px] p-3" : "-ml-5 h-[380px] flex-1 p-4 first:ml-0 sm:p-5"}`}
      >
        <div className="absolute inset-x-0 top-0 h-[48%]">
          {event.image?.trim() && (
            <Image
              src={event.image}
              alt=""
              fill
              sizes={compact ? "(max-width: 639px) 50vw" : "(max-width: 1279px) 25vw, 300px"}
              className="object-cover object-center"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#151126]/10 via-transparent to-[#151126]/55" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-[#151126]/35" />

        <div className="relative z-10 flex items-start justify-between gap-2">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/15 shadow-inner shadow-white/10 backdrop-blur-md sm:h-10 sm:w-10">
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </span>
          <span className="max-w-[65%] truncate rounded-full border border-white/25 bg-white/15 px-2.5 py-1.5 font-mono text-[9px] font-semibold text-white/95 backdrop-blur-md sm:px-3 sm:text-[10px]">
            {event.status === "present" ? "Happening now" : event.category}
          </span>
        </div>

        <div className="relative z-10 mt-auto">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-medium text-white/85 sm:mb-3 sm:gap-2 sm:text-[11px]">
            <Clock3 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{event.time}</span>
          </div>
          <h3 className={`font-display leading-tight font-semibold ${compact ? "line-clamp-2 text-sm" : "text-lg sm:text-xl"}`}>
            {event.shortTitle}
          </h3>
          {!compact && <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/85">{event.summary}</p>}
          <span className="mt-2 inline-flex max-w-full items-center gap-1.5 truncate text-[10px] font-semibold text-white/90 sm:mt-3 sm:text-[11px]">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {event.venue}
          </span>
        </div>

        <Link
          href={`/events/${event.slug}`}
          aria-label={`View details for ${event.title}`}
          className="absolute inset-0 z-20 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
        >
          <span className="sr-only">View event details</span>
        </Link>
      </motion.article>
    );
  };

  return (
    <section id="events" className="relative bg-[#FAF9FC] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-[#5B3391]/6 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#151126]/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#5B3391] uppercase">
              {settings.homeEyebrow}
            </span>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#151126] sm:text-6xl">
              {settings.homeHeading} <span className="italic text-[#5B3391]">{settings.homeHighlightedHeading}</span>
            </h2>
          </div>

          <Link
            href="/events"
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#151126] px-5 py-3 text-xs font-semibold text-[#FAF9FC] transition hover:bg-[#5B3391] lg:self-auto"
          >
            <CalendarDays className="h-3.5 w-3.5 text-[#6BC3F5]" />
            {settings.homeActionLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div
          className="mt-8"
          onMouseLeave={resetCards}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              resetCards();
            }
          }}
        >
          <p className="mb-1 text-center text-xs font-medium tracking-wide text-[#151126]/55 sm:text-sm">
            {settings.homeInteractionHint}
          </p>
          <div className="hidden md:block">
            <div className="relative mx-auto h-[720px] w-full max-w-[1200px]">
              <div className="absolute inset-x-3 top-[200px] flex">
                {featured.map((event, index) => renderEventCard(event, index))}
              </div>
              <svg
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                viewBox="0 0 1200 720"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 500 C180 500 300 460 600 460 C900 460 1020 500 1200 500 L1200 720 L0 720 Z"
                  fill="#FFFFFF"
                  filter="drop-shadow(0 -8px 14px rgba(21, 17, 38, 0.14))"
                />
                <path
                  d="M0 500 C180 500 300 460 600 460 C900 460 1020 500 1200 500"
                  fill="none"
                  stroke="#C8102E"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
              <div className="pointer-events-none absolute inset-x-0 bottom-5 z-30 flex justify-center">
                <Link
                  href="/events"
                  className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#151126]/8 bg-white/90 px-4 py-2 font-mono text-[10px] font-semibold tracking-[0.08em] text-[#5B3391] uppercase shadow-sm transition hover:bg-[#5B3391] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B3391]"
                >
                  {settings.moreButtonLabel}
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#E7E2D9] bg-white p-3 shadow-[0_20px_60px_rgba(21,17,38,0.10)] md:hidden">
            <div className="grid grid-cols-2 gap-3">
              {featured.map((event, index) => renderEventCard(event, index, true))}
            </div>
          </div>

          <div className="flex min-h-[56px] flex-col items-center justify-between gap-3 pt-4 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-[#151126]/60" aria-live="polite">
              {activeEvent
                ? `${activeEvent.shortDate} · ${activeEvent.venue}`
                : featured.length > 0
                  ? `${featured.length} moments from campus life, tucked away for now.`
                  : settings.emptyMessage}
            </p>
            {activeEvent && (
              <Link
                href={`/events/${activeEvent.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3391] transition hover:gap-2.5"
              >
                View event details
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
