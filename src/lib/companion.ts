import type { AppPath } from "./brand";

/**
 * Guided answers for the Furry Companion: used for hand-offs and whenever the AI cannot answer.
 * Rule: never state a price, delivery date, availability, guarantee or policy.
 * Anything it cannot answer from this list goes to a human.
 */
export type CompanionReply = {
  text: string;
  link?: { to: AppPath; label: string };
  handoff: boolean;
};

type Topic = { words: string[]; text: string; link?: { to: AppPath; label: string } };

const needsHuman = [
  "price", "cost", "how much", "quote", "pay", "deposit", "refund", "discount", "cheap",
  "how long", "deadline", "delivery", "ship", "turnaround", "when will", "wait time", "queue",
  "available", "availability", "slot", "open for", "in stock",
  "guarantee", "warranty", "return", "policy", "cancel",
  "human", "person", "someone", "staff", "owner", "maker", "call me", "speak to", "talk to",
];

const topics: Topic[] = [
  {
    words: ["full suit", "fullsuit", "partial", "head", "kemono", "toony", "fursuit", "suit"],
    text: "We design custom fursuits as full suits, partial suits and standalone heads, in toony and kemono styles or built around your own character. A full suit covers the whole body; a partial is the head, paws, feet and tail worn with your own clothes.",
    link: { to: "/fursuits", label: "See the Fursuit Collection" },
  },
  {
    words: ["art", "illustration", "painting", "portrait", "reference sheet", "ref sheet", "character sheet", "drawing", "concept"],
    text: "Our artwork services cover character illustrations, digital paintings, character and reference sheets, concept artwork and custom portraits. A reference sheet is the best first step if you plan to order a suit later.",
    link: { to: "/artwork", label: "Browse the Artwork Gallery" },
  },
  {
    words: ["tail", "paw", "ears", "ear", "accessor", "merch", "headband"],
    text: "Accessories include tails, paws, ears, head accessories and wearable merchandise, plus custom pieces matched to your character's colours. Each piece is made to order.",
    link: { to: "/accessories", label: "See Accessories" },
  },
  {
    words: ["commission", "custom", "request", "personal"],
    text: "For a commission, choose a category, tell us about your character, your preferred style and colours, a budget range you are comfortable with, and add reference pictures. A person from the studio then reviews it and replies.",
    link: { to: "/commissions", label: "Start a Commission Request" },
  },
  {
    words: ["order", "process", "how do i", "how does", "steps", "start", "begin"],
    text: "Ordering works in four steps: send your request with references, a maker reviews it and replies with questions and a quote, you agree the design together, then the build begins. Nothing is charged by sending a request.",
    link: { to: "/order", label: "Order Your Fursuit" },
  },
  {
    words: ["wash", "clean", "care", "brush", "store", "storage", "dry", "smell"],
    text: "Good care keeps a suit looking new: dry it fully after every wear, brush the fur gently, spot-clean first and store it somewhere cool, dry and out of sunlight. Always follow the care notes that come with your own suit.",
    link: { to: "/care-guide", label: "Read the Care Guide" },
  },
  {
    words: ["fake", "real", "quality", "scam", "poor", "authentic", "knock"],
    text: "Quality shows in the details: dense even fur, tidy hidden seams, symmetrical features, clear vision and good airflow. Price alone does not tell you whether a suit is well made, so ask a seller for unedited photos of work they made themselves.",
    link: { to: "/quality-guide", label: "Open the Quality Guide" },
  },
  {
    words: ["portfolio", "example", "gallery", "see your work", "pictures", "photos"],
    text: "You can filter the gallery by fursuits, artwork and accessories. Open any picture to see its details.",
    link: { to: "/universe", label: "Explore Our Universe" },
  },
  {
    words: ["species", "character", "fursona", "design my"],
    text: "Any species works, including hybrids and original creatures. If you do not have a design yet, we can start with a character concept and a reference sheet.",
    link: { to: "/commissions", label: "Request a Character Design" },
  },
  {
    words: ["hello", "hi", "hey", "who are you", "what can you"],
    text: "Hello! I'm the Furry Companion. I can explain our fursuits, artwork and accessories, walk you through ordering, and pass your question to a person at the studio.",
  },
];

const handoffText =
  "That is something only a person at the studio can answer properly, and I would rather not guess. I can pass your question to them if you leave a name and email.";

/** True for questions about prices, timing, availability or policies: only a person answers those. */
export function mustHandOff(question: string): boolean {
  const q = question.toLowerCase();
  return needsHuman.some((w) => q.includes(w));
}

export function answerQuestion(question: string): CompanionReply {
  const q = question.toLowerCase();
  if (mustHandOff(question)) return { text: handoffText, handoff: true };
  const topic = topics.find((t) => t.words.some((w) => q.includes(w)));
  if (!topic) {
    return {
      text: "I'm not sure about that one, and I don't want to make something up. I can pass it to a person at the studio if you like.",
      handoff: true,
    };
  }
  return topic.link
    ? { text: topic.text, link: topic.link, handoff: false }
    : { text: topic.text, handoff: false };
}

export const suggestedQuestions = [
  "What is the difference between a full suit and a partial?",
  "How do I order a custom fursuit?",
  "What artwork can I commission?",
  "How do I care for a fursuit?",
  "How much does a fursuit cost?",
];
