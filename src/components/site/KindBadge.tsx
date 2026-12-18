import { Camera, Sparkles, PenTool, Lightbulb, BadgeCheck } from "lucide-react";
import { kindInfo, type ImageKind } from "@/lib/portfolio";

const icons = { photo: Camera, customer: BadgeCheck, illustration: PenTool, concept: Lightbulb, ai: Sparkles, showcase: Sparkles };
const tones: Record<ImageKind, string> = {
  photo: "bg-cyan text-accent-foreground",
  customer: "bg-cyan text-accent-foreground",
  illustration: "bg-lavender text-primary-foreground",
  concept: "bg-orange text-primary-foreground",
  ai: "bg-pink text-primary-foreground",
  showcase: "bg-cyan text-accent-foreground",
};

export function KindBadge({ kind, className = "" }: { kind: ImageKind; className?: string }) {
  const Icon = icons[kind];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold ${tones[kind]} ${className}`}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {kindInfo[kind].label}
    </span>
  );
}

export function KindLegend() {
  const shown: ImageKind[] = ["showcase", "concept", "ai"];
  const coming: ImageKind[] = [];
  return (
    <div className="glass rounded-3xl p-6">
      <h3 className="text-xl font-semibold">How to Read Our Picture Labels</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Pictures here show styles and design ideas. Your finished piece is built to your own
        character.
      </p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {shown.map((k) => (
          <li key={k}>
            <KindBadge kind={k} />
            <p className="mt-2 text-sm text-muted-foreground">{kindInfo[k].note}</p>
          </li>
        ))}
        {coming.map((k) => (
          <li key={k}>
            <KindBadge kind={k} />
            <p className="mt-2 text-sm text-muted-foreground">
              {kindInfo[k].note} <span className="text-foreground">None shown yet.</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
