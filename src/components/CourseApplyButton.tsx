"use client";

import React from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useApplyModal } from "@/components/ApplyModalProvider";

export default function CourseApplyButton({
  programLabel,
  buttonText = "Inquire About This Course",
  variant = "primary",
}: {
  programLabel: string;
  buttonText?: string;
  variant?: "primary" | "inline";
}) {
  const { openApplyModal } = useApplyModal();

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={() => openApplyModal(programLabel)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B3391] transition hover:text-[#B4233B]"
      >
        {buttonText}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => openApplyModal(programLabel)}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B4233B] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#B4233B]/20 transition hover:bg-[#8F1D32]"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {buttonText}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
