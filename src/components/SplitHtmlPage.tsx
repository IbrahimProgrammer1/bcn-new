"use client";

import { useEffect, useRef } from "react";
import { ReactNode } from "react";

export default function SplitHtmlPage({
  before,
  middle,
  after,
  scripts,
}: {
  before: string;
  middle: ReactNode;
  after: string;
  scripts: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const scriptEl = document.createElement("script");
    scriptEl.textContent = scripts;
    document.body.appendChild(scriptEl);
    return () => scriptEl.remove();
  }, [scripts]);
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: before }} />
      {middle}
      <div dangerouslySetInnerHTML={{ __html: after }} />
    </>
  );
}
