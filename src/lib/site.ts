import shareCard from "@/assets/og-card.jpg.asset.json";

export const SITE_NAME = "Farhat Tyagi";

/** Relative path of the social share card. */
export const SHARE_CARD_PATH = shareCard.url;

/**
 * Social preview meta tags. Crawlers require absolute image URLs, so the
 * image tags are only emitted once the request origin is known.
 */
export function socialImageMeta(origin: string) {
  if (!origin) return [];
  const url = `${origin}${SHARE_CARD_PATH}`;
  return [
    { property: "og:image", content: url },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Farhat Tyagi — Lead Project Planner" },
    { name: "twitter:image", content: url },
  ];
}
