import { PawPrint, Sparkle, Star } from "lucide-react";

const stars = [
  { top: "12%", left: "8%", size: 14, delay: "0s" },
  { top: "22%", left: "88%", size: 18, delay: "1.2s" },
  { top: "64%", left: "5%", size: 12, delay: "2.1s" },
  { top: "78%", left: "92%", size: 16, delay: "0.6s" },
  { top: "40%", left: "48%", size: 10, delay: "1.8s" },
  { top: "8%", left: "58%", size: 12, delay: "2.6s" },
];

/** Soft glowing shapes and tiny stars drifting behind a section. Decorative only. */
export function Decor({ paws = true }: { paws?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="animate-aurora absolute -left-40 -top-40 size-[34rem] rounded-full bg-blue/25 blur-3xl" />
      <div className="animate-aurora absolute -right-40 top-10 size-[30rem] rounded-full bg-pink/20 blur-3xl [animation-delay:-6s]" />
      <div className="animate-aurora absolute bottom-[-12rem] left-1/3 size-[30rem] rounded-full bg-cyan/15 blur-3xl [animation-delay:-11s]" />
      {stars.map((s, i) => (
        <Sparkle
          key={i}
          className="animate-twinkle absolute text-lavender"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: s.delay }}
        />
      ))}
      {paws && (
        <>
          <PawPrint className="animate-drift absolute left-[6%] top-[38%] size-10 -rotate-12 text-pink/30" />
          <PawPrint className="animate-drift absolute right-[8%] top-[55%] size-14 rotate-12 text-cyan/25 [animation-delay:-4s]" />
          <Star className="animate-drift absolute right-[22%] top-[14%] size-6 text-orange/40 [animation-delay:-2s]" />
        </>
      )}
    </div>
  );
}
