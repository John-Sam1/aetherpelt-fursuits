import suitFull from "@/assets/suit-full.webp.asset.json";
import suitKemono from "@/assets/suit-kemono.webp.asset.json";
import suitPartial from "@/assets/suit-partial.webp.asset.json";
import suitHead from "@/assets/suit-head.webp.asset.json";
import artRefsheet from "@/assets/art-refsheet.webp.asset.json";
import artPainting from "@/assets/art-painting.webp.asset.json";
import artPortrait from "@/assets/art-portrait.webp.asset.json";
import artCharacter from "@/assets/art-character.webp.asset.json";
import accTail from "@/assets/acc-tail.webp.asset.json";
import accPaws from "@/assets/acc-paws.webp.asset.json";
import accEars from "@/assets/acc-ears.webp.asset.json";
import lineup from "@/assets/character-lineup.webp.asset.json";
import lineupColorful from "@/assets/lineup-colorful.webp.asset.json";
import studio1 from "@/assets/studio-concept-1.webp.asset.json";
import studio2 from "@/assets/studio-concept-2.webp.asset.json";
import studio3 from "@/assets/studio-concept-3.webp.asset.json";
import studio4 from "@/assets/studio-concept-4.webp.asset.json";
import studio5 from "@/assets/studio-concept-5.webp.asset.json";

/**
 * What a picture really is. Every picture on the site shows this label.
 * "photo" and "customer" are reserved for genuine photographs of finished work
 * that the studio has confirmed as its own; nothing AI-made may use them.
 */
export type ImageKind = "photo" | "customer" | "illustration" | "concept" | "ai";

export const kindInfo: Record<ImageKind, { label: string; note: string }> = {
  photo: {
    label: "Real fursuit photography",
    note: "Unedited photographs of fursuits and accessories the studio has made.",
  },
  customer: {
    label: "Completed customer project",
    note: "Finished commissions, shown with the owner's permission.",
  },
  illustration: {
    label: "Digital illustration",
    note: "Artwork drawn by the studio's own artists.",
  },
  concept: {
    label: "Character concept · AI-generated",
    note: "Design ideas made with AI to explore a look. Not a finished physical suit.",
  },
  ai: {
    label: "AI-generated artwork",
    note: "Pictures made with AI to show a style or idea. Not hand-drawn, not a photograph.",
  },
};

export const categories = ["Fursuits", "Artwork", "Accessories"] as const;
export type Category = (typeof categories)[number];

export type PortfolioItem = {
  id: string;
  title: string;
  character: string;
  category: Category;
  service: string;
  kind: ImageKind;
  description: string;
  details: string[];
  src: string;
  width: number;
  height: number;
};

export const lineupImage = { src: lineup.url, width: 1402, height: 1122 };

const studioConcept = (
  n: number,
  title: string,
  character: string,
  details: string[],
  src: string,
  width: number,
  height: number,
): PortfolioItem => ({
  id: `studio-${n}`,
  title,
  character,
  category: "Fursuits",
  service: "Full suit",
  kind: "concept",
  description:
    "A full suit character concept from the studio's design board, showing colours, markings and personality.",
  details,
  src,
  width,
  height,
});

