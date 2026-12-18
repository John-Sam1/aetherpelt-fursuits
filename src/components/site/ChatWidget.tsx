import { Link } from "@tanstack/react-router";
import { MessageCircleHeart, Send, UserRound, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { brand } from "@/lib/brand";
import { answerQuestion, suggestedQuestions, type CompanionReply } from "@/lib/companion";
import { useServerFn } from "@tanstack/react-start";
import { rememberSent } from "@/lib/inquiries";
import { submitInquiry } from "@/lib/inquiries.functions";
import { askCompanion } from "@/lib/companion.functions";

type Message = { from: "you" | "companion"; text: string; link?: CompanionReply["link"] };

const KEY = "aetherpelt.chat.v1";
const greeting: Message = {
  from: "companion",
  text: `Hi, I'm the ${brand.assistant}. Ask me about fursuits, artwork, accessories or how ordering works.`,
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [handoff, setHandoff] = useState<string | null>(null);
  const [handoffError, setHandoffError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const submit = useServerFn(submitInquiry);
  const askAi = useServerFn(askCompanion);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : null;
      if (Array.isArray(parsed) && parsed.length > 0) setMessages(parsed as Message[]);
    } catch {
      /* start fresh */
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      /* history is optional */
    }
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, typing, handoff]);

  async function ask(text: string) {
    const question = text.trim();
    if (!question || typing) return;
    const history = messages.slice(-6).map((m) => ({ from: m.from, text: m.text.slice(0, 1200) }));
    setDraft("");
    setMessages((m) => [...m, { from: "you", text: question }]);
    setTyping(true);
    {
      const reply: CompanionReply = await askAi({ data: { question, history } }).catch(() =>
        answerQuestion(question),
      );
      setTyping(false);
      setMessages((m) => [
        ...m,
        reply.link
          ? { from: "companion", text: reply.text, link: reply.link }
          : { from: "companion", text: reply.text },
      ]);
      if (reply.handoff) setHandoff(question);
    }
  }

  async function submitHandoff(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const result = await submit({
      data: {
      type: "handoff",
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      consent: data.get("consent") === "on",
      fields: { Message: handoff ?? "" },
      files: [],
      },
    }).catch(() => ({ ok: false as const, error: "Your question could not be sent. Please try again." }));
    if (!result.ok) {
      setHandoffError(result.error);
      return;
    }
    rememberSent(result.reference, "handoff");
    setHandoffError(null);
    setHandoff(null);
    setMessages((m) => [
      ...m,
      {
        from: "companion",
        text: `Thank you. Your question reached the studio as ${result.reference}. A person will reply by email.`,
      },
    ]);
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={`${brand.assistant} chat`}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="glass gradient-border fixed inset-x-3 bottom-24 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-3xl sm:inset-x-auto sm:right-6 sm:w-[24rem]"
          >
            <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border p-4">
              <div className="min-w-0">
                <h2 className="truncate font-display text-lg font-semibold">{brand.assistant}</h2>
                <p className="text-xs text-orange">
                  AI assistant. Prices and dates always come from a person.
                </p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-2 hover:bg-secondary">
                <X className="size-5" />
              </button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === "you" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.from === "you" ? "bg-primary text-primary-foreground" : "bg-secondary"
                    }`}
                  >
                    {m.text}
                    {m.link && (
                      <Link to={m.link.to} className="mt-2 block font-semibold text-cyan underline underline-offset-4">
                        {m.link.label}
                      </Link>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start" aria-label={`${brand.assistant} is typing`}>
                  <div className="flex gap-1 rounded-2xl bg-secondary px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="animate-bob size-2 rounded-full bg-lavender" style={{ animationDelay: `${d * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}
              {handoff && (
                <form onSubmit={submitHandoff} noValidate className="space-y-2 rounded-2xl border border-border p-3">
                  <p className="flex items-center gap-2 text-sm font-semibold">
                    <UserRound className="size-4 text-cyan" aria-hidden="true" /> Ask a Person at the Studio
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Reply times are not set yet; the studio will add its hours here.
                  </p>
                  <input name="name" aria-label="Your name" placeholder="Your name" className="field py-2!" maxLength={100} />
                  <input name="email" type="email" aria-label="Your email" placeholder="Your email" className="field py-2!" maxLength={200} />
                  <label className="flex items-start gap-2 text-xs">
                    <input type="checkbox" name="consent" className="mt-0.5 accent-(--cyan)" />
                    <span>Keep my details so the studio can reply about: “{handoff}”</span>
                  </label>
                  {handoffError && <p role="alert" className="text-xs text-destructive">{handoffError}</p>}
                  <div className="flex gap-2">
                    <button type="submit" className="btn-rainbow px-4! py-2! text-sm">Send My Question</button>
                    <button type="button" className="btn-glass px-4! py-2! text-sm" onClick={() => setHandoff(null)}>
                      No Thanks
                    </button>
                  </div>
                </form>
              )}
              {messages.length < 3 && !handoff && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestedQuestions.map((q) => (
                    <button key={q} type="button" onClick={() => void ask(q)} className="rounded-full border border-border px-3 py-1.5 text-left text-xs text-muted-foreground hover:text-foreground">
                      {q}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void ask(draft);
              }}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 border-t border-border p-3"
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label="Your question"
                placeholder="Type your question"
                className="field py-2!"
                maxLength={500}
              />
              <button type="submit" aria-label="Send question" className="btn-rainbow p-3!" disabled={!draft.trim() || typing}>
                <Send className="size-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? `Close ${brand.assistant}` : `Chat with ${brand.assistant}`}
        className="btn-rainbow animate-bob fixed bottom-6 right-5 z-50 size-14 p-0! sm:right-6"
      >
        {open ? <X className="size-6" /> : <MessageCircleHeart className="size-7" />}
      </button>
    </>
  );
}
