import React, { Suspense } from "react";
import { connection } from "next/server";
import { ApplyModalProvider } from "./ApplyModalProvider";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { getSiteContent } from "@/lib/site-content-api";
import { SiteContentProvider, type SiteContent } from "@/lib/site-content";

function SiteFrame({
  children,
  content,
}: {
  children: React.ReactNode;
  content: SiteContent;
}) {
  return (
    <SiteContentProvider content={content}>
      <ApplyModalProvider>
        <div id="top" className="flex min-h-screen flex-col">
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <main className="flex-1 pt-[74px]">{children}</main>
          <Footer />
        </div>
      </ApplyModalProvider>
    </SiteContentProvider>
  );
}

async function LiveSiteFrame({ children }: { children: React.ReactNode }) {
  await connection();
  const content = await getSiteContent();

  return (
    <SiteFrame content={content}>{children}</SiteFrame>
  );
}

export default function SiteShell({
  children,
  content,
}: {
  children: React.ReactNode;
  content?: SiteContent;
}) {
  if (content) return <SiteFrame content={content}>{children}</SiteFrame>;

  return (
    <Suspense fallback={<SiteFrame content={{}}>{children}</SiteFrame>}>
      <LiveSiteFrame>{children}</LiveSiteFrame>
    </Suspense>
  );
}
