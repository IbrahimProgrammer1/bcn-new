"use client";

import React, { createContext, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, ArrowRight, GraduationCap, Calendar, Sparkles } from "lucide-react";
import { PROGRAMS, SITE_INFO } from "@/data/college";

interface ApplyModalContextValue {
  openApplyModal: (programCode?: string) => void;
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
  const [selectedProgram, setSelectedProgram] = useState("GBSN");
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [intake, setIntake] = useState("Spring 2027");

  const openApplyModal = (programCode?: string) => {
    if (programCode) setSelectedProgram(programCode);
    setSubmitted(false);
    setIsOpen(true);
  };

  const closeApplyModal = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-[#14121D]/10 bg-[#FAF8F5] shadow-2xl"
            >
              {/* Top Accent Band */}
              <div className="relative bg-[#151126] px-6 py-6 text-[#FAF9FC] sm:px-8">
                <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-40" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#6BC3F5]/40 bg-[#1D82C6]/20 px-3 py-1 text-[11px] font-medium tracking-wider text-[#6BC3F5] uppercase">
                      <Sparkles className="h-3 w-3" />
                      Priority Admissions · Cutoff {SITE_INFO.priorityDeadline}
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-medium tracking-tight sm:text-3xl">
                      Begin Your Nursing Application
                    </h3>
                    <p className="mt-1 text-sm text-[#FAF8F5]/70">
                      Reserve your entrance interview slot and request a full program syllabus.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeApplyModal}
                    aria-label="Close application dialog"
                    className="rounded-full border border-white/15 bg-white/5 p-2 text-white/75 transition hover:bg-white/15 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-6 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E5F4EE] text-[#1F7A5C]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h4 className="mt-4 font-display text-2xl text-[#14121D]">
                      Inquiry Received, {fullName || "Future Nurse"}
                    </h4>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#14121D]/70">
                      Our Admissions Desk has reserved your priority review for the{" "}
                      <span className="font-semibold text-[#5B3A9E]">{selectedProgram}</span>{" "}
                      track ({intake}). We will send your syllabus and interview schedule to{" "}
                      <span className="font-medium text-[#14121D]">{email}</span> within 24 hours.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={closeApplyModal}
                        className="inline-flex items-center gap-2 rounded-full bg-[#14121D] px-6 py-2.5 text-sm font-medium text-[#FAF8F5] transition hover:bg-[#5B3A9E]"
                      >
                        Return to Campus Portal
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#14121D]/70 uppercase">
                          Full Name
                        </label>
                        <input
                          required
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g., Ayesha Siddiqui"
                          className="w-full rounded-xl border border-[#14121D]/15 bg-white px-4 py-2.5 text-sm text-[#14121D] outline-none transition focus:border-[#5B3A9E] focus:ring-2 focus:ring-[#5B3A9E]/15"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#14121D]/70 uppercase">
                          Email Address
                        </label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-[#14121D]/15 bg-white px-4 py-2.5 text-sm text-[#14121D] outline-none transition focus:border-[#5B3A9E] focus:ring-2 focus:ring-[#5B3A9E]/15"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#14121D]/70 uppercase">
                          Phone Number
                        </label>
                        <input
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 000-0000"
                          className="w-full rounded-xl border border-[#14121D]/15 bg-white px-4 py-2.5 text-sm text-[#14121D] outline-none transition focus:border-[#5B3A9E] focus:ring-2 focus:ring-[#5B3A9E]/15"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#14121D]/70 uppercase">
                          Preferred Intake
                        </label>
                        <div className="relative">
                          <select
                            value={intake}
                            onChange={(e) => setIntake(e.target.value)}
                            className="w-full appearance-none rounded-xl border border-[#14121D]/15 bg-white px-4 py-2.5 text-sm text-[#14121D] outline-none transition focus:border-[#5B3A9E] focus:ring-2 focus:ring-[#5B3A9E]/15"
                          >
                            <option value="Spring 2027">Spring 2027 (Seats Open)</option>
                            <option value="Fall 2027">Fall 2027 (Open)</option>
                          </select>
                          <Calendar className="pointer-events-none absolute right-3.5 top-3 h-4 w-4 text-[#14121D]/40" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#14121D]/70 uppercase">
                        Nursing Program Track
                      </label>
                      <div className="relative">
                        <select
                          value={selectedProgram}
                          onChange={(e) => setSelectedProgram(e.target.value)}
                          className="w-full appearance-none rounded-xl border border-[#14121D]/15 bg-white px-4 py-2.5 text-sm text-[#14121D] outline-none transition focus:border-[#5B3A9E] focus:ring-2 focus:ring-[#5B3A9E]/15"
                        >
                          {PROGRAMS.map((p) => (
                            <option key={p.id} value={p.code}>
                              {p.code} — {p.name} ({p.duration})
                            </option>
                          ))}
                        </select>
                        <GraduationCap className="pointer-events-none absolute right-3.5 top-3 h-4 w-4 text-[#14121D]/40" />
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-[#14121D]/55">
                        No application fee required for initial advisor review.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B4233B] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#B4233B]/20 transition hover:bg-[#8F1D32]"
                      >
                        Submit Inquiry
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ApplyModalContext.Provider>
  );
}
