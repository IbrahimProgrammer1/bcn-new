"use client";

import { createContext, useContext } from "react";

export type SiteContentRecord<T extends object = Record<string, unknown>> = {
  slug: string;
  title: string;
  content: T;
  sort_order: number;
};

export type SiteContent = Record<string, SiteContentRecord[]>;

const SiteContentContext = createContext<SiteContent>({});

export function SiteContentProvider({
  content,
  children,
}: {
  content: SiteContent;
  children: React.ReactNode;
}) {
  return (
    <SiteContentContext.Provider value={content}>
      {children}
    </SiteContentContext.Provider>
  );
}

function sanitizeCmsObject(
  raw: Record<string, unknown>,
  shapeSample?: Record<string, unknown>
): Record<string, unknown> {
  const cleaned: Record<string, unknown> = {};

  // Ensure expected array/number structural keys have safe empty defaults (never demo copy)
  if (shapeSample) {
    for (const [k, sampleVal] of Object.entries(shapeSample)) {
      if (Array.isArray(sampleVal)) {
        cleaned[k] = [];
      } else if (typeof sampleVal === "number") {
        cleaned[k] = 0;
      } else if (typeof sampleVal === "boolean") {
        cleaned[k] = false;
      } else if (typeof sampleVal === "string") {
        cleaned[k] = "";
      }
    }
  }

  for (const [k, val] of Object.entries(raw)) {
    if (val === null) {
      cleaned[k] = Array.isArray(shapeSample?.[k]) ? [] : "";
    } else {
      cleaned[k] = val;
    }
  }

  return cleaned;
}

export function useCmsItems<T extends object>(
  section: string,
  fallback: T[]
): T[] {
  const content = useContext(SiteContentContext);
  const records = (content[section] ?? []).filter(
    (record) =>
      record.slug !== "settings" &&
      record.slug !== "main" &&
      record.slug !== "__managed"
  );

  if (!Object.prototype.hasOwnProperty.call(content, section)) return fallback;
  if (records.length === 0) return [];

  const sampleShape = (fallback[0] ?? undefined) as
    | Record<string, unknown>
    | undefined;

  return records.map((record) => {
    const rawData = (record.content ?? {}) as Record<string, unknown>;
    const existing = fallback.find((item) => {
      const candidate = item as Record<string, unknown>;
      return [candidate.id, candidate.slug, candidate.code, candidate.key].some(
        (value) => typeof value === "string" && value === record.slug
      );
    }) as Record<string, unknown> | undefined;

    const data = sanitizeCmsObject(rawData, existing ?? sampleShape);

    const nonEmpty = (value: unknown): string | undefined =>
      typeof value === "string" && value.trim() !== "" ? value : undefined;

    return {
      ...data,
      id: nonEmpty(rawData.id) ?? record.slug,
      slug: record.slug,
      title: nonEmpty(rawData.title) ?? record.title,
      ...(typeof (existing ?? sampleShape)?.name === "string"
        ? {
            name:
              nonEmpty(rawData.name) ??
              nonEmpty(rawData.title) ??
              record.title,
          }
        : {}),
    } as T;
  });
}

export function useCmsSettings<T extends object>(
  section: string,
  fallback: T
): T {
  const content = useContext(SiteContentContext);
  const settings = (content[section] ?? []).find(
    (record) => record.slug === "settings" || record.slug === "main"
  );

  if (!settings) return fallback;

  const merged: Record<string, unknown> = {
    ...(fallback as Record<string, unknown>),
  };
  const raw = (settings.content ?? {}) as Record<string, unknown>;

  for (const [key, val] of Object.entries(raw)) {
    if (val === null) {
      merged[key] = Array.isArray(merged[key]) ? [] : "";
    } else {
      merged[key] = val;
    }
  }

  return merged as T;
}
