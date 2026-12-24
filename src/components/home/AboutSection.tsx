"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Heart, Target, UsersRound } from "lucide-react";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

const PRINCIPLE_ICONS = [Target, Heart, UsersRound];

const DEFAULT_PRINCIPLES = [
  {
    number: "01",
    title: "Rigour & Precision",
    description: "High-fidelity simulation training, evidence-based practice.",
    Icon: Target,
  },
  {
    number: "02",
    title: "Human Empathy",
    description: "Patient-first clinical care and bedside presence.",
    Icon: Heart,
  },
  {
    number: "03",
    title: "Lifelong Mentorship",
    description: "Small-cohort learning guided by active nurse practitioners.",
    Icon: UsersRound,
  },
];

const DEFAULT_FACTS = [
  {
    value: "12 : 1",
    label: "Student-to-Faculty Ratio",
    detail: "Personalized, unhurried bedside mentorship from day one.",
  },
  {
    value: "98.4%",
    label: "First-Attempt NCLEX Pass Rate",
    detail: "A proven standard of academic and clinical excellence.",
  },
  {
    value: "14+",
    label: "Affiliated Teaching Hospitals",
    detail: "Clinical rotations across leading healthcare networks.",
  },
  {
    value: "100%",
    label: "Clinical Simulation Immersion",
    detail: "High-fidelity simulation wards and community outreach clinics.",
  },
];

export default function AboutSection() {
  const content = useCmsSettings("about", {
    badge: "About British College of Nursing",
    heading: "Where quiet rigor meets",
    highlightedHeading: "human care.",
    description:
      "Guided by our founding conviction that great healthcare begins with unhurried mentorship, British College of Nursing pairs diagnostic precision with steady, patient-centered empathy. In our sunlit simulation wards and teaching hospitals, we prepare the next generation of nursing leaders, clinical experts, and community caregivers.",
    mainImage: "/stitch/british_college_of_nursing/images/image_2.png",
    secondaryImage: "/stitch/british_college_of_nursing/images/image_1.png",
    heritageBadge: "EST. 1922",
    heritageText: "A century of nursing leadership",
    quote: "Great healthcare begins with unhurried mentorship.",
    quoteAttribution: "— BCN Founding Principle",
    primaryButton: "Explore Our Heritage",
    secondaryButton: "Meet Our Faculty",
  });
  const principles = useCmsItems("about_principles", DEFAULT_PRINCIPLES).map(
    (principle, index) => ({
      ...principle,
      Icon: principle.Icon ?? PRINCIPLE_ICONS[index % PRINCIPLE_ICONS.length],
    })
  );
  const facts = useCmsItems("about_badges", DEFAULT_FACTS);

  return (
    <section
      id="about"
      aria-label="About British College of Nursing"
      className="relative overflow-hidden bg-[#F8F6FA] py-16 text-[#151126] sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-[#EEE8F5] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#3E1F6B] uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#8A5CC2]" />
            {content.badge}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 max-w-2xl font-display text-[2.75rem] leading-[1.05] font-semibold tracking-[-0.035em] text-[#151126] sm:text-5xl xl:text-[3.5rem]"
          >
            {content.heading}{" "}
            <span className="italic text-[#4B2378]">{content.highlightedHeading}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mt-5 max-w-2xl text-[15px] leading-[1.65] text-[#151126]/75 sm:text-base"
          >
            {content.description}
          </motion.p>

          <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {principles.map(({ number, title, description, Icon }) => (
              <article
                key={number}
                className="rounded-xl border border-[#5B3391]/15 bg-white/75 px-3.5 py-3.5 shadow-[0_3px_14px_rgba(34,20,52,0.035)] sm:px-3"
              >
                <div className="flex items-center gap-2 text-[#7650A0]">
                  <Icon aria-hidden="true" className="h-4.5 w-4.5" />
                  <span className="font-mono text-[11px] font-semibold">{number}</span>
                </div>
                <h3 className="mt-2.5 text-[13px] font-semibold text-[#151126]">
                  {title}
                </h3>
                <p className="mt-1 text-[11px] leading-[1.45] text-[#151126]/70">
                  {description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {facts.map((fact) => (
              <article
                key={fact.label}
                className="rounded-xl border border-[#DAD3E3] bg-white/65 px-4 py-3.5"
              >
                <p className="font-display text-[27px] leading-none font-semibold text-[#4B2378]">
                  {fact.value}
                </p>
                <h3 className="mt-1.5 text-[12px] font-semibold leading-snug text-[#151126] sm:text-[13px]">
                  {fact.label}
                </h3>
                <p className="mt-1 text-[11px] leading-snug text-[#151126]/70">
                  {fact.detail}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#courses"
              className="group inline-flex items-center gap-2 rounded-full bg-[#4B2378] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#3E1F6B] sm:text-sm"
            >
              {content.primaryButton}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#faculty"
              className="inline-flex items-center gap-2 rounded-full border border-[#5B3391]/25 bg-transparent px-5 py-3 text-xs font-semibold text-[#3E1F6B] transition hover:bg-[#EEE8F5] sm:text-sm"
            >
              {content.secondaryButton}
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="relative mx-auto h-[450px] w-full max-w-[490px] sm:h-[530px] lg:h-[570px]"
        >
          <div className="absolute top-6 right-[7%] h-[76%] w-[84%] overflow-hidden rounded-[1.35rem] border-[5px] border-white bg-white shadow-[0_20px_50px_rgba(31,20,43,0.12)]">
            <img
              src={content.mainImage}
              alt="Nursing students practicing patient care in a simulation ward"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute top-0 right-0 z-10 flex items-center gap-3 rounded-xl border border-[#D7CDE2] bg-white/95 px-3.5 py-3 shadow-[0_8px_24px_rgba(31,20,43,0.12)] sm:px-4">
            <Award aria-hidden="true" className="h-7 w-7 shrink-0 text-[#7650A0]" />
            <div>
              <p className="font-mono text-[11px] font-semibold text-[#4B2378]">{content.heritageBadge}</p>
              <p className="mt-0.5 text-[10px] text-[#151126]/75 sm:text-[11px]">
                {content.heritageText}
              </p>
            </div>
          </div>

          <div className="absolute right-0 bottom-3 z-20 h-[34%] w-[57%] overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-[0_14px_30px_rgba(31,20,43,0.16)]">
            <img
              src={content.secondaryImage}
              alt="Nursing students walking together outside the health sciences center"
              className="h-full w-full object-cover"
            />
          </div>

          <blockquote className="absolute bottom-5 left-0 z-30 max-w-[215px] rounded-lg border-l-[3px] border-[#4B2378] bg-white/95 px-3 py-2 shadow-[0_10px_24px_rgba(31,20,43,0.14)] backdrop-blur-sm">
            <p className="font-display text-xs leading-snug font-medium italic text-[#151126] sm:text-[13px]">
              &ldquo;{content.quote}&rdquo;
            </p>
            <footer className="mt-1 font-mono text-[9.5px] tracking-wide text-[#151126]/65">
              {content.quoteAttribution}
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
