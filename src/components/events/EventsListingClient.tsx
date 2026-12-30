"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, MapPin, Calendar, Clock } from "lucide-react";
import { EVENTS, type CampusEvent } from "@/data/college";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

type FilterKey = "all" | "present" | "upcoming" | "past";

export default function EventsListingClient() {
  const events = useCmsItems("events", EVENTS);
  const settings = useCmsSettings("events", {
    eyebrow: "Academic & Clinical Calendar · 2026–2027",
    heading: "Campus Events & Symposia",
    description:
      "Explore past milestone recaps, live present-day workshops, and upcoming clinical ceremonies across British College of Nursing.",
  });
  const [filter, setFilter] = useState<FilterKey>("all");

  const presentEvent = events.find((e) => e.status === "present");
  const filtered: CampusEvent[] =
    filter === "all" ? events : events.filter((e) => e.status === filter);
  const filterTabs: { key: FilterKey; label: string }[] = [
    { key: "all", label: `All Events (${events.length})` },
    {
      key: "present",
      label: `Present · Today (${events.filter((e) => e.status === "present").length})`,
    },
    {
      key: "upcoming",
      label: `Upcoming (${events.filter((e) => e.status === "upcoming").length})`,
    },
    {
      key: "past",
      label: `Past Archive (${events.filter((e) => e.status === "past").length})`,
    },
  ];

  return (
    <div className="bg-[#FAF9FC]">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#151126]/10 bg-[#151126] py-20 text-[#FAF9FC] sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-35" />
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#5B3391]/30 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#events"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#FAF9FC]/80 transition hover:bg-white/15 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>

          <div className="mt-6 max-w-3xl">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#6BC3F5] uppercase">
              {settings.eyebrow ?? "Academic & Clinical Calendar"}
            </span>
            <h1 className="mt-3 font-display text-4xl font-medium tracking-tight sm:text-6xl">
              {settings.heading}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#FAF9FC]/75 sm:text-lg">
              {settings.description}
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Content */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#151126]/10 pb-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              {filterTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    filter === tab.key
                      ? "bg-[#151126] text-[#FAF9FC] shadow-md"
                      : "border border-[#151126]/12 bg-white text-[#151126]/70 hover:border-[#5B3391]/40 hover:text-[#5B3391]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-[#151126]/55">
              Showing {filtered.length}{" "}
              {filtered.length === 1 ? "event" : "events"}
            </span>
          </div>

          {/* Featured Live Event Banner (when visible) */}
          {presentEvent && (filter === "all" || filter === "present") && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 overflow-hidden rounded-[2rem] border border-[#13854E]/30 bg-[#151126] text-[#FAF9FC] shadow-2xl"
            >
              <div className="grid items-stretch lg:grid-cols-12">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#151126] lg:col-span-6 lg:aspect-auto">
                  {presentEvent.image?.trim() && (
                    <img
                      src={presentEvent.image}
                      alt={presentEvent.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#13854E] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white">
                    <span className="h-2 w-2 animate-ping rounded-full bg-white" />
                    {presentEvent.statusLabel}
                  </span>
                </div>
                <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#6BC3F5]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {presentEvent.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {presentEvent.time}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-3xl font-medium sm:text-4xl">
                      {presentEvent.title}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-[#FAF9FC]/75 sm:text-base">
                      {presentEvent.summary}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                    <span className="inline-flex items-center gap-2 text-xs text-[#FAF9FC]/75">
                      <MapPin className="h-4 w-4 text-[#6BC3F5]" />
                      {presentEvent.venue} · {presentEvent.host}
                    </span>
                    <Link
                      href={`/events/${presentEvent.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#6BC3F5] px-6 py-2.5 text-xs font-semibold text-[#151126] transition hover:bg-white"
                    >
                      View Live Schedule
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Grid of Events */}
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered
              .filter((e) => !(filter === "all" && e.status === "present"))
              .map((event, idx) => (
                <motion.article
                  key={event.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#151126]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link
                    href={`/events/${event.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#151126]"
                  >
                    {event.image?.trim() && (
                      <img
                        src={event.image}
                        alt={event.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <span
                      className={`absolute top-4 left-4 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase backdrop-blur-md ${
                        event.status === "upcoming"
                          ? "bg-[#5B3391]/90 text-white"
                          : event.status === "present"
                            ? "bg-[#13854E] text-white"
                            : "bg-[#151126]/75 text-[#6BC3F5]"
                      }`}
                    >
                      {event.statusLabel}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="font-mono text-xs font-medium text-[#5B3391]">
                        {event.date}
                      </div>
                      <h3 className="mt-2 font-display text-2xl leading-snug font-medium text-[#151126] transition group-hover:text-[#5B3391]">
                        <Link href={`/events/${event.slug}`}>{event.title}</Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#151126]/68">
                        {event.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#151126]/8 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#151126]/60">
                        <MapPin className="h-3.5 w-3.5 text-[#5B3391]" />
                        {event.venue}
                      </span>
                      <Link
                        href={`/events/${event.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B3391] transition hover:gap-2"
                      >
                        {event.status === "past" ? "Read Recap" : "What's Planned"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
