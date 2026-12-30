import type { SiteContent, SiteContentRecord } from "@/lib/site-content";

export type CustomPageData = Record<string, unknown>;
export type CustomPageRecord = SiteContentRecord<CustomPageData>;

export interface CourseHighlight {
  title: string;
  description?: string;
}

export interface ParsedCourseMeta {
  code: string;
  duration: string;
  track: string;
  clinicalFocus: string;
  leadSummary: string;
  highlights: CourseHighlight[];
}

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

export function inferCourseDuration(title: string, explicitDuration?: string): string {
  if (explicitDuration && explicitDuration.trim()) return explicitDuration.trim();
  const lower = title.toLowerCase();
  if (lower.includes("six-month") || lower.includes("6-month") || lower.includes("6 month")) {
    return "6-Month Certificate";
  }
  if (lower.includes("18-month") || lower.includes("18 month")) {
    return "18-Month Diploma";
  }
  if (lower.includes("two-year") || lower.includes("2-year") || lower.includes("2 year")) {
    return "2-Year Diploma";
  }
  if (lower.includes("one-year") || lower.includes("one year") || lower.includes("1-year") || lower.includes("1 year")) {
    return "1-Year Certification";
  }
  return "Allied Health Program";
}

export function inferCourseTrack(title: string, explicitTrack?: string): string {
  if (explicitTrack && explicitTrack.trim()) return explicitTrack.trim();
  const lower = title.toLowerCase();
  if (lower.includes("ultrasound")) return "Ultrasound Courses";
  if (lower.includes("two-year") || lower.includes("2-year") || lower.includes("diploma in")) {
    return "2 Years Technician Certification";
  }
  return "One Year Technician Certification";
}

export function inferCourseCode(title: string, explicitCode?: string): string {
  if (explicitCode && explicitCode.trim()) return explicitCode.trim();
  const paren = title.match(/\(([A-Z]{2,6})\)/);
  if (paren?.[1]) return paren[1];
  const words = title
    .replace(/^(one|two|six|18)[-\s]*(year|years|month|months)\s+/i, "")
    .replace(/\b(diploma|course|certification|in|and|of|the)\b/gi, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 6).toUpperCase();
  return words
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export function parseCourseMeta(page: CustomPageRecord): ParsedCourseMeta {
  const data = page.content;
  const rawSummary = contentText(data.summary).trim();
  const lines = rawSummary
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const explicitHighlights: CourseHighlight[] = Array.isArray(data.highlights)
    ? data.highlights
        .map((entry): CourseHighlight | null => {
          if (typeof entry === "string" && entry.trim()) {
            return { title: entry.trim() };
          }
          if (entry && typeof entry === "object") {
            const rec = entry as Record<string, unknown>;
            const title = contentText(rec.title).trim();
            const description = contentText(rec.description).trim();
            return title ? { title, description: description || undefined } : null;
          }
          return null;
        })
        .filter((item): item is CourseHighlight => item !== null)
    : [];

  let leadSummary = rawSummary;
  let fallbackHighlights: CourseHighlight[] = [];

  if (explicitHighlights.length === 0 && lines.length > 1) {
    leadSummary = lines[0];
    fallbackHighlights = lines.slice(1).map((line) => ({ title: line }));
  }

  return {
    code: inferCourseCode(page.title, contentText(data.code)),
    duration: inferCourseDuration(page.title, contentText(data.duration)),
    track: inferCourseTrack(page.title, contentText(data.track)),
    clinicalFocus:
      contentText(data.clinicalFocus).trim() ||
      "Hands-On Clinical & Allied Health Training",
    leadSummary,
    highlights: explicitHighlights.length > 0 ? explicitHighlights : fallbackHighlights,
  };
}

export function resolveRelatedCourses(
  page: CustomPageRecord,
  allPages: CustomPageRecord[]
): CustomPageRecord[] {
  const data = page.content;
  if (data.showRelatedCourses === false) {
    return [];
  }

  const courseCandidates = allPages.filter(
    (candidate) =>
      candidate.slug !== page.slug &&
      contentText(candidate.content.pageType) === "course"
  );
  const bySlug = new Map(courseCandidates.map((item) => [item.slug, item]));

  if (Array.isArray(data.relatedCourses) && data.relatedCourses.length > 0) {
    const manual: CustomPageRecord[] = [];
    const seen = new Set<string>();

    for (const raw of data.relatedCourses) {
      let rawSlug = "";
      if (typeof raw === "string") {
        rawSlug = raw.trim().replace(/^.*\/pages\//i, "").replace(/^\/+|\/+$/g, "");
      } else if (raw && typeof raw === "object" && "slug" in raw) {
        rawSlug = contentText((raw as Record<string, unknown>).slug).trim();
      }

      if (!rawSlug || seen.has(rawSlug)) continue;
      const match = bySlug.get(rawSlug);
      if (match) {
        seen.add(rawSlug);
        manual.push(match);
      }
    }

    if (manual.length > 0) {
      return manual;
    }
  }

  const currentTrack = parseCourseMeta(page).track;
  return courseCandidates
    .filter((candidate) => parseCourseMeta(candidate).track === currentTrack)
    .slice(0, 3);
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
