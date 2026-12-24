"use client";

import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import AboutSection from "./AboutSection";

export default function AboutReplacer() {
  useEffect(() => {
    const original = document.querySelector("#about");
    if (!original || !original.parentNode) return;
    const container = document.createElement("div");
    original.parentNode.insertBefore(container, original);
    (original as HTMLElement).style.display = "none";
    const root = createRoot(container);
    root.render(<AboutSection />);
    return () => {
      root.unmount();
      container.remove();
    };
  }, []);
  return null;
}
