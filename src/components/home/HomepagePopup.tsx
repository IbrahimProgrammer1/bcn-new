"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { useCmsItems } from "@/lib/site-content";

type HomepagePopupContent = {
  image: string;
  headline?: string;
  description?: string;
  buttonLabel?: string;
  buttonUrl?: string;
  title?: string;
};

export default function HomepagePopup() {
  const popups = useCmsItems<HomepagePopupContent>("homepage_popup", []);
  const popup = popups.find(
    (item) => typeof item.image === "string" && item.image.trim() !== ""
  );
  const [isDismissed, setIsDismissed] = useState(false);

  return (
    <AnimatePresence>
      {popup && !isDismissed && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#151126]/75 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsDismissed(true)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={popup.headline || popup.title || "College announcement"}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsDismissed(true)}
              aria-label="Close announcement"
              className="absolute right-3 top-3 z-10 rounded-full border border-white/30 bg-[#151126]/75 p-2 text-white transition hover:bg-[#151126]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="relative h-[min(72vh,700px)] w-full">
              <Image
                src={popup.image}
                alt={popup.headline || popup.title || "British College of Nursing announcement"}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                unoptimized
                className="object-contain"
              />
            </div>
            {(popup.headline || popup.description || (popup.buttonLabel && popup.buttonUrl)) && (
              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div>
                  {popup.headline && (
                    <h2 className="font-display text-xl font-semibold text-[#151126] sm:text-2xl">
                      {popup.headline}
                    </h2>
                  )}
                  {popup.description && (
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#151126]/65">
                      {popup.description}
                    </p>
                  )}
                </div>
                {popup.buttonLabel && popup.buttonUrl && (
                  <a
                    href={popup.buttonUrl}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#B4233B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8F1D32]"
                  >
                    {popup.buttonLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}