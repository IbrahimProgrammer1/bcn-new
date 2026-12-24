"use client";

import React, { useState } from "react";
import { FACULTY } from "@/data/college";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

const FACULTY_ACCENTS = ["#E7D7D1", "#D8E4E4", "#E8E2D6", "#DED7E8"];

const DEFAULT_FACULTY_CARDS = [
  ...FACULTY.slice(0, 3).map((member, index) => ({
    ...member,
    accent: FACULTY_ACCENTS[index],
  })),
  {
    id: "faculty-placeholder",
    name: "Faculty Member 04",
    role: "Temporary profile · Replace before launch",
    image: FACULTY[1].image,
    accent: FACULTY_ACCENTS[3],
  },
];

export default function FacultySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const facultyMembers = useCmsItems("faculty", DEFAULT_FACULTY_CARDS);
  const facultyCards = facultyMembers.map((member, index) => ({
    ...member,
    accent: member.accent ?? FACULTY_ACCENTS[index % FACULTY_ACCENTS.length],
  }));
  const settings = useCmsSettings("faculty", {
    heading: "British College of Nursing Faculty",
  });

  return (
    <section id="faculty" className="bg-[#FAFAFA] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center font-display text-4xl font-medium tracking-tight text-[#151126] sm:text-5xl">
          {settings.heading}
        </h2>

        <div className="mx-auto max-w-2xl">
          <div
            role="group"
            aria-label="Faculty profiles"
            onPointerLeave={(event) => {
              if (event.pointerType !== "touch") setActiveIndex(0);
            }}
            className="-mx-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:overflow-visible sm:px-0"
          >
            <div className="flex h-[380px] min-w-[520px] gap-4 sm:min-w-0">
              {facultyCards.map((member, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={member.id}
                    type="button"
                    onPointerEnter={(event) => {
                      if (event.pointerType !== "touch") setActiveIndex(index);
                    }}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    onTransitionEnd={(event) => {
                      if (
                        isActive &&
                        event.propertyName === "flex-grow" &&
                        window.matchMedia("(max-width: 639px)").matches
                      ) {
                        event.currentTarget.scrollIntoView({
                          behavior: "smooth",
                          block: "nearest",
                          inline: "center",
                        });
                      }
                    }}
                    aria-label={`${member.name}, ${member.role}`}
                    aria-expanded={isActive}
                    className={`relative h-[380px] min-w-0 overflow-hidden rounded-[44px] p-1 transition-[flex-grow] duration-[550ms] ease-[cubic-bezier(0.25,1,0.5,1)] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B3391] ${
                      isActive
                        ? "flex-[2.5_1_0%]"
                        : "flex-[1_1_0%]"
                    }`}
                    style={{ backgroundColor: member.accent }}
                  >
                    <div className="absolute inset-1 overflow-hidden rounded-[inherit]">
                      <img
                        src={member.image}
                        alt=""
                        loading={index < 2 ? "eager" : "lazy"}
                        className="h-full w-full object-cover object-top"
                      />
                      <div
                        aria-hidden="true"
                        className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition-opacity duration-[550ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-10 mix-blend-multiply"
                        style={{ backgroundColor: member.accent }}
                      />
                      <div
                        aria-hidden={!isActive}
                        className={`absolute inset-x-2 bottom-7 text-center text-white transition-opacity duration-[550ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <span className="block font-display text-lg font-semibold leading-tight sm:text-xl">
                          {member.name}
                        </span>
                        <span className="mt-1 block text-xs font-medium leading-snug text-white/90 sm:text-sm">
                          {member.role}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-[#151126]/50 sm:hidden">
            Swipe to browse, then tap a card to expand.
          </p>
        </div>
      </div>
    </section>
  );
}
