import { createFileRoute, Link } from "@tanstack/react-router";
import { Gallery } from "@/components/site/Gallery";
import { InquiryForm } from "@/components/site/InquiryForm";
import { MyRequests } from "@/components/site/MyRequests";
import { Reveal } from "@/components/site/Reveal";
import { Container, PageHero } from "@/components/site/Section";
import { pageMeta, type AppPath } from "@/lib/brand";
import { itemsIn } from "@/lib/portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: pageMeta("About our brand", "Aetherpelt Creative Studio designs custom fursuits, original furry artwork and accessories. Our mascot Pim, a prism fox, stands for what we care about: colour, craft and honesty about what we show.") }),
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
      <PageHero eyebrow={"About"} title={"A studio built around characters"} intro={"Aetherpelt Creative Studio designs custom fursuits, original furry artwork and accessories. Our mascot Pim, a prism fox, stands for what we care about: colour, craft and honesty about what we show."} />
      <Container className="space-y-10 py-16">
        <Prose items={[["Craft first","Every piece is planned around the character it is for: shape, colour, comfort and expression."],["Honest pictures","We label every image. AI-made concepts are never shown as photographs or finished suits."],["Clear answers","We do not guess prices or dates. A person at the studio replies to each request."]]} />
      </Container>
    </>
  );
}
