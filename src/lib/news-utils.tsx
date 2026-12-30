import React from "react";
import Link from "next/link";
import type { NewsArticle } from "@/data/college";

export type NewsLike = Partial<NewsArticle> & {
  linkUrl?: string;
  url?: string;
};

export function resolveNewsExternalUrl(article?: NewsLike): string | null {
  if (!article) return null;
  const candidate =
    typeof article.externalUrl === "string" && article.externalUrl.trim()
      ? article.externalUrl.trim()
      : typeof article.linkUrl === "string" && article.linkUrl.trim()
        ? article.linkUrl.trim()
        : typeof article.url === "string" && article.url.trim()
          ? article.url.trim()
          : "";

  if (!candidate) return null;

  const withProtocol = /^www\./i.test(candidate)
    ? `https://${candidate}`
    : candidate;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    // Ignore malformed URLs
  }

  return null;
}

export function getNewsSummary(article?: NewsLike): string {
  if (!article) return "";
  if (typeof article.excerpt === "string" && article.excerpt.trim()) {
    return article.excerpt.trim();
  }
  if (typeof article.description === "string" && article.description.trim()) {
    return article.description.trim();
  }
  return "";
}

export function getNewsPhotoCount(article?: NewsLike): number {
  if (!article) return 0;
  const validGallery = Array.isArray(article.gallery)
    ? article.gallery.filter(
        (g) => g && typeof g === "object" && typeof g.image === "string" && g.image.trim() !== ""
      )
    : [];
  if (validGallery.length > 0) return validGallery.length;
  if (
    typeof article.photoCount === "number" &&
    article.photoCount > 0 &&
    typeof article.image === "string" &&
    article.image.trim() !== ""
  ) {
    return article.photoCount;
  }
  return typeof article.image === "string" && article.image.trim() !== "" ? 1 : 0;
}

export function NewsItemLink({
  article,
  className,
  children,
}: {
  article: NewsLike;
  className?: string;
  children: React.ReactNode;
}) {
  const externalUrl = resolveNewsExternalUrl(article);

  if (externalUrl) {
    return (
      <a
        href={externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={`/news/${article.slug || article.id || ""}`} className={className}>
      {children}
    </Link>
  );
}
