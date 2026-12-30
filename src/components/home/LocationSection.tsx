"use client";

import React, { useState } from "react";
import { TrainFront, Building2, Car, Clock } from "lucide-react";
import { CAMPUS_LANDMARKS, SITE_INFO } from "@/data/college";
import { useApplyModal } from "@/components/ApplyModalProvider";
import { useCmsItems, useCmsSettings } from "@/lib/site-content";

const landmarkIcons = [TrainFront, Building2, Car];

export default function LocationSection() {
  const [selectedLandmark, setSelectedLandmark] = useState(0);
  const { openApplyModal } = useApplyModal();
  const landmarks = useCmsItems("location", CAMPUS_LANDMARKS);
  const siteInfo = useCmsSettings("site", SITE_INFO);
  const settings = useCmsSettings("location", {
    eyebrow: "Campus & Directions",
    heading: "Find Us in the",
    highlightedHeading: "Medical District",
    description:
      "Located in the heart of the Medical District, steps away from our affiliated teaching hospitals and Nightingale Metro Station.",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d226.15226795453003!2d66.9683985!3d24.917203!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb315eddc92fa4f%3A0xd3fc425a6db1a41f!2sBritish%20college%20of%20nursing%20official!5e0!3m2!1sen!2s!4v1797937839070!5m2!1sen!2s",
    mapTitle: "Map showing British College of Nursing",
    tourButtonLabel: "Ask About a Campus Tour",
  });

  return (
    <section
      id="location"
      className="relative border-t border-[#151126]/8 bg-[#F2EFF8]/70 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#5B3391] uppercase">
            {settings.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#151126] sm:text-5xl">
            {settings.heading}{" "}
            <span className="italic text-[#5B3391]">{settings.highlightedHeading}</span>
          </h2>
          {settings.description?.trim() && (
            <p className="mt-4 text-base leading-relaxed text-[#151126]/68">
              {settings.description}
            </p>
          )}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Google Maps Location */}
          <div
            className={`overflow-hidden rounded-3xl border border-[#151126]/10 bg-white shadow-xl ${
              landmarks.length > 0 ? "lg:col-span-7" : "lg:col-span-12"
            }`}
          >
            <iframe
              title={settings.mapTitle || "Map showing British College of Nursing"}
              src={settings.mapEmbedUrl}
              className="block h-[360px] w-full sm:h-[450px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <div className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#151126]">
                    {siteInfo.name}
                  </h3>
                  {siteInfo.address?.trim() && (
                    <p className="mt-1 text-sm text-[#151126]/65">
                      {siteInfo.address}
                    </p>
                  )}
                  {siteInfo.hours?.trim() && (
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#13854E]">
                      <Clock className="h-3.5 w-3.5" />
                      Admissions {siteInfo.hours}
                    </div>
                  )}
                </div>
                {settings.tourButtonLabel?.trim() && (
                  <button
                    type="button"
                    onClick={() => openApplyModal("Campus tour")}
                    className="shrink-0 rounded-full bg-[#B4233B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#8F1D32]"
                  >
                    {settings.tourButtonLabel}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Landmarks */}
          {landmarks.length > 0 && (
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="space-y-4">
                {landmarks.map((item, idx) => {
                  const Icon = landmarkIcons[idx % landmarkIcons.length];
                  const isSelected = idx === selectedLandmark;
                  const hasDetail = Boolean(item.detail?.trim());
                  const hasDistance = Boolean(item.distance?.trim());

                  return (
                    <button
                      key={item.id || `landmark-${idx}`}
                      type="button"
                      onClick={() => setSelectedLandmark(idx)}
                      className={`w-full rounded-2xl border p-6 text-left transition-all ${
                        isSelected
                          ? "border-[#5B3391]/35 bg-white shadow-lg shadow-[#151126]/[0.05]"
                          : "border-[#151126]/10 bg-white/60 hover:bg-white"
                      }`}
                    >
                      <div
                        className={`flex gap-4 ${
                          hasDetail ? "items-start" : "items-center"
                        }`}
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${
                            isSelected
                              ? "bg-[#5B3391] text-white"
                              : "bg-[#EDE7F7] text-[#5B3391]"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          {hasDistance && (
                            <div className="font-mono text-[11px] font-semibold tracking-wider text-[#13854E] uppercase">
                              {item.distance}
                            </div>
                          )}
                          <h3
                            className={`${
                              hasDistance ? "mt-1 " : ""
                            }font-display text-xl font-medium text-[#151126]`}
                          >
                            {item.name}
                          </h3>
                          {hasDetail && (
                            <p className="mt-1.5 text-sm leading-relaxed text-[#151126]/65">
                              {item.detail}
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
