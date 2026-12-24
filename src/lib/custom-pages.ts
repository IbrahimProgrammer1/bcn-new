import type { SiteContent, SiteContentRecord } from "@/lib/site-content";

export type CustomPageData = Record<string, unknown>;
export type CustomPageRecord = SiteContentRecord<CustomPageData>;

export function getCustomPages(content: SiteContent): CustomPageRecord[] {
  return (content.custom_pages ?? []).filter((page) => page.slug !== "__managed");
}

export function getDirectoryPages(content: SiteContent): CustomPageRecord[] {
  return getCustomPages(content).filter(
    (page) => page.content.showInDirectory !== false
  );
}

export function contentText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function safePageHref(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const href = value.trim();
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  if (href.startsWith("#")) return href;

  try {
    const url = new URL(href);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function safeVideoEmbed(value: unknown): string | null {
  if (typeof value !== "string") return null;

  try {
    const url = new URL(value.trim());
    const host = url.hostname.toLowerCase();
    const youtubeHosts = new Set([
      "youtube.com",
      "www.youtube.com",
      "m.youtube.com",
      "youtube-nocookie.com",
      "www.youtube-nocookie.com",
      "youtu.be",
    ]);

    if (youtubeHosts.has(host)) {
      const videoId = host === "youtu.be"
        ? url.pathname.split("/").filter(Boolean)[0]
        : url.searchParams.get("v") ?? url.pathname.match(/\/(?:embed|shorts)\/([^/]+)/)?.[1];

      return videoId && /^[A-Za-z0-9_-]{11}$/.test(videoId)
        ? `https://www.youtube-nocookie.com/embed/${videoId}`
        : null;
    }

    if (["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(host)) {
      const videoId = url.pathname.split("/").filter(Boolean).find((part) => /^\d+$/.test(part));
      return videoId ? `https://player.vimeo.com/video/${videoId}` : null;
    }
  } catch {
    return null;
  }

  return null;
}