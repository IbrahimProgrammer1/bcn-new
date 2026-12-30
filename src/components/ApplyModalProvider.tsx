"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, MessageCircle, X } from "lucide-react";
import { SITE_INFO } from "@/data/college";

interface ApplyModalContextValue {
  openApplyModal: (programLabel?: string) => void;
  closeApplyModal: () => void;
}

const ApplyModalContext = createContext<ApplyModalContextValue>({
  openApplyModal: () => {},
  closeApplyModal: () => {},
});

export function useApplyModal() {
  return useContext(ApplyModalContext);
}

export function ApplyModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState("");

  const openApplyModal = (programLabel?: string) => {
    setSelectedProgram(programLabel ?? "");
    setIsOpen(true);
  };

  const closeApplyModal = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const whatsappNumbers = [
    SITE_INFO.phone,
    SITE_INFO.whatsappNumber2,
    SITE_INFO.whatsappNumber3,
  ].filter((number): number is string => typeof number === "string" && number.trim() !== "");

  return (
    <ApplyModalContext.Provider value={{ openApplyModal, closeApplyModal }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeApplyModal}
              className="absolute inset-0 bg-[#14121D]/70 backdrop-blur-md"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="inquiry-dialog-title"
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-[#14121D]/10 bg-[#FAF8F5] shadow-2xl"
            >
              <div className="relative bg-[#151126] px-6 py-6 text-[#FAF9FC] sm:px-8">
                <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-40" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#6BC3F5]/40 bg-[#1D82C6]/20 px-3 py-1 text-[11px] font-medium tracking-wider text-[#6BC3F5] uppercase">
                      <MessageCircle className="h-3 w-3" aria-hidden="true" />
                      Enrollment & Course Information
                    </div>
                    <h2 id="inquiry-dialog-title" className="mt-3 font-display text-2xl font-medium tracking-tight sm:text-3xl">
                      {selectedProgram ? `Interested in ${selectedProgram}?` : "Talk to our admissions team"}
                    </h2>
                    <p className="mt-1 text-sm text-[#FAF8F5]/70">
                      Choose a WhatsApp number to ask about enrollment, fees, or course details.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeApplyModal}
                    aria-label="Close inquiry dialog"
                    className="rounded-full border border-white/15 bg-white/5 p-2 text-white/75 transition hover:bg-white/15 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-3 p-6 sm:p-8">
                {whatsappNumbers.map((number, index) => {
                  const digits = number.replace(/\D/g, "");
                  const message = selectedProgram
                    ? `Hello, I am interested in ${selectedProgram}. Please share more information.`
                    : "Hello, I would like information about enrollment and nursing courses.";

                  return (
                    <a
                      key={number}
                      href={`https://wa.me/${digits}?text=${encodeURIComponent(message)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-[#13854E]/15 bg-[#EAF7EF] p-4 text-[#151126] transition hover:border-[#13854E]/40 hover:bg-[#DFF3E7]"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#13854E] text-white">
                          <MessageCircle className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-xs font-semibold tracking-wide text-[#13854E] uppercase">
                            WhatsApp Admissions {index + 1}
                          </span>
                          <span className="mt-0.5 block truncate text-sm font-semibold sm:text-base">
                            {number}
                          </span>
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#13854E] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                  );
                })}

                <a
                  href={`mailto:${SITE_INFO.email}?subject=${encodeURIComponent(`Course inquiry${selectedProgram ? `: ${selectedProgram}` : ""}`)}`}
                  className="flex items-center gap-3 rounded-2xl border border-[#151126]/10 bg-white p-4 text-sm font-medium text-[#151126]/75 transition hover:border-[#5B3391]/35 hover:text-[#5B3391]"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#5B3391]" aria-hidden="true" />
                  Email admissions at {SITE_INFO.email}
                </a>
                <p className="pt-1 text-center text-xs text-[#151126]/45">
                  WhatsApp will open with a message about {selectedProgram || "course enrollment"}.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ApplyModalContext.Provider>
  );
}
