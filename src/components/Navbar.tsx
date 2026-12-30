"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Newspaper,
  CalendarDays,
  BookOpen,
  ShieldCheck,
  Users,
  MapPin,
  GraduationCap,
} from "lucide-react";
import { SITE_INFO } from "@/data/college";
import { useApplyModal } from "./ApplyModalProvider";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

type DropdownKey =
  | "programs"
  | "college"
  | "chronicle"
  | "courses"
  | "studentAffairs"
  | "qec"
  | "more"
  | null;

type MenuLink = { label: string; href?: string };
type MenuGroup = {
  key?: string;
  title: string;
  href?: string;
  items: MenuLink[];
  sections?: { title: string; items: MenuLink[] }[];
};

function normalizeMenuHref(href?: string): string | undefined {
  if (!href) return undefined;
  const trimmed = href.trim();
  if (!trimmed) return undefined;
  return trimmed.replace(/^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?=\/|$)/i, "") || "/";
}

function isShortCoursesMenuGroup(group: MenuGroup): boolean {
  return (
    group.key === "shortCourses" ||
    /short\s*courses?/i.test(group.title) ||
    Boolean(group.sections && group.sections.length > 0)
  );
}
type CustomPageNavigationItem = {
  slug: string;
  title: string;
  navigationLabel?: string;
  showInNavigation?: boolean;
  showInDirectory?: boolean;
};

function MenuItemLink({
  item,
  className,
  onClick,
}: {
  item: MenuLink;
  className: string;
  onClick?: () => void;
}) {
  const normalizedHref = normalizeMenuHref(item.href);

  if (!normalizedHref) {
    return (
      <span
        aria-disabled="true"
        title="Course page is not available yet"
        className={`${className} cursor-not-allowed opacity-50`}
      >
        {item.label}
      </span>
    );
  }

  return (
    <Link href={normalizedHref} onClick={onClick} className={className}>
      {item.label}
    </Link>
  );
}

const courseEligibilityLink = (label: string, slug?: string): MenuLink => ({
  label,
  href: slug ? `/admissions/eligibility/${slug}` : undefined,
});

