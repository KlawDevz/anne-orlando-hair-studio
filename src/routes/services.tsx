import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PLANITY_URL } from "@/components/site/Header";
import { Marquee } from "@/components/site/Marquee";
import { useReveal } from "@/hooks/use-reveal";
import coupe from "@/assets/service-coupe.jpg";
import couleur from "@/assets/service-couleur.jpg";
import barbier from "@/assets/service-barbier.jpg";
import detailTools from "@/assets/detail-tools.jpg";
import { ArrowUpRight, Info } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Prestations — LES COIFFEURS Mirepoix" },
      {
        name: "description",
        content:
          "Coupe, couleur, balayage, kératine, extensions, perruques, barbier. Découvrez les prestations du salon LES COIFFEURS à Mirepoix.",
      },
      { property: "og:title", content: "Prestations — LES COIFFEURS Mirepoix" },
      { property: "og:description", content: "Toutes nos prestations femme, homme, technique et barbier." },
    ],
  }),
  component: ServicesPage,
});

const blocks = [
  {
    n: "I",
    img: coupe,
    eyebrow: "Femme & Homme",
    title: "Coupe & Coiffage",
    items: [
      "Coupes classiques & contemporaines",
      "Création de volume, décollement de racines",
      "Coiffages spécifiques : boucles, wavy",
      "Brushings & mises en forme",
    ],
  },
  {
    n: "II",
    img: couleur,
    eyebrow: "Technique",
    title: "Couleur & Lumière",
    items: [
      "Coloration L'Oréal Professionnel",
      "Mèches & balayage",
      "Décoloration",
      "Patines & soins repigmentants",
    ],
  },
  {
    n: "III",
    img: detailTools,
    eyebrow: "Soins d'auteur",
    title: "Soins & Transformations",
    items: [
      "Traitement à la kératine",
      "Lissage permanent",
      "Extensions capillaires & perruques",
    ],
  },
  {
    n: "IV",
    img: barbier,
    eyebrow: "Espace Barbier",
    title: "L'Atelier Barbier",
    items: [
      "Taille & entretien de la barbe",
      "Soins du visage masculins",
    ],
  },
] as const;

function ServicesPage() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <PageShell>
      <div ref={ref}>
        <section className="pt-40 pb-20 mx-auto max-w-[1200px] px-6">
          <div className="num flex items-center gap-4 reveal-on-scroll">
            <span>—</span>
            <span>Carte des prestations</span>
            <span className="text-gold">N°02</span>
          </div>
          <h1 className="mt-8 font-display font-light text-[clamp(3.5rem,11vw,11rem)] leading-[0.85] tracking-[-0.03em]">
            Le geste<br />
            <em className="italic text-shimmer">juste,</em><br />
            à chaque visite.
          </h1>
          <p className="mt-10 text-lg text-foreground/75 max-w-xl reveal-on-scroll">
            De la coupe signature aux transformations les plus pointues —
            un savoir-faire complet, exécuté avec passion.
          </p>
        </section>

        <div className="border-y border-border py-8 bg-bone overflow-hidden">
          <Marquee items={["Coupe", "Couleur", "Kératine", "Extensions", "Barbier"]} />
        </div>

        <section className="mx-auto max-w-[1400px] px-6 py-20">
          {blocks.map((b, i) => (
            <article
              key={b.title}
              className={`grid md:grid-cols-12 gap-10 md:gap-16 items-center py-20 border-b border-border last:border-0 reveal-on-scroll ${
                i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="md:col-span-6 group overflow-hidden">
                <img
                  src={b.img}
                  alt={b.title}
                  className="w-full aspect-[4/5] object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>
              <div className="md:col-span-6 md:px-8">
                <div className="num flex items-center gap-4">
                  <span>Acte</span>
                  <span className="text-gold text-2xl font-display italic">{b.n}</span>
                  <span>—</span>
                  <span>{b.eyebrow}</span>
                </div>
                <h2 className="mt-6 font-display font-light text-[clamp(2.5rem,6vw,5rem)] leading-[0.95]">
                  {b.title}
                </h2>
                <div className="hairline mt-8 w-24" />
                <ul className="mt-8 space-y-4">
                  {b.items.map((it) => (
                    <li key={it} className="flex gap-4 text-base text-foreground/85">
                      <span className="text-gold mt-3 inline-block h-px w-6 bg-gold" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        {/* Devis */}
        <section className="mx-auto max-w-5xl px-6 py-24">
          <div className="border border-gold/40 bg-card p-10 md:p-14 flex flex-col md:flex-row gap-8 items-start reveal-on-scroll">
            <Info size={32} className="text-gold shrink-0" strokeWidth={1.25} />
            <div>
              <p className="num text-gold">— Bon à savoir</p>
              <h3 className="mt-3 font-display text-3xl">Prestations techniques longues</h3>
              <p className="mt-4 text-foreground/80 leading-relaxed">
                Pour les prestations techniques longues (comme les permanentes),
                merci de nous contacter directement par téléphone ou de passer
                au salon pour un devis personnalisé.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="tel:0561689574"
                  className="inline-flex items-center gap-2 border border-foreground px-6 py-3 text-[11px] uppercase tracking-[0.3em] hover:bg-foreground hover:text-background transition"
                >
                  05 61 68 95 74
                </a>
                <a
                  href={PLANITY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-ink text-ivory px-6 py-3 text-[11px] uppercase tracking-[0.3em] hover:bg-gold hover:text-ink transition"
                >
                  Réserver en ligne <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
