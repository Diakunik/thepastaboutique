import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";

export function pageMetadata({
  title,
  description,
  path,
  image = "/images/web/hero-home.jpg",
  type = "website",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  const ogImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;
  const cleanTitle = title.replace(/\s*\|\s*The Pasta Boutique\s*$/g, "").trim();
  return {
    title: absoluteTitle ? { absolute: cleanTitle } : cleanTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: cleanTitle,
      description,
      url,
      siteName: SITE_NAME,
      type,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description,
      images: [ogImage],
    },
  };
}