export default function Navbar() {
  const pathname = usePathname();
  const { openApplyModal } = useApplyModal();
  const siteInfo = useCmsSettings("site", SITE_INFO);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const anchor = (hash: string) => (isHome ? hash : `/${hash}`);
  const fallbackDropdownMenus: {
    key: Exclude<DropdownKey, null>;
    label: string;
    groups: MenuGroup[];
  }[] = [
    {
      key: "courses",
      label: "Courses",
      groups: [
        {
          title: "Degree",
          href: anchor("#courses"),
          items: [
            courseEligibilityLink("GBSN 4 Years", "generic-bsn"),
            courseEligibilityLink("Post RN 2 Years", "post-rn-bsn"),
          ],
        },
        {
          title: "Diploma",
          href: anchor("#courses"),
          items: [
            courseEligibilityLink("Lady Health Visitors (LHV) 2 Years", "lhv"),
            courseEligibilityLink("Community Midwifery (CMW) 2 Years", "cmw"),
            courseEligibilityLink("Certified Nursing Assistant (CNA) 2 Years", "cna"),
          ],
        },
        {
          title: "Short Courses",
          href: anchor("#courses"),
          items: [],
          sections: [
            {
              title: "One Year Technician Certification",
              items: [
                courseEligibilityLink("Lab Technician"),
                courseEligibilityLink("Dispenser"),
                courseEligibilityLink("OT Technician"),
                courseEligibilityLink("ICU Technician"),
                courseEligibilityLink("Pediatric Technician"),
                courseEligibilityLink("NICU Technician"),
                courseEligibilityLink("Ultrasound Technician"),
                courseEligibilityLink("Emergency Medical Technician"),
                courseEligibilityLink("Health Technician (18 Months)"),
              ],
            },
            {
              title: "2 Years Technician Certification",
              items: [
                courseEligibilityLink("Imaging Radiology"),
                courseEligibilityLink("Diploma in ICU & Anesthesia"),
                courseEligibilityLink("Diploma in Dental Hygiene"),
                courseEligibilityLink("Diploma in Lab"),
              ],
            },
            {
              title: "Ultrasound Courses",
              items: [
                courseEligibilityLink("Ultrasound Course 6 Months"),
                courseEligibilityLink("Ultrasound Course 1 Years"),
              ],
            },
          ],
        },
      ],
    },
    {
      key: "studentAffairs",
      label: "Student Affairs",
      groups: [
        {
          title: "Student Support",
          items: [
            { label: "Programs & Curricula", href: anchor("#courses") },
            { label: "Sponsor Student", href: anchor("#admissions-counter") },
            { label: "Student Counseling", href: anchor("#faculty") },
            { label: "What Is Student Affairs", href: anchor("#about") },
          ],
        },
      ],
    },
    {
      key: "qec",
      label: "QEC",
      groups: [
        {
          title: "Quality Enhancement Cell",
          items: [
            { label: "Committees", href: "/pages/committees" },
            { label: "QEC Mission Statement", href: anchor("#accreditation") },
            { label: "QEC Objectives", href: anchor("#accreditation") },
            { label: "QEC Quality Policy", href: anchor("#accreditation") },
          ],
        },
      ],
    },
    {
      key: "more",
      label: "More",
      groups: [
        {
          title: "College",
          items: [
            { label: "About Our Mission", href: anchor("#about") },
            { label: "Accreditations", href: anchor("#accreditation") },
            { label: "Faculty Mentors", href: anchor("#faculty") },
            { label: "Campus & Directions", href: anchor("#location") },
          ],
        },
        {
          title: "News & Events",
          items: [
            { label: "College News", href: "/news" },
            { label: "Campus Events", href: "/events" },
          ],
        },
        {
          title: "Admissions",
          items: [
            { label: "View Admissions", href: anchor("#admissions-counter") },
            { label: "Admission Eligibility", href: "/admissions/eligibility" },
          ],
        },
      ],
    },
  ];
  const cmsDropdownMenus = useCmsItems("navigation", fallbackDropdownMenus);
  const customPageRecords = useCmsItems<CustomPageNavigationItem>("custom_pages", []);
  const customPageLinks: MenuLink[] = customPageRecords
    .filter((page) => page.slug && page.showInNavigation === true)
    .map((page) => ({
      label: page.navigationLabel?.trim() || page.title,
      href: `/pages/${page.slug}`,
    }));
  const hasDirectoryPages = customPageRecords.some(
    (page) => page.slug && page.showInDirectory !== false
  );
  const dropdownMenus = cmsDropdownMenus.map((menu) => {
    if (menu.key !== "more" || customPageLinks.length === 0) return menu;

    return {
      ...menu,
      groups: [
        ...menu.groups.filter((group) => group.title !== "Custom Pages"),
        { title: "Custom Pages", href: "/pages", items: customPageLinks },
      ],
    };
  });
  const fallbackDirectLinks: { label: string; href: string }[] = [
    { label: "Gallery", href: anchor("#events") },
    { label: "Articles Published", href: "/news" },
    { label: "E-Library", href: anchor("#courses") },
  ];
  const navigationSettings = useCmsSettings("navigation", {
    directLinks: fallbackDirectLinks,
    showAllPagesInNavbar: undefined as boolean | undefined,
    allPagesLabel: "All Pages",
  });
  const showAllPagesLink =
    typeof navigationSettings.showAllPagesInNavbar === "boolean"
      ? navigationSettings.showAllPagesInNavbar
      : hasDirectoryPages;
  const configuredDirectLinks = navigationSettings.directLinks.filter(
    (item) => normalizeMenuHref(item.href) !== "/pages" || showAllPagesLink
  );
  const directLinks = [
    ...configuredDirectLinks,
    ...(showAllPagesLink &&
    !configuredDirectLinks.some((item) => normalizeMenuHref(item.href) === "/pages")
      ? [
          {
            label: navigationSettings.allPagesLabel?.trim() || "All Pages",
            href: "/pages",
          },
        ]
      : []),
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#151126]/8 bg-[#FAF9FC]/90 py-2.5 shadow-[0_8px_30px_rgb(21,17,38,0.05)] backdrop-blur-xl"
          : "bg-[#FAF9FC]/78 py-4 backdrop-blur-md"
      }`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#14121D]/10 bg-white p-0.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src={siteInfo.crest}
              alt="British College of Nursing Crest"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg leading-none font-semibold tracking-tight text-[#14121D] sm:text-xl">
              {siteInfo.shortName}
            </span>
            <span className="mt-1 text-[11px] font-medium tracking-[0.14em] text-[#5B3A9E] uppercase">
              of Nursing · {siteInfo.motto}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden" aria-label="Legacy navigation">
          {/* Programs Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("programs")}
          >
            <button
              type="button"
              onClick={() =>
                setActiveDropdown(activeDropdown === "programs" ? null : "programs")
              }
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
                activeDropdown === "programs"
                  ? "bg-[#14121D]/5 text-[#5B3A9E]"
                  : "text-[#14121D]/80 hover:bg-[#14121D]/5 hover:text-[#14121D]"
              }`}
            >
              Courses
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeDropdown === "programs" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {activeDropdown === "programs" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full mt-2 w-80 overflow-hidden rounded-2xl border border-[#14121D]/10 bg-white/95 p-2 shadow-2xl shadow-[#14121D]/10 backdrop-blur-xl"
                >
                  <div className="px-3 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#14121D]/45 uppercase">
                    Signature Pathways
                  </div>
                  <Link
                    href={anchor("#courses")}
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 transition hover:bg-[#FAF8F5]"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#14121D]">
                        GBSN (4-Year Degree)
                      </div>
                      <div className="text-xs text-[#14121D]/55">
                        RN licensure & clinical leadership
                      </div>
                    </div>
                    <span className="rounded-full bg-[#EDE7F8] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#5B3A9E]">
                      Core
                    </span>
                  </Link>
                  <Link
                    href={anchor("#courses")}
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 transition hover:bg-[#FAF8F5]"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#14121D]">
                        CNA Certification
                      </div>
                      <div className="text-xs text-[#14121D]/55">
                        Bedside & patient care foundation
                      </div>
                    </div>
                    <span className="rounded-full bg-[#F2EFE9] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#14121D]/70">
                      6 mo
                    </span>
                  </Link>
                  <Link
                    href={anchor("#courses")}
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 transition hover:bg-[#FAF8F5]"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#14121D]">
                        CMW Midwifery
                      </div>
                      <div className="text-xs text-[#14121D]/55">
                        Maternal & newborn wellness
                      </div>
                    </div>
                    <span className="rounded-full bg-[#F2EFE9] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#14121D]/70">
                      2 yr
                    </span>
                  </Link>
                  <div className="mt-1 border-t border-[#14121D]/8 pt-1">
                    <Link
                      href={anchor("#courses")}
                      onClick={() => setActiveDropdown(null)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold text-[#5B3A9E] transition hover:bg-[#EDE7F8]/60"
                    >
                      <span>Explore All 7 Nursing Tracks</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* College Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("college")}
          >
            <button
              type="button"
              onClick={() =>
                setActiveDropdown(activeDropdown === "college" ? null : "college")
              }
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
                activeDropdown === "college"
                  ? "bg-[#14121D]/5 text-[#5B3A9E]"
                  : "text-[#14121D]/80 hover:bg-[#14121D]/5 hover:text-[#14121D]"
              }`}
            >
              College
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeDropdown === "college" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {activeDropdown === "college" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full mt-2 w-72 overflow-hidden rounded-2xl border border-[#14121D]/10 bg-white/95 p-2 shadow-2xl shadow-[#14121D]/10 backdrop-blur-xl"
                >
                  {[
                    {
                      href: anchor("#about"),
                      icon: BookOpen,
                      title: "About Our Mission",
                      desc: "We Dare To Care philosophy",
                    },
                    {
                      href: anchor("#accreditation"),
                      icon: ShieldCheck,
                      title: "Accreditations",
                      desc: "PNMC, DUHS & 8 clinical bodies",
                    },
                    {
                      href: anchor("#faculty"),
                      icon: Users,
                      title: "Faculty Mentors",
                      desc: "Senior clinicians & educators",
                    },
                    {
                      href: anchor("#location"),
                      icon: MapPin,
                      title: "Campus & Directions",
                      desc: "Medical District sanctuary",
                    },
                  ].map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setActiveDropdown(null)}
                      className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-[#FAF8F5]"
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDE7F8] text-[#5B3A9E]">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#14121D]">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#14121D]/55">{item.desc}</div>
                      </div>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* News & Events Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("chronicle")}
          >
            <button
              type="button"
              onClick={() =>
                setActiveDropdown(activeDropdown === "chronicle" ? null : "chronicle")
              }
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
                pathname.startsWith("/news") || pathname.startsWith("/events")
                  ? "bg-[#EDE7F8]/80 text-[#5B3A9E]"
                  : "text-[#14121D]/80 hover:bg-[#14121D]/5 hover:text-[#14121D]"
              }`}
            >
              News &amp; Events
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeDropdown === "chronicle" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {activeDropdown === "chronicle" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full mt-2 w-72 overflow-hidden rounded-2xl border border-[#14121D]/10 bg-white/95 p-2 shadow-2xl shadow-[#14121D]/10 backdrop-blur-xl"
                >
                  <Link
                    href="/news"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-[#FAF8F5]"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDE7F8] text-[#5B3A9E]">
                      <Newspaper className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#14121D]">
                        College News
                      </div>
                      <div className="text-xs text-[#14121D]/55">
                        The BCN Chronicle Gazette
                      </div>
                    </div>
                  </Link>
                  <Link
                    href="/events"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-[#FAF8F5]"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E5F4EE] text-[#1F7A5C]">
                      <CalendarDays className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#14121D]">
                        Campus Events
                      </div>
                      <div className="text-xs text-[#14121D]/55">
                        Past, Present &amp; Upcoming
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href={anchor("#admissions-counter")}
            className="rounded-full px-4 py-2 text-sm font-medium text-[#14121D]/80 transition hover:bg-[#14121D]/5 hover:text-[#14121D]"
          >
            Admissions
          </Link>
        </nav>

        <nav className="hidden items-center gap-0 xl:flex" aria-label="Main navigation">
          {dropdownMenus.map((menu) => (
            <div
              key={menu.key}
              className="relative"
              onMouseEnter={() => setActiveDropdown(menu.key)}
              onFocusCapture={() => setActiveDropdown(menu.key)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={activeDropdown === menu.key}
                onClick={() => setActiveDropdown(menu.key)}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-xs font-medium transition 2xl:px-3 2xl:text-sm ${
                  activeDropdown === menu.key
                    ? "bg-[#14121D]/5 text-[#5B3A9E]"
                    : "text-[#14121D]/80 hover:bg-[#14121D]/5 hover:text-[#14121D]"
                }`}
              >
                {menu.label}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    activeDropdown === menu.key ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {activeDropdown === menu.key && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className={`absolute top-full mt-2 overflow-hidden rounded-2xl border border-[#14121D]/10 bg-white/95 p-2 shadow-2xl shadow-[#14121D]/10 backdrop-blur-xl ${
                      menu.key === "courses"
                        ? "left-0 w-[880px] max-w-[calc(100vw-2rem)]"
                        : menu.key === "more"
                          ? "right-0 w-[620px] max-w-[calc(100vw-2rem)]"
                          : "left-0 w-72"
                    }`}
                  >
                    <div
                      className={`grid gap-2 ${
                        menu.key === "courses"
                          ? "grid-cols-4"
                          : menu.key === "more"
                            ? "grid-cols-3"
                            : "grid-cols-1"
                      }`}
                    >
                      {menu.groups.map((group) => {
                        const isShortGroup =
                          menu.key === "courses" && isShortCoursesMenuGroup(group);
                        const groupHref = normalizeMenuHref(group.href);
                        const sections = group.sections ?? [];
                        const splitTwoColumns =
                          sections.length >= 2 && (sections[0]?.items.length ?? 0) >= 5;

                        return (
                          <div
                            key={group.title}
                            className={`rounded-xl bg-[#FAF8F5]/70 p-2.5 ${
                              isShortGroup ? "col-span-2" : ""
                            }`}
                          >
                            {groupHref ? (
                              <Link
                                href={groupHref}
                                onClick={() => setActiveDropdown(null)}
                                className="mb-1 block rounded-lg px-2 py-2 text-sm font-semibold text-[#5B3A9E] transition hover:bg-[#EDE7F8]/70"
                              >
                                {group.title}
                              </Link>
                            ) : (
                              <p className="px-2 py-2 text-[10px] font-semibold tracking-[0.14em] text-[#14121D]/45 uppercase">
                                {group.title}
                              </p>
                            )}

                            {group.items.length > 0 && (
                              <div className="space-y-0.5">
                                {group.items.map((item) => (
                                  <MenuItemLink
                                    key={item.label}
                                    item={item}
                                    onClick={() => setActiveDropdown(null)}
                                    className="block rounded-lg px-2 py-2 text-xs leading-snug font-medium text-[#14121D]/80 transition hover:bg-white hover:text-[#5B3A9E]"
                                  />
                                ))}
                              </div>
                            )}

                            {sections.length > 0 && (
                              <div className="mt-1 grid grid-cols-2 gap-x-3 gap-y-2">
                                {splitTwoColumns ? (
                                  <>
                                    <div className="space-y-0.5">
                                      <p className="px-2 py-1 text-[10px] font-semibold tracking-wide text-[#14121D]/45 uppercase">
                                        {sections[0].title}
                                      </p>
                                      {sections[0].items.map((item) => (
                                        <MenuItemLink
                                          key={item.label}
                                          item={item}
                                          onClick={() => setActiveDropdown(null)}
                                          className="block rounded-lg px-2 py-1.5 text-xs leading-snug font-medium text-[#14121D]/80 transition hover:bg-white hover:text-[#5B3A9E]"
                                        />
                                      ))}
                                    </div>
                                    <div className="space-y-3">
                                      {sections.slice(1).map((section) => (
                                        <div key={section.title} className="space-y-0.5">
                                          <p className="px-2 py-1 text-[10px] font-semibold tracking-wide text-[#14121D]/45 uppercase">
                                            {section.title}
                                          </p>
                                          {section.items.map((item) => (
                                            <MenuItemLink
                                              key={item.label}
                                              item={item}
                                              onClick={() => setActiveDropdown(null)}
                                              className="block rounded-lg px-2 py-1.5 text-xs leading-snug font-medium text-[#14121D]/80 transition hover:bg-white hover:text-[#5B3A9E]"
                                            />
                                          ))}
                                        </div>
                                      ))}
                                    </div>
                                  </>
                                ) : (
                                  sections.map((section) => (
                                    <div key={section.title} className="space-y-0.5">
                                      <p className="px-2 py-1 text-[10px] font-semibold tracking-wide text-[#14121D]/45 uppercase">
                                        {section.title}
                                      </p>
                                      {section.items.map((item) => (
                                        <MenuItemLink
                                          key={item.label}
                                          item={item}
                                          onClick={() => setActiveDropdown(null)}
                                          className="block rounded-lg px-2 py-1.5 text-xs leading-snug font-medium text-[#14121D]/80 transition hover:bg-white hover:text-[#5B3A9E]"
                                        />
                                      ))}
                                    </div>
                                  ))
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          {directLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setActiveDropdown(null)}
              className="rounded-full px-2.5 py-2 text-xs font-medium text-[#14121D]/80 transition hover:bg-[#14121D]/5 hover:text-[#14121D] 2xl:px-3 2xl:text-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openApplyModal()}
            className="hidden items-center gap-2 rounded-full bg-[#B4233B] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#B4233B]/20 transition-all hover:bg-[#8F1D32] hover:shadow-[#B4233B]/30 sm:inline-flex"
          >
            <GraduationCap className="h-4 w-4 text-white" />
            Contact Admissions
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#14121D]/12 bg-white text-[#14121D] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#14121D]/8 bg-[#FAF8F5] xl:hidden"
          >
            <div className="space-y-1 px-4 py-5">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-[#14121D] transition hover:bg-[#14121D]/5"
              >
                Home
              </Link>
              {dropdownMenus.map((menu) => (
                <details key={menu.key} className="group/course-menu rounded-xl">
                  <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-[#14121D] transition hover:bg-[#14121D]/5">
                    {menu.label}
                    <ChevronDown className="h-4 w-4 transition-transform group-open/course-menu:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="space-y-3 px-4 pt-1 pb-3">
                    {menu.groups.map((group) => (
                      <div key={group.title}>
                        {group.href ? (
                          <Link
                            href={group.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-2 py-2 text-sm font-semibold text-[#5B3A9E]"
                          >
                            {group.title}
                          </Link>
                        ) : (
                          <p className="px-2 py-2 text-xs font-semibold tracking-wide text-[#14121D]/50 uppercase">
                            {group.title}
                          </p>
                        )}
                        {group.items.map((item) => (
                          <MenuItemLink
                            key={item.label}
                            item={item}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-2 py-2 text-sm text-[#14121D]/80 transition hover:bg-white hover:text-[#5B3A9E]"
                          />
                        ))}
                        {group.sections?.map((section) => (
                          <details key={section.title} className="group/course-duration mt-1 rounded-lg bg-[#FAF8F5]/70">
                            <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-[#14121D]/70">
                              {section.title}
                              <ChevronDown
                                className="h-3.5 w-3.5 shrink-0 transition-transform group-open/course-duration:rotate-180"
                                aria-hidden="true"
                              />
                            </summary>
                            <div className="grid grid-cols-1 gap-x-1 px-1 pb-1 sm:grid-cols-2">
                              {section.items.map((item) => (
                                <MenuItemLink
                                  key={item.label}
                                  item={item}
                                  onClick={() => setMobileOpen(false)}
                                  className="block rounded-lg px-2 py-2 text-xs leading-snug text-[#14121D]/80 transition hover:bg-white hover:text-[#5B3A9E]"
                                />
                              ))}
                            </div>
                          </details>
                        ))}
                      </div>
                    ))}
                  </div>
                </details>
              ))}
              {directLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-[#14121D] transition hover:bg-[#14121D]/5"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openApplyModal();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B4233B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8F1D32]"
                >
                  <GraduationCap className="h-4 w-4 text-white" />
                  Ask About Courses
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
