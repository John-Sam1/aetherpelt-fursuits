import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import mascot from "@/assets/mascot.webp.asset.json";
import { Decor } from "@/components/site/Decor";
import { Gallery } from "@/components/site/Gallery";
import { KindBadge } from "@/components/site/KindBadge";
import { Reveal } from "@/components/site/Reveal";
import { Container, Eyebrow, SectionHeading } from "@/components/site/Section";
import { brand, pageMeta } from "@/lib/brand";
import { lineupImage, portfolio } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({ meta: pageMeta("Custom fursuits and furry art", brand.description) }),
  component: Index,
});

const services = [
  { to: "/fursuits", title: "Custom fursuits", text: "Full suits, partials, heads, kemono and toony styles." },
  { to: "/artwork", title: "Furry artwork", text: "Illustrations, paintings, reference sheets and portraits." },
  { to: "/accessories", title: "Accessories", text: "Tails, paws, ears and wearable pieces, made to order." },
  { to: "/commissions", title: "Commissions", text: "Tell us about your character and what you would like made." },
] as const;

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-night pb-20 pt-32 sm:pt-40">
        <Decor />
        <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Eyebrow>Fursuits · Artwork · Accessories</Eyebrow>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] sm:text-6xl md:text-7xl">
              Where imagination gets <em className="text-rainbow">furry.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Bringing characters, creativity, and imagination to life through custom fursuits,
              original artwork, and unforgettable creations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/universe" className="btn-rainbow">Explore our universe</Link>
              <Link to="/order" className="btn-glass">Create your custom fursuit</Link>
              <Link to="/commissions" className="btn-glass">Commission artwork</Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative mx-auto w-full max-w-sm"
          >
            <img
              src={mascot.url}
              alt={`${brand.mascot}, the Aetherpelt prism fox mascot, waving`}
              width={900}
              height={1200}
              fetchPriority="high"
              className="animate-drift h-auto w-full drop-shadow-2xl"
            />
            <KindBadge kind="ai" className="absolute bottom-2 left-1/2 -translate-x-1/2" />
          </motion.div>
        </Container>
      </section>

      <Container className="py-20">
        <SectionHeading eyebrow="Our services" title="Four ways to bring a character to life" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.to} delay={i * 0.08}>
              <Link to={s.to} className="glass gradient-border block h-full rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1">
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      <Container className="py-10">
        <Reveal className="relative overflow-hidden rounded-3xl border border-border">
          <img src={lineupImage.src} alt="Five Aetherpelt full suit character concepts side by side" width={lineupImage.width} height={lineupImage.height} loading="lazy" className="h-auto w-full" />
          <KindBadge kind="concept" className="absolute left-4 top-4" />
        </Reveal>
      </Container>

      <Container className="py-20">
        <SectionHeading eyebrow="Portfolio" title="A first look at the universe" intro="Every picture is labelled so you always know what you are looking at." />
        <div className="mt-10">
          <Gallery items={portfolio.slice(0, 6)} />
        </div>
        <div className="mt-8 text-center">
          <Link to="/universe" className="btn-rainbow">See the full gallery</Link>
        </div>
      </Container>
    </>
  );
}
