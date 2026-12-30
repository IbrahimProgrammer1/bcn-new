"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  Clock,
  GraduationCap,
  TrendingUp,
  UserRound,
  CheckCircle2,
} from "lucide-react";
import { SITE_INFO } from "@/data/college";
import { useApplyModal } from "@/components/ApplyModalProvider";

interface CohortTrack {
  code: string;
  name: string;
  startPct: number;
  endPct: number; // Always capped well below 100% so seats remain clearly open
  openSeats: number;
  totalSeats: number;
  filledIcons: number;
  totalIcons: number;
  accentFrom: string;
  accentTo: string;
  iconColor: string;
}

const COHORT_TRACKS: CohortTrack[] = [
  {
    code: "GBSN",
    name: "4-Year BSN Degree",
    startPct: 34,
    endPct: 78,
    openSeats: 40,
    totalSeats: 180,
    filledIcons: 7,
    totalIcons: 10,
    accentFrom: "#5B3391",
    accentTo: "#9F7AEA",
    iconColor: "text-[#C9AEF5]",
  },
  {
    code: "CMW",
    name: "Community Midwifery",
    startPct: 30,
    endPct: 72,
    openSeats: 31,
    totalSeats: 110,
    filledIcons: 7,
    totalIcons: 10,
    accentFrom: "#1D82C6",
    accentTo: "#6BC3F5",
    iconColor: "text-[#6BC3F5]",
  },
  {
    code: "CNA",
    name: "Nursing Assistant",
    startPct: 26,
    endPct: 68,
    openSeats: 29,
    totalSeats: 90,
    filledIcons: 6,
    totalIcons: 10,
    accentFrom: "#13854E",
    accentTo: "#5EE0A0",
    iconColor: "text-[#5EE0A0]",
  },
  {
    code: "POST RN",
    name: "Post-RN Completion",
    startPct: 24,
    endPct: 64,
    openSeats: 25,
    totalSeats: 70,
    filledIcons: 6,
    totalIcons: 10,
    accentFrom: "#5B3391",
    accentTo: "#6BC3F5",
    iconColor: "text-[#6BC3F5]",
  },
];

