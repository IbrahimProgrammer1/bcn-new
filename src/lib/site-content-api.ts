import type { SiteContent } from "@/lib/site-content";

type ApiContentRecord = {
  slug: string;
  title: string;
  content: Record<string, unknown>;
  sort_order: number;
};

const CONTENT_SECTIONS = [
  "site",
  "navigation",
  "hero",
  "homepage_popup",
  "hero_statistics",
  "about",
  "about_principles",
  "about_badges",
  "programs",
  "accreditations",
  "clinical_pathway",
  "admissions",
  "events",
  "news",
  "faculty",
  "location",
  "footer",
  "eligibility",
  "custom_pages",
];

const LOCAL_CONTENT_API_URL = "http://127.0.0.1:8000/api/v1/content";

function resolveMediaUrls(
  value: unknown,
  backendOrigin: string
): unknown {
  if (typeof value === "string" && value.startsWith("media/")) {
    return new URL(`/storage/${value}`, backendOrigin).toString();
  }

  if (Array.isArray(value)) {
    return value.map((item) => resolveMediaUrls(item, backendOrigin));
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        resolveMediaUrls(item, backendOrigin),
      ])
    );
  }

  return value;
}

export async function getSiteContent(): Promise<SiteContent> {
  const endpoint =
    process.env.BCN_CONTENT_API_URL?.trim() ||
    (process.env.NODE_ENV === "development" ? LOCAL_CONTENT_API_URL : undefined);

  if (!endpoint) {
    console.error(
      "[site-content] BCN_CONTENT_API_URL is not configured; serving bundled website content."
    );
    return {};
  }

  try {
    const response = await fetch(endpoint, {
      cache: "no-store",
      signal: AbortSignal.timeout(
        process.env.NODE_ENV === "production" ? 12000 : 5000
      ),
    });
    if (!response.ok) {
      console.error(
        `[site-content] Laravel content API returned HTTP ${response.status}; serving bundled website content.`
      );
      return {};
    }

    const payload = (await response.json()) as {
      data?: Record<string, ApiContentRecord[]>;
      meta?: { managed_sections?: string[] };
    };
    const backendOrigin = new URL(endpoint).origin;

    const data: Record<string, SiteContent[string]> = Object.fromEntries(
      Object.entries(payload.data ?? {}).map(([section, records]) => [
        section,
        records.map((record) => ({
          ...record,
          content: resolveMediaUrls(record.content, backendOrigin) as Record<
            string,
            unknown
          >,
        })),
      ])
    );
    const managedSections = new Set([
      ...(payload.meta?.managed_sections ?? []),
      ...Object.keys(data),
    ]);

    if (managedSections.size === 0) return {};

    return Object.fromEntries(
      Array.from(new Set([...CONTENT_SECTIONS, ...Object.keys(data)]))
        .filter((section) => managedSections.has(section))
        .map((section) => {
          const records = data[section] ?? [];
          return [
            section,
            records.length > 0
              ? records
              : [{ slug: "__managed", title: "", content: {}, sort_order: 0 }],
          ];
        })
    );
  } catch (error) {
    console.error(
      "[site-content] Could not reach the Laravel content API; serving bundled website content.",
      error instanceof Error ? error.name : "Unknown error"
    );
    return {};
  }
}