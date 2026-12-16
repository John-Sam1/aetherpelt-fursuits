import { createFileRoute } from "@tanstack/react-router";
import good from "@/assets/quality-good.webp.asset.json";
import poor from "@/assets/quality-poor.webp.asset.json";
import { CompareSlider } from "@/components/site/CompareSlider";
import { KindBadge } from "@/components/site/KindBadge";
import { Container, PageHero } from "@/components/site/Section";
import { pageMeta } from "@/lib/brand";

const intro = "What to look for in a well-made fursuit, and how to spot a misleading listing. Price alone does not decide quality.";

export const Route = createFileRoute("/quality-guide")({
  head: () => ({ meta: pageMeta("Real vs. fake quality guide", intro) }),
  component: Guide,
});

const points: [string, string, string][] = [
  ["Fur material", "Dense, soft, evenly trimmed pile", "Thin, shiny or patchy pile with backing showing"],
  ["Stitching", "Tight, hidden seams", "Loose threads and visible, uneven seams"],
  ["Head construction", "Symmetrical shape that holds its form", "Lumpy or lopsided shape"],
  ["Eyes", "Clear, well-set eyes with good vision", "Flat, misaligned or cloudy eyes"],
  ["Ventilation", "Planned airflow through mouth and mesh", "No airflow, heat builds quickly"],
  ["Comfort", "Lined and fitted to the wearer", "Scratchy, unlined, poor fit"],
  ["Finishing", "Clean edges, neat markings", "Rough edges, blotchy markings"],
  ["Durability", "Reinforced stress points", "Seams that pull apart with normal wear"],
];

function Guide() {
  return (
    <>
      <PageHero eyebrow="Quality guide" title="Know the difference. Choose quality." intro={intro} />
      <Container className="grid gap-10 py-16 lg:grid-cols-2">
        <div>
          <CompareSlider before={good.url} after={poor.url} beforeLabel="Careful build" afterLabel="Careless build" />
          <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <KindBadge kind="ai" /> Illustrative example, not a photograph of any real maker's work.
          </p>
        </div>
        <div className="space-y-4">
          {points.map(([name, yes, no]) => (
            <div key={name} className="glass rounded-2xl p-4">
              <h2 className="font-sans text-base font-semibold">{name}</h2>
              <p className="mt-1 text-sm text-cyan">Look for: {yes}</p>
              <p className="text-sm text-muted-foreground">Be careful with: {no}</p>
            </div>
          ))}
          <p className="text-sm leading-relaxed text-muted-foreground">
            To check a listing, ask for unedited photos of work the seller made themselves, look for
            the same suit in other people's photos, and be wary of AI-made pictures presented as
            finished products. An affordable suit is not automatically a poor one.
          </p>
        </div>
      </Container>
    </>
  );
}