function AnimatedNumber({
  progress,
  from,
  to,
  suffix = "",
}: {
  progress: MotionValue<number>;
  from: number;
  to: number;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    const unsubscribe = progress.on("change", (latest) => {
      const val = Math.round(from + (to - from) * latest);
      setDisplay(val);
    });
    return () => unsubscribe();
  }, [progress, from, to]);

  return (
    <span>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

function TrackRisingCard({
  track,
  progress,
  selected,
  onSelect,
}: {
  track: CohortTrack;
  progress: MotionValue<number>;
  selected: boolean;
  onSelect: () => void;
}) {
  const fillWidth = useTransform(
    progress,
    [0, 1],
    [`${track.startPct}%`, `${track.endPct}%`]
  );
  const [currentPct, setCurrentPct] = useState(track.startPct);
  const [activeStudentCount, setActiveStudentCount] = useState(
    Math.max(3, track.filledIcons - 3)
  );

  useEffect(() => {
    const unsub = progress.on("change", (v) => {
      const pct = Math.round(track.startPct + (track.endPct - track.startPct) * v);
      setCurrentPct(pct);
      const startIcons = Math.max(3, track.filledIcons - 3);
      setActiveStudentCount(
        Math.round(startIcons + (track.filledIcons - startIcons) * v)
      );
    });
    return () => unsub();
  }, [progress, track.startPct, track.endPct, track.filledIcons]);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-300 ${
        selected
          ? "border-[#6BC3F5]/55 bg-white/[0.08] shadow-xl shadow-[#1D82C6]/15"
          : "border-white/10 bg-white/[0.035] hover:border-white/25 hover:bg-white/[0.06]"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold tracking-wider text-white">
            {track.code}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#13854E]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#5EE0A0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5EE0A0]" />
            {track.openSeats} Seats Open
          </span>
        </div>

        <div className="mt-1 text-xs text-[#FAF9FC]/60">{track.name}</div>

        {/* Scroll-driven Rising Interest Bar (never hits 100%) */}
        <div className="mt-5">
          <div className="mb-2 flex items-baseline justify-between">
            <span className="font-mono text-[10px] tracking-wider text-[#FAF9FC]/50 uppercase">
              Cohort Interest
            </span>
            <span className="font-mono text-sm font-semibold text-white">
              {currentPct}%{" "}
              <span className="text-[10px] font-normal text-[#5EE0A0]">
                · Open
              </span>
            </span>
          </div>

          <div className="relative h-3 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              style={{
                width: fillWidth,
                backgroundImage: `linear-gradient(90deg, ${track.accentFrom}, ${track.accentTo})`,
              }}
              className="h-full rounded-full"
            />
            {/* Open reserve marker at 82% to visually show seats remain available */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 right-[18%] w-px border-r border-dashed border-white/30"
              title="Open seats reserve"
            />
          </div>
        </div>
      </div>

      {/* Student Icons Row Beneath Each Track */}
      <div className="mt-5 border-t border-white/10 pt-4">
        <div className="flex items-center justify-between gap-1">
          {Array.from({ length: track.totalIcons }).map((_, idx) => {
            const isClaimed = idx < activeStudentCount;
            return (
              <span
                key={idx}
                className={`flex h-6 w-6 items-center justify-center rounded-full transition-all duration-300 ${
                  isClaimed
                    ? `bg-white/10 ${track.iconColor} scale-100`
                    : "border border-dashed border-[#5EE0A0]/45 bg-[#13854E]/10 text-[#5EE0A0]/55 scale-95"
                }`}
                title={isClaimed ? "Seat claimed by applicant" : "Open seat available"}
              >
                <UserRound className="h-3.5 w-3.5" />
              </span>
            );
          })}
        </div>
        <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[#FAF9FC]/50">
          <span>Rising applications</span>
          <span className="text-[#5EE0A0]">Open slots waiting</span>
        </div>
      </div>
    </button>
  );
}

export default function AdmissionsPulseSection() {
  const { openApplyModal } = useApplyModal();
  const [selectedTrack, setSelectedTrack] = useState<CohortTrack>(
    COHORT_TRACKS[0]
  );

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  // Overall cohort momentum bar climbs from 38% to 74% — visibly growing, clearly not full
  const overallWidth = useTransform(smoothProgress, [0, 1], ["38%", "74%"]);

  return (
    <section
      ref={sectionRef}
      id="admissions-counter"
      className="relative overflow-hidden bg-[#151126] py-24 text-[#FAF9FC] sm:py-32"
    >
      {/* Logo-Matched Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-30" />
      <div className="pointer-events-none absolute -left-28 top-10 h-[420px] w-[420px] rounded-full bg-[#5B3391]/30 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-[#1D82C6]/22 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-[#13854E]/18 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#6BC3F5]/35 bg-[#1D82C6]/15 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#6BC3F5] uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#D63B2F]" />
              Spring 2027 Intake · Growing Student Interest
            </div>

            <h2 className="mt-5 font-display text-4xl leading-[1.08] font-medium tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Seats Are Filling Fast —{" "}
              <span className="italic text-[#6BC3F5]">
                Your Cohort Still Has Room.
              </span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#FAF9FC]/72 sm:text-lg">
              Applications are climbing every week across our nursing and
              midwifery tracks. Scroll to watch live intake momentum — priority
              seats are still open for early applicants.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openApplyModal(`${selectedTrack.code} — ${selectedTrack.name}`)}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#5B3391] via-[#1D82C6] to-[#13854E] px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-[#1D82C6]/25 transition hover:brightness-110"
          >
            Ask About {selectedTrack.code}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Overall Scroll-Driven Momentum Strip */}
        <div className="mt-12 rounded-3xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1D82C6]/25 text-[#6BC3F5]">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[11px] tracking-[0.16em] text-[#6BC3F5] uppercase">
                  Spring 2027 Overall Intake Momentum
                </div>
                <div className="text-sm text-[#FAF9FC]/80">
                  Interest rises as weekly interviews are confirmed —{" "}
                  <strong className="text-[#5EE0A0]">125 seats still open</strong>
                </div>
              </div>
            </div>

            <div className="flex items-baseline gap-2 font-mono">
              <span className="text-2xl font-bold text-white">
                <AnimatedNumber progress={smoothProgress} from={38} to={74} suffix="%" />
              </span>
              <span className="text-xs text-[#5EE0A0]">filled · Open Now</span>
            </div>
          </div>

          {/* Scroll-driven horizontal rising bar */}
          <div className="relative mt-5 h-4 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              style={{ width: overallWidth }}
              className="h-full rounded-full bg-gradient-to-r from-[#5B3391] via-[#1D82C6] to-[#5EE0A0]"
            />
          </div>

          {/* 3 Headline Rising Metrics with Student Icons Underneath */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {/* Metric 1: Active Enrolled */}
            <div className="rounded-2xl border border-white/10 bg-[#151126]/65 p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-wider text-[#C9AEF5] uppercase">
                  Active Cohorts
                </span>
                <GraduationCap className="h-4 w-4 text-[#C9AEF5]" />
              </div>
              <div className="mt-2 font-display text-4xl font-semibold text-white">
                <AnimatedNumber progress={smoothProgress} from={1180} to={1420} suffix="+" />
              </div>
              <div className="mt-1 text-sm font-medium text-[#FAF9FC]/85">
                Students Currently Enrolled
              </div>
              {/* Student Icons Underneath */}
              <div className="mt-4 flex items-center gap-1.5 border-t border-white/10 pt-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-[#5B3391]/35 text-[#C9AEF5]"
                  >
                    <UserRound className="h-3.5 w-3.5" />
                  </span>
                ))}
                <span className="ml-1 font-mono text-[10px] text-[#FAF9FC]/55">
                  18 clinics
                </span>
              </div>
            </div>

            {/* Metric 2: Remaining Open Seats */}
            <div className="rounded-2xl border border-[#5EE0A0]/30 bg-[#13854E]/12 p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-wider text-[#5EE0A0] uppercase">
                  Still Available
                </span>
                <CheckCircle2 className="h-4 w-4 text-[#5EE0A0]" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold text-[#5EE0A0]">
                  <AnimatedNumber progress={smoothProgress} from={210} to={125} />
                </span>
                <span className="font-mono text-xs text-[#FAF9FC]/60">
                  / 450 seats open
                </span>
              </div>
              <div className="mt-1 text-sm font-medium text-[#FAF9FC]/85">
                Open Clinical Cohort Spots
              </div>
              {/* Student Icons Underneath — showing open slots clearly */}
              <div className="mt-4 flex items-center gap-1.5 border-t border-white/10 pt-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={`f-${i}`}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-[#13854E]/40 text-[#5EE0A0]"
                  >
                    <UserRound className="h-3.5 w-3.5" />
                  </span>
                ))}
                {Array.from({ length: 3 }).map((_, i) => (
                  <span
                    key={`o-${i}`}
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-[#5EE0A0]/65 text-[#5EE0A0]"
                    title="Open seat waiting for you"
                  >
                    <UserRound className="h-3.5 w-3.5" />
                  </span>
                ))}
                <span className="ml-1 font-mono text-[10px] text-[#5EE0A0]">
                  Open now
                </span>
              </div>
            </div>

            {/* Metric 3: Applicants Reviewing */}
            <div className="rounded-2xl border border-white/10 bg-[#151126]/65 p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-wider text-[#6BC3F5] uppercase">
                  Weekly Rising Demand
                </span>
                <TrendingUp className="h-4 w-4 text-[#6BC3F5]" />
              </div>
              <div className="mt-2 font-display text-4xl font-semibold text-white">
                <AnimatedNumber progress={smoothProgress} from={2120} to={2840} suffix="+" />
              </div>
              <div className="mt-1 text-sm font-medium text-[#FAF9FC]/85">
                Applicants Under Review
              </div>
              {/* Student Icons Underneath */}
              <div className="mt-4 flex items-center gap-1.5 border-t border-white/10 pt-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1D82C6]/30 text-[#6BC3F5]"
                  >
                    <UserRound className="h-3.5 w-3.5" />
                  </span>
                ))}
                <span className="ml-1 font-mono text-[10px] text-[#6BC3F5]">
                  +14% / wk
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Per-Track Scroll-Driven Cohort Cards (Each with Student Icons Underneath) */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COHORT_TRACKS.map((track) => (
            <TrackRisingCard
              key={track.code}
              track={track}
              progress={smoothProgress}
              selected={selectedTrack.code === track.code}
              onSelect={() => setSelectedTrack(track)}
            />
          ))}
        </div>

        {/* Bottom Priority Cutoff Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4 text-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 text-[#FAF9FC]/85">
            <Clock className="h-4 w-4 shrink-0 text-[#6BC3F5]" />
            <span>
              <strong className="text-white">Priority Admissions Cutoff:</strong>{" "}
              {SITE_INFO.priorityDeadline} — Early applicants receive priority
              simulation lab scheduling and scholarship review.
            </span>
          </div>
          <button
            type="button"
            onClick={() => openApplyModal(`${selectedTrack.code} — ${selectedTrack.name}`)}
            className="shrink-0 font-semibold text-[#5EE0A0] transition hover:text-white"
          >
            Ask About {selectedTrack.code} →
          </button>
        </div>
      </div>
    </section>
  );
}