export const portfolio: PortfolioItem[] = [
  studioConcept(1, "Neon frost full suit", "Frost", ["Toony style", "White, violet and blue", "Tech vest outfit"], studio1.url, 418, 627),
  {
    id: "lineup-colorful",
    title: "Five-character lineup",
    character: "Studio design board",
    category: "Fursuits",
    service: "Custom character suit",
    kind: "concept",
    description: "Five full suit concepts side by side, from neon blue to deep red.",
    details: ["Five characters", "Full suits", "Toony style"],
    src: lineupColorful.url,
    width: 1254,
    height: 1254,
  },
  studioConcept(2, "Rainbow sherbet full suit", "Sorbet", ["Toony style", "Rainbow patchwork", "Paw-print bandana"], studio2.url, 418, 627),
  studioConcept(4, "Cotton candy full suit", "Bonbon", ["Toony style", "Pink, lilac and white", "Extra-fluffy tail"], studio4.url, 627, 627),
  studioConcept(3, "Ember stripe full suit", "Cinder", ["Toony style", "Black, grey and red", "Striped tail"], studio3.url, 418, 627),
  studioConcept(5, "Golden tiger-fox full suit", "Saffron", ["Toony style", "Gold, black and white", "Striped markings"], studio5.url, 627, 627),
  {
    id: "suit-full",
    title: "Toony full suit concept",
    character: "Skye the wolf",
    category: "Fursuits",
    service: "Full suit",
    kind: "concept",
    description:
      "A bright, friendly full suit design with bold markings that read clearly from across a convention hall.",
    details: ["Toony style", "Electric blue and white", "Pink paw pads, violet gradient tail"],
    src: suitFull.url,
    width: 900,
    height: 1200,
  },
  {
    id: "art-painting",
    title: "Aurora island",
    character: "Lumi the snow leopard",
    category: "Artwork",
    service: "Digital painting",
    kind: "ai",
    description: "A painterly scene piece: one character, one mood, a whole world behind them.",
    details: ["Scene painting", "Aurora palette", "Portrait format"],
    src: artPainting.url,
    width: 900,
    height: 1200,
  },
  {
    id: "suit-kemono",
    title: "Kemono head concept",
    character: "Momo the cat",
    category: "Fursuits",
    service: "Kemono suit",
    kind: "concept",
    description: "Large glossy eyes, a small muzzle and soft round cheeks in the kemono tradition.",
    details: ["Kemono style", "Pastel pink and cream", "Cyan inner ears"],
    src: suitKemono.url,
    width: 1024,
    height: 1024,
  },
  {
    id: "acc-tail",
    title: "Gradient fox tail",
    character: "Studio design",
    category: "Accessories",
    service: "Tail",
    kind: "concept",
    description: "A full, fluffy tail fading from deep violet to a cyan tip, with a belt loop.",
    details: ["Wearable tail", "Three-colour fade", "Belt loop fitting"],
    src: accTail.url,
    width: 1200,
    height: 900,
  },
  {
    id: "art-character",
    title: "The paint-staff adventurer",
    character: "Vesper the bat-eared fox",
    category: "Artwork",
    service: "Character illustration",
    kind: "ai",
    description: "A full-body action pose that shows personality, outfit and markings in one image.",
    details: ["Full body", "Dynamic pose", "Glowing markings"],
    src: artCharacter.url,
    width: 900,
    height: 1200,
  },
  {
    id: "suit-partial",
    title: "Dragon partial concept",
    character: "Ember the dragon",
    category: "Fursuits",
    service: "Partial suit",
    kind: "concept",
    description: "Head, hand paws, feet and tail worn with everyday clothes: easy to pack, quick to wear.",
    details: ["Partial suit", "Teal and violet", "Soft orange horns"],
    src: suitPartial.url,
    width: 900,
    height: 1200,
  },
  {
    id: "art-refsheet",
    title: "Reference sheet",
    character: "Tansy the red panda",
    category: "Artwork",
    service: "Reference sheet",
    kind: "ai",
    description: "Front, back, head and paw views with colour swatches: what a maker needs to build from.",
    details: ["Front and back views", "Paw and head detail", "Colour swatches"],
    src: artRefsheet.url,
    width: 1200,
    height: 900,
  },
  {
    id: "acc-paws",
    title: "Pastel hand paws",
    character: "Studio design",
    category: "Accessories",
    service: "Paws",
    kind: "concept",
    description: "Plush hand paws with soft lavender pads, made to be worn for hours.",
    details: ["Hand paws", "Pastel pink fur", "Lavender pads"],
    src: accPaws.url,
    width: 1024,
    height: 1024,
  },
  {
    id: "suit-head",
    title: "Toony fox head concept",
    character: "Marigold the fox",
    category: "Fursuits",
    service: "Fursuit head",
    kind: "concept",
    description: "An expressive head with a wide smile and a tuft of pink hair.",
    details: ["Fursuit head", "Orange and cream", "Lavender ear tips"],
    src: suitHead.url,
    width: 1024,
    height: 1024,
  },
  {
    id: "art-portrait",
    title: "Starlight portrait",
    character: "Fawn the deer",
    category: "Artwork",
    service: "Custom portrait",
    kind: "ai",
    description: "A bust portrait for profile pictures, badges and gifts.",
    details: ["Bust portrait", "Soft shading", "Glowing antlers"],
    src: artPortrait.url,
    width: 1024,
    height: 1024,
  },
  {
    id: "acc-ears",
    title: "Star-charm wolf ears",
    character: "Studio design",
    category: "Accessories",
    service: "Ears",
    kind: "concept",
    description: "A light headband with fluffy ears and tiny star charms for everyday wear.",
    details: ["Ear headband", "Electric blue and orange", "Star charms"],
    src: accEars.url,
    width: 1024,
    height: 1024,
  },
];

export const itemsIn = (category: Category) => portfolio.filter((i) => i.category === category);
