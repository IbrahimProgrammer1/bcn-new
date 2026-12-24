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

  return records.map((record) => {
    const data = record.content as Record<string, unknown>;
    const existing = fallback.find((item) => {
      const candidate = item as Record<string, unknown>;
      return [candidate.id, candidate.slug, candidate.code, candidate.key].some(
        (value) => typeof value === "string" && value === record.slug
      );
    }) as Record<string, unknown> | undefined;

    const nonEmpty = (value: unknown): string | undefined =>
      typeof value === "string" && value.trim() !== "" ? value : undefined;

    return {
      ...existing,
      ...data,
      id: nonEmpty(data.id) ?? nonEmpty(existing?.id) ?? record.slug,
      slug: record.slug,
      title: nonEmpty(data.title) ?? record.title,
      ...(typeof existing?.name === "string"
        ? { name: nonEmpty(data.name) ?? nonEmpty(data.title) ?? record.title ?? existing.name }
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

  return settings
    ? ({ ...fallback, ...settings.content } as T)
    : fallback;
}