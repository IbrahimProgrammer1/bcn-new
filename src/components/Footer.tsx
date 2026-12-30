"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, ArrowUpRight, ShieldCheck } from "lucide-react";
import { SITE_INFO } from "@/data/college";
import { useApplyModal } from "./ApplyModalProvider";
import { useCmsSettings } from "@/lib/site-content";

const DEFAULT_FOOTER_CONTENT = {
  admissionsLabel: "Admissions Desk · 2027 Academic Year",
  headline: "Ready to step into clinical excellence?",
  primaryAction: "WhatsApp Admissions",
  secondaryAction: "Visit Open House",
  description:
    "Accredited nursing, midwifery, and clinical faculty education dedicated to compassionate bedside care and medical excellence.",
  approvalBadge: "PNMC Approved & DUHS Affiliated",
  academicHeading: "Academic Tracks",
  academicLinks: [
    { label: "GBSN (4-Year Degree) & Post-RN", href: "/#courses" },
    { label: "CNA & Community Midwifery (CMW)", href: "/#courses" },
    { label: "LHV & Nursing Programs", href: "/#courses" },
  ],
  collegeHeading: "College",
  collegeLinks: [
    { label: "Our Mission", href: "/#about" },
    { label: "Accreditations", href: "/#accreditation" },
    { label: "The BCN Chronicle", href: "/news" },
    { label: "Academic Calendar", href: "/events" },
  ],
  campusHeading: "Admissions & Campus",
  bottomLinks: [
    { label: "Accreditation", href: "/#accreditation" },
    { label: "News Archive", href: "/news" },
    { label: "Events Calendar", href: "/events" },
  ],
};

export default function Footer() {
  const { openApplyModal } = useApplyModal();
  const content = useCmsSettings("footer", DEFAULT_FOOTER_CONTENT);
  const siteInfo = useCmsSettings("site", SITE_INFO);
  const whatsappNumbers = [
    SITE_INFO.phone,
    SITE_INFO.whatsappNumber2,
    SITE_INFO.whatsappNumber3,
  ].filter((number): number is string => typeof number === "string" && number.trim() !== "");

  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#151126] text-[#FAF9FC]"
    >
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-30" />
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#1D82C6]/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#13854E]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-12 sm:px-6 lg:px-8">
        {/* Top Callout Banner */}
        <div className="mb-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#6BC3F5] uppercase">
              {content.admissionsLabel}
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium sm:text-3xl">
              {content.headline}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openApplyModal()}
              className="inline-flex items-center gap-2 rounded-full bg-[#B4233B] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#B4233B]/25 transition hover:bg-[#8F1D32]"
            >
              {content.primaryAction}
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-[#FAF8F5] transition hover:bg-white/10"
            >
              {content.secondaryAction}
            </Link>
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3.5">
              <div className="h-12 w-12 overflow-hidden rounded-full border border-white/15 bg-white p-0.5">
                <img
                  src={siteInfo.crest}
                  alt="British College of Nursing Crest"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <div>
                <div className="font-display text-xl font-semibold text-[#FAF8F5]">
                  {siteInfo.name}
                </div>
                <div className="text-xs font-medium tracking-[0.18em] text-[#6BC3F5] uppercase">
                  {siteInfo.motto}
                </div>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FAF8F5]/65">
              {content.description}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#13854E]/45 bg-[#13854E]/20 px-3.5 py-1.5 text-xs font-medium text-[#5EE0A0]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {content.approvalBadge}
            </div>
          </div>

          {/* Programs */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-[#6BC3F5] uppercase">
              {content.academicHeading}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#FAF8F5]/75">
              {content.academicLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-[#6BC3F5] uppercase">
              {content.collegeHeading}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#FAF8F5]/75">
              {content.collegeLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions & Campus */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-[#6BC3F5] uppercase">
              {content.campusHeading}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#FAF8F5]/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5EE0A0]" />
                <span>{siteInfo.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#6BC3F5]" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="transition hover:text-white"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9AEF5]" />
                <span>
                  {whatsappNumbers.map((number, index) => {
                    const digits = number.replace(/\D/g, "");
                    return (
                      <a
                        key={number}
                        href={`https://wa.me/${digits}`}
                        target="_blank"
                        rel="noreferrer"
                        className="block transition hover:text-white"
                        aria-label={`WhatsApp admissions number ${index + 1}: ${number}`}
                      >
                        {number}
                      </a>
                    );
                  })}
                  <span className="block text-xs text-[#FAF8F5]/45">
                    {siteInfo.hours}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#FAF8F5]/50 sm:flex-row">
          <p>© 2026 {siteInfo.name}. All rights reserved. Created By Ibrahim</p>
          <div className="flex items-center gap-6">
            {content.bottomLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
