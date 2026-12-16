import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { PortfolioItem } from "@/lib/portfolio";
import { KindBadge } from "./KindBadge";

export function Gallery({
  items,
  filters,
  active = "All",
  onFilter,
}: {
  items: PortfolioItem[];
  filters?: readonly string[];
  active?: string;
  onFilter?: (value: string) => void;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const shown = active === "All" ? items : items.filter((i) => i.category === active);
  const index = shown.findIndex((i) => i.id === openId);
  const current = index >= 0 ? shown[index] : undefined;
  const step = (dir: number) => {
    const next = shown[(index + dir + shown.length) % shown.length];
    if (next) setOpenId(next.id);
  };

  return (
    <div>
      {filters && onFilter && (
        <div role="group" aria-label="Filter the gallery" className="mb-8 flex flex-wrap gap-2">
          {["All", ...filters].map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={active === f}
              onClick={() => onFilter(f)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                active === f
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "border-border bg-card/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {shown.map((item, i) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              onClick={() => setOpenId(item.id)}
              aria-label={`View ${item.title}`}
              className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-3xl border border-border bg-card text-left shadow-(--shadow-soft)"
            >
              <img
                src={item.src}
                alt={`${item.title}: ${item.description}`}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <KindBadge kind={item.kind} className="absolute left-3 top-3 shadow-lg" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background via-background/80 to-transparent p-4 pt-14">
                <p className="text-xs font-medium uppercase tracking-widest text-cyan">
                  {item.service}
                </p>
                <p className="mt-1 font-display text-lg font-semibold leading-tight">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.character}</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <Dialog.Root open={!!current} onOpenChange={(o) => !o && setOpenId(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in" />
          <Dialog.Content
            className="fixed inset-0 z-50 flex items-center justify-center p-4 outline-hidden sm:p-8"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
          >
            {current && (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="glass grid max-h-full w-full max-w-5xl overflow-y-auto rounded-3xl md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
              >
                <div className="flex items-center justify-center bg-background/60">
                  <img
                    src={current.src}
                    alt={`${current.title}: ${current.description}`}
                    width={current.width}
                    height={current.height}
                    className="max-h-[52vh] w-auto max-w-full object-contain md:max-h-[84vh]"
                  />
                </div>
                <div className="flex flex-col gap-4 p-6 sm:p-8">
                  <KindBadge kind={current.kind} className="self-start" />
                  <Dialog.Title className="font-display text-2xl font-semibold sm:text-3xl">
                    {current.title}
                  </Dialog.Title>
                  <p className="text-sm text-cyan">
                    {current.character} · {current.category} · {current.service}
                  </p>
                  <Dialog.Description className="leading-relaxed text-muted-foreground">
                    {current.description}
                  </Dialog.Description>
                  <ul className="flex flex-wrap gap-2">
                    {current.details.map((d) => (
                      <li key={d} className="rounded-full border border-border px-3 py-1 text-xs">
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex gap-2">
                      <button type="button" onClick={() => step(-1)} className="btn-glass p-3!" aria-label="Previous picture">
                        <ChevronLeft className="size-5" />
                      </button>
                      <button type="button" onClick={() => step(1)} className="btn-glass p-3!" aria-label="Next picture">
                        <ChevronRight className="size-5" />
                      </button>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {index + 1} of {shown.length}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
            <Dialog.Close className="btn-glass absolute right-4 top-4 p-3!" aria-label="Close picture viewer">
              <X className="size-5" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
