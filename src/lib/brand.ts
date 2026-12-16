export const brand = {
  name: "Aetherpelt",
  full: "Aetherpelt Creative Studio",
  tagline: "Where imagination gets furry.",
  description:
    "Custom fursuits, original furry artwork, accessories and character commissions from a colourful creative studio.",
  mascot: "Pim",
  assistant: "Furry Companion",
} as const;

export type AppPath =
  | "/"
  | "/about"
  | "/universe"
  | "/fursuits"
  | "/artwork"
  | "/accessories"
  | "/commissions"
  | "/order"
  | "/quality-guide"
  | "/care-guide"
  | "/faq"
  | "/contact"
  | "/privacy"
  | "/terms"
  | "/admin";

export function pageMeta(title: string, description: string) {
  const full = `${title} | ${brand.name}`;
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
