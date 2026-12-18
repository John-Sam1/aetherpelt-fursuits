import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { companionReply } from "./companion.server";

const input = z.object({
  question: z.string().trim().min(1).max(500),
  history: z.array(z.object({ from: z.enum(["you", "companion"]), text: z.string().max(1200) })).max(8),
});

/** Public: the chat bubble asks the Furry Companion a question. */
export const askCompanion = createServerFn({ method: "POST" })
  .inputValidator((d) => input.parse(d))
  .handler(async ({ data }) => companionReply(data.question, data.history));
