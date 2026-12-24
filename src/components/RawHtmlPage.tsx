"use client";

import { useEffect, useRef } from "react";

export default function RawHtmlPage({ body, scripts }: { body: string; scripts: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    // execute scripts after render
    const scriptEl = document.createElement("script");
    scriptEl.textContent = scripts;
    document.body.appendChild(scriptEl);
    return () => {
      scriptEl.remove();
    };
  }, [scripts]);
  return <div ref={ref} dangerouslySetInnerHTML={{ __html: body }} />;
}
