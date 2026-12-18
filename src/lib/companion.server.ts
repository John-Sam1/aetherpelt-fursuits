import { streamResponse } from "@lovable.dev/ai-gateway";
import { z } from "zod";
import type { AppPath } from "./brand";
import { answerQuestion, mustHandOff, type CompanionReply } from "./companion";

export type ChatTurn = { from: "you" | "companion"; text: string };

const links: Record<string, { to: AppPath; label: string }> = {
  fursuits: { to: "/fursuits", label: "See the Fursuit Collection" },
  artwork: { to: "/artwork", label: "Browse the Artwork Gallery" },
  accessories: { to: "/accessories", label: "See the Accessories Shop" },
  commissions: { to: "/commissions", label: "Start a Commission Request" },
  order: { to: "/order", label: "Order Your Fursuit" },
  care: { to: "/care-guide", label: "Read the Care Guide" },
  quality: { to: "/quality-guide", label: "Open the Quality Guide" },
  contact: { to: "/contact", label: "Contact the Studio" },
};

const replySchema = z.object({
  text: z.string().min(1).max(900),
  handoff: z.boolean(),
  link: z.string(),
});

const instructions = `You are the Furry Companion, the friendly assistant of Aetherpelt Creative Studio, which makes custom fursuits (full suits, partial suits, heads, kemono and toony styles), furry artwork (character illustrations, digital paintings, character and reference sheets, concept art, portraits) and accessories (tails, paws, ears, head accessories, wearable merchandise). Everything is made to order after a request form; a person at the studio reviews each request and replies by email.

Rules you must never break:
- Never state or estimate a price, cost, discount, deposit, delivery or build time, date, availability, queue, guarantee, warranty, refund, return or any other policy. Never use digits or currency symbols.
- If the visitor asks about any of those, wants a person, or asks something you are not sure about, set handoff to true and say a person at the studio will answer.
- Only talk about fursuits, furry art, accessories, costume care, quality and how ordering works. Politely decline other topics.
- Do not claim the studio has made specific suits, has customers, awards or reviews.
- Answer in two to four short, warm sentences in plain language.
Set link to the single most useful page key, or "none".`;

/** Answers a visitor's question. Falls back to the guided answers when the AI cannot be used. */
export async function companionReply(question: string, history: ChatTurn[]): Promise<CompanionReply> {
  const guided = answerQuestion(question);
  if (mustHandOff(question)) return guided;
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions,
      input: [
        ...history.map((t) => ({
          role: t.from === "you" ? ("user" as const) : ("assistant" as const),
          content: t.text,
        })),
        { role: "user" as const, content: question },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "companion_reply",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            required: ["text", "handoff", "link"],
            properties: {
              text: { type: "string" },
              handoff: { type: "boolean" },
              link: { type: "string", enum: ["none", ...Object.keys(links)] },
            },
          },
        },
      },
    });
    let raw = "";
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") raw += event.delta;
    }
    const reply = replySchema.parse(JSON.parse(raw));
    // The model must never quote numbers or money; if it does, a person answers instead.
    if (/[$€£]|\d/.test(reply.text)) return answerQuestion("price");
    const link = links[reply.link];
    return link
      ? { text: reply.text, handoff: reply.handoff, link }
      : { text: reply.text, handoff: reply.handoff };
  } catch (error) {
    console.error("companion AI failed", error);
    return guided;
  }
}
