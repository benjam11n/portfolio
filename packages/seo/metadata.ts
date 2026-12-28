import type { Metadata } from "next";

import {
  APPLICATION_NAME,
  AUTHOR,
  CREATOR,
  DEFAULT_IMAGE,
  ICONS,
  KEYWORDS,
  OPEN_GRAPH_DEFAULTS,
  OTHER_META,
  PUBLISHER,
  REFERRER,
  ROBOTS,
  SITE_URL,
  TWITTER_CARD_DEFAULTS,
  VERIFICATION,
} from "./constants";

type MetadataGenerator = {
  title: string;
  description: string;
  image?: string;
  canonical?: string;
};

export const createMetadata = ({
  title,
  description,
  image,
  canonical,
}: MetadataGenerator): Metadata => {
  const parsedTitle = `${title} | ${APPLICATION_NAME}`;
  return {
    alternates: canonical ? { canonical } : undefined,
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: APPLICATION_NAME,
    },
    applicationName: APPLICATION_NAME,
    authors: [AUTHOR],
    category: "Technology",
    classification: "Portfolio",
    creator: CREATOR,
    description,
    formatDetection: {
      address: false,
      email: false,
      telephone: false,
    },
    icons: ICONS,
    keywords: KEYWORDS,
    manifest: "/manifest.webmanifest",
    metadataBase: new URL(SITE_URL),
    openGraph: {
      ...OPEN_GRAPH_DEFAULTS,
      description,
      images: [image ? { alt: title, url: image } : DEFAULT_IMAGE],
      title,
      url: canonical ?? SITE_URL,
    },
    other: OTHER_META,
    publisher: PUBLISHER,
    referrer: REFERRER,
    robots: ROBOTS,
    title: parsedTitle,
    twitter: {
      ...TWITTER_CARD_DEFAULTS,
      description,
      images: image ? [image] : [DEFAULT_IMAGE.url],
      title: parsedTitle,
    },
    verification: VERIFICATION,
  };
};
