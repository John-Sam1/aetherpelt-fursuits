import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Gallery } from "@/components/site/Gallery";
import { KindLegend } from "@/components/site/KindBadge";
import { Container, PageHero } from "@/components/site/Section";
import { pageMeta } from "@/lib/brand";
import { categories, portfolio } from "@/lib/portfolio";

const intro = "Fursuit concepts, artwork and accessories in one gallery. Filter by category and open any picture for details.";

export const Route = createFileRoute("/universe")({
  head: () => ({ meta: pageMeta("Explore our universe", intro) }),
  component: Universe,
});

function Universe() {
  const [active, setActive] = useState("All");
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Explore our universe" intro={intro} />
      <Container className="space-y-12 py-16">
        <Gallery items={portfolio} filters={categories} active={active} onFilter={setActive} />
        <KindLegend />
      </Container>
    </>
  );
}
