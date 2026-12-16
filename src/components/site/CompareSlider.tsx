import { MoveHorizontal } from "lucide-react";
import { useState } from "react";

export function CompareSlider({
  before,
  after,
  beforeLabel,
  afterLabel,
}: {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
}) {
  const [pos, setPos] = useState(50);
  return (
    <div className="gradient-border relative aspect-square w-full overflow-hidden rounded-3xl bg-card select-none">
      <img src={after} alt={afterLabel} width={1024} height={1024} loading="lazy" className="absolute inset-0 size-full object-cover" />
      <img
        src={before}
        alt={beforeLabel}
        width={1024}
        height={1024}
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <span className="absolute left-3 top-3 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold">
        {beforeLabel}
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold">
        {afterLabel}
      </span>
      <div aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-foreground" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-foreground text-background shadow-lg">
          <MoveHorizontal className="size-5" />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Slide to compare the careful build with the careless build"
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
