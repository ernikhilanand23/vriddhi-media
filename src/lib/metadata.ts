import type { Metadata } from "next";
import { SITE } from "@/data/site";

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalPath = normalizedPath.endsWith("/") ? normalizedPath : `${normalizedPath}/`;
  const url = `${SITE.url}${canonicalPath === "//" ? "/" : canonicalPath}`;
  const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords ?? SITE.defaultKeywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: SITE.name,
      locale: "en_IN",
      images: [
        {
          url: `${SITE.url}/brand/apple-touch-icon.png`,
          width: 512,
          height: 512,
          alt: `${SITE.name} official logo`,
        },
      ],
      ...(type === "article" && publishedTime
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors: [SITE.name],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE.url}/brand/apple-touch-icon.png`],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
