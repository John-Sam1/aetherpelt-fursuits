import { createFileRoute, Link } from "@tanstack/react-router";
import { Gallery } from "@/components/site/Gallery";
import { InquiryForm } from "@/components/site/InquiryForm";
import { MyRequests } from "@/components/site/MyRequests";
import { Reveal } from "@/components/site/Reveal";
import { Container, PageHero } from "@/components/site/Section";
import { pageMeta, type AppPath } from "@/lib/brand";
import { itemsIn } from "@/lib/portfolio";

export const Route = createFileRoute("/accessories")({
  head: () => ({ meta: pageMeta("Accessories shop", "Tails, paws, ears, head accessories, wearable merchandise and custom accessories. Each piece is made to order, so prices are quoted by a person at the studio rather than listed here.") }),
  component: Page,
});

function Prose({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map(([title, text], i) => (
        <Reveal key={title} delay={i * 0.06} className="glass rounded-3xl p-6">
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
        </Reveal>
      ))}
    </div>
  );
}

function Cta({ to, label }: { to: AppPath; label: string }) {
  return (
    <div className="text-center">
      <Link to={to} className="btn-rainbow">
        {label}
      </Link>
    </div>
  );
}

void [Gallery, InquiryForm, MyRequests, Prose, Cta, itemsIn];

function Page() {
  return (
    <>
      <PageHero eyebrow={"Accessories"} title={"Small pieces, big personality"} intro={"Tails, paws, ears, head accessories, wearable merchandise and custom accessories. Each piece is made to order, so prices are quoted by a person at the studio rather than listed here."} />
      <Container className="space-y-10 py-16">
        <Gallery items={itemsIn("Accessories")} /><Cta to="/commissions" label="Request an accessory quote" />
      </Container>
    </>
  );
}
