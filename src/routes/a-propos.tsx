import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PLANITY_URL } from "@/components/site/Header";
import { Marquee } from "@/components/site/Marquee";
import { useReveal } from "@/hooks/use-reveal";
import aboutCraft from "@/assets/about-craft.jpg";
import heroSalon from "@/assets/hero-salon.jpg";
import heroPortrait from "@/assets/hero-portrait.jpg";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "Le Salon — LES COIFFEURS Mirepoix" },
      {
        name: "description",
        content:
          "LES COIFFEURS — Maison de coiffure haut de gamme à Mirepoix, dirigée par Anne-Laure & Orlando. Partenaire L'Oréal Professionnel.",
      },
      { property: "og:title", content: "Le Salon — LES COIFFEURS Mirepoix" },
      { property: "og:description", content: "Anne-Laure & Orlando : sur-mesure, écoute, excellence." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <PageShell>
      <div ref={ref}>
        {/* Hero */}
        <section className="pt-40 pb-20 mx-auto max-w-[1200px] px-6">
          <div className="num flex items-center gap-4 reveal-on-scroll">
            <span>Ch.</span>
            <span className="text-gold text-2xl font-display italic">I</span>
            <span>—</span>
            <span>La maison</span>
          </div>
          <h1 className="mt-8 font-display font-light text-[clamp(3.5rem,12vw,12rem)] leading-[0.85] tracking-[-0.03em]">
            Anne-Laure<br />
            <em className="italic text-shimmer">& Orlando.</em>
          </h1>
          <div className="mt-10 grid md:grid-cols-2 gap-10 items-end">
            <p className="text-lg leading-[1.7] text-foreground/80 max-w-xl reveal-on-scroll">
              Deux artisans, une même exigence : faire de chaque visite un
              instant d'élégance. LES COIFFEURS est né d'une passion partagée
              pour la coiffure d'auteur, à mi-chemin entre la précision technique
              et l'émotion du geste.
            </p>
            <div className="reveal-on-scroll">
              <p className="num">Société ANOR · Mirepoix · Depuis toujours</p>
            </div>
          </div>
        </section>

        {/* Image diptych with offset */}
        <section className="mx-auto max-w-[1400px] px-6 grid md:grid-cols-12 gap-6 mb-32">
          <div className="md:col-span-7 reveal-on-scroll">
            <img src={heroSalon} alt="Le salon" className="w-full aspect-[4/5] object-cover" loading="lazy" />
          </div>
          <div className="md:col-span-5 md:pt-24 reveal-on-scroll">
            <img src={aboutCraft} alt="Le geste" className="w-full aspect-[3/4] object-cover" loading="lazy" />
            <p className="num mt-4">Pl. 02 — Le geste</p>
          </div>
        </section>

        {/* Marquee */}
        <div className="border-y border-border py-8 bg-bone overflow-hidden">
          <Marquee items={["Sur-mesure", "Diagnostic", "L'Oréal Professionnel", "Détente"]} />
        </div>

        {/* Philosophy */}
        <section className="mx-auto max-w-[1100px] px-6 py-32">
          <div className="num flex items-center gap-4 reveal-on-scroll">
            <span>Ch.</span>
            <span className="text-gold text-2xl font-display italic">II</span>
            <span>—</span>
            <span>La philosophie</span>
          </div>
          <h2 className="mt-8 font-display font-light text-[clamp(2.5rem,7vw,6rem)] leading-[0.95]">
            Le sur-mesure,<br />
            <em className="italic">comme évidence.</em>
          </h2>

          <div className="mt-14 grid md:grid-cols-12 gap-10">
            <div className="md:col-span-7 space-y-8 text-lg leading-[1.75] text-foreground/80 reveal-on-scroll">
              <p>
                Avant chaque prestation, nous prenons le temps. Un diagnostic
                personnalisé permet de comprendre la nature de votre cheveu,
                votre mode de vie, vos envies — et d'imaginer ensemble la
                coiffure qui vous correspond vraiment.
              </p>
              <p>
                Cette approche, alliée à des produits d'exception signés{" "}
                <span className="text-gold">L'Oréal Professionnel</span>, nous
                permet d'offrir un résultat précis, durable, et fidèle
                à votre identité.
              </p>
              <p>
                Le salon est un cocon : matières nobles, lumière douce,
                attention au détail. Tout est pensé pour que vous vous y
                sentiez chez vous.
              </p>
            </div>

            <aside className="md:col-span-5 md:pl-10 md:border-l border-border space-y-8 reveal-on-scroll">
              {[
                ["I.", "Diagnostic", "Personnalisé avant chaque prestation"],
                ["II.", "Excellence", "Partenaires L'Oréal Professionnel"],
                ["III.", "Détente", "Un véritable moment pour soi"],
              ].map(([n, t, d]) => (
                <div key={t}>
                  <div className="flex items-baseline gap-4">
                    <span className="font-display italic text-gold text-3xl">{n}</span>
                    <span className="font-display text-2xl">{t}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground pl-12">{d}</p>
                </div>
              ))}
            </aside>
          </div>

          <div className="mt-20 flex flex-wrap gap-4 reveal-on-scroll">
            <a
              href={PLANITY_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-ink text-ivory px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-gold hover:text-ink transition"
            >
              Réserver une visite <ArrowUpRight size={16} />
            </a>
            <Link
              to="/services"
              className="inline-flex items-center gap-3 border border-foreground px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-foreground hover:text-background transition"
            >
              Voir les prestations
            </Link>
          </div>
        </section>

        {/* Final image full bleed */}
        <section className="relative mx-auto max-w-[1400px] px-6 mb-32">
          <div className="relative aspect-[16/9] overflow-hidden">
            <img src={heroPortrait} alt="" className="w-full h-full object-cover object-top" loading="lazy" />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
