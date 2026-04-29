import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PLANITY_URL } from "@/components/site/Header";
import { Marquee } from "@/components/site/Marquee";
import { useReveal } from "@/hooks/use-reveal";
import heroPortrait from "@/assets/hero-portrait.jpg";
import heroSalon from "@/assets/hero-salon.jpg";
import aboutCraft from "@/assets/about-craft.jpg";
import detailTools from "@/assets/detail-tools.jpg";
import { ArrowUpRight, Star } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LES COIFFEURS — Maison de coiffure à Mirepoix" },
      {
        name: "description",
        content:
          "Maison de coiffure haut de gamme à Mirepoix. Anne-Laure & Orlando : sur-mesure, L'Oréal Professionnel, diagnostic personnalisé.",
      },
      { property: "og:title", content: "LES COIFFEURS — Maison de coiffure à Mirepoix" },
      {
        property: "og:description",
        content: "Sur-mesure, L'Oréal Professionnel — Anne-Laure & Orlando.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <PageShell>
      <div ref={ref}>
        {/* HERO — split editorial */}
        <section className="relative min-h-screen pt-28 md:pt-32 overflow-hidden grain">
          <div className="mx-auto max-w-[1400px] px-6 grid md:grid-cols-12 gap-8 items-end pb-16">
            {/* Left text column */}
            <div className="md:col-span-7 relative z-10">
              <div className="flex items-center gap-4 num">
                <span>—</span>
                <span>Mirepoix · 09500</span>
                <span className="text-gold">N°01</span>
              </div>

              <h1 className="mt-8 font-display font-light text-[clamp(3.5rem,11vw,11rem)] leading-[0.88] tracking-[-0.03em]">
                <span className="block animate-[fade-up_1s_ease-out]">L'art</span>
                <span className="block italic text-shimmer animate-[fade-up_1.1s_ease-out_0.15s_both]">
                  délicat
                </span>
                <span className="block animate-[fade-up_1.2s_ease-out_0.3s_both]">
                  du cheveu.
                </span>
              </h1>

              <div className="mt-12 flex flex-wrap items-center gap-6 reveal-on-scroll">
                <a
                  href={PLANITY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 bg-ink text-ivory px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-gold hover:text-ink transition-all duration-500"
                >
                  Prendre rendez-vous
                  <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <Link
                  to="/services"
                  className="text-[11px] uppercase tracking-[0.3em] border-b border-foreground pb-1 hover:text-gold hover:border-gold transition"
                >
                  Découvrir le savoir-faire
                </Link>
              </div>

              <p className="mt-12 max-w-md text-[15px] leading-[1.7] text-foreground/70 reveal-on-scroll">
                Anne-Laure & Orlando vous reçoivent dans une maison pensée
                comme un écrin. Chaque visite commence par un diagnostic —
                pour révéler la coiffure qui vous appartient déjà.
              </p>
            </div>

            {/* Right image column */}
            <div className="md:col-span-5 relative">
              <div className="relative aspect-[3/4] overflow-hidden animate-[reveal_1.1s_cubic-bezier(0.7,0,0.2,1)_0.4s_both]">
                <img
                  src={heroPortrait}
                  alt="Portrait éditorial — LES COIFFEURS"
                  className="w-full h-full object-cover"
                  width={1024}
                  height={1536}
                />
              </div>
              <div className="absolute -bottom-4 -left-4 md:-left-12 bg-ivory border border-border px-5 py-4 shadow-soft">
                <p className="num">Édition</p>
                <p className="font-display italic text-2xl">Printemps · Été</p>
              </div>
            </div>
          </div>

          {/* Bottom marquee */}
          <div className="border-y border-border py-6 mt-8">
            <Marquee items={["Sur-mesure", "L'Oréal Professionnel", "Balayage", "Kératine", "Barbier", "Couleur d'auteur"]} />
          </div>
        </section>

        {/* CHAPTER I — concept */}
        <section className="mx-auto max-w-[1400px] px-6 py-32 md:py-44 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 md:col-start-1 reveal-on-scroll">
            <img
              src={aboutCraft}
              alt="Le geste"
              className="w-full aspect-[4/5] object-cover shadow-elegant"
              loading="lazy"
            />
          </div>

          <div className="md:col-span-6 md:col-start-7 reveal-on-scroll">
            <div className="flex items-center gap-4 num">
              <span>Ch.</span>
              <span className="text-gold text-2xl font-display italic">I</span>
              <span>—</span>
              <span>Le concept</span>
            </div>

            <h2 className="mt-8 font-display font-light text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.02em]">
              Un moment<br />
              <em className="italic font-light text-shimmer">suspendu,</em><br />
              pensé pour vous.
            </h2>

            <div className="hairline mt-12 w-32" />

            <p className="mt-10 text-lg leading-[1.7] text-foreground/80 max-w-xl">
              Notre maison cultive une approche rare : prendre le temps. Comprendre
              la nature de votre cheveu, votre rythme, vos envies. Et façonner,
              geste après geste, une coiffure qui vous appartient.
            </p>

            <div className="mt-12 grid grid-cols-3 gap-px bg-border max-w-lg">
              {[
                ["12", "Années"],
                ["∞", "Sur-mesure"],
                ["4.9", "Google"],
              ].map(([n, l]) => (
                <div key={l} className="bg-background p-6">
                  <p className="font-display text-4xl text-gold">{n}</p>
                  <p className="num mt-2">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WIDE marquee — italic */}
        <div className="border-y border-border py-10 bg-bone overflow-hidden">
          <Marquee items={["Anne-Laure", "Orlando", "Mirepoix"]} />
        </div>

        {/* CHAPTER II — services magazine */}
        <section className="py-32 md:py-44 mx-auto max-w-[1400px] px-6">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-20 reveal-on-scroll">
            <div>
              <div className="flex items-center gap-4 num">
                <span>Ch.</span>
                <span className="text-gold text-2xl font-display italic">II</span>
                <span>—</span>
                <span>Les prestations</span>
              </div>
              <h2 className="mt-6 font-display font-light text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95]">
                Le savoir-faire,<br />
                <em className="italic">en quatre actes.</em>
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] border-b border-foreground pb-1 hover:text-gold hover:border-gold transition"
            >
              Tout voir <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-12 gap-px bg-border">
            {[
              { n: "01", t: "Coupe", s: "Femme · Homme · Volume · Wavy", img: detailTools, span: "md:col-span-7" },
              { n: "02", t: "Couleur", s: "Coloration · Mèches · Balayage", img: heroPortrait, span: "md:col-span-5" },
              { n: "03", t: "Soins", s: "Kératine · Lissage · Extensions", img: aboutCraft, span: "md:col-span-5" },
              { n: "04", t: "Barbier", s: "Taille · Entretien · Soin de la barbe", img: heroSalon, span: "md:col-span-7" },
            ].map((b) => (
              <article key={b.n} className={`group relative ${b.span} bg-background overflow-hidden`}>
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={b.img}
                    alt={b.t}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <div className="p-8 md:p-10 flex items-end justify-between gap-4">
                  <div>
                    <p className="num text-gold">N° {b.n}</p>
                    <h3 className="mt-3 font-display text-4xl md:text-5xl">{b.t}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{b.s}</p>
                  </div>
                  <ArrowUpRight size={28} className="text-foreground/40 group-hover:text-gold transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CHAPTER III — testimonial monumental */}
        <section className="relative py-40 mx-auto max-w-7xl px-6 text-center overflow-hidden">
          <div className="absolute inset-0 -z-10 grain" />
          <div className="num flex items-center justify-center gap-4 reveal-on-scroll">
            <span>Ch.</span>
            <span className="text-gold text-2xl font-display italic">III</span>
            <span>—</span>
            <span>La parole</span>
          </div>

          <div className="mt-10 flex justify-center gap-1 text-gold reveal-on-scroll">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
            ))}
          </div>

          <blockquote className="mt-12 font-display italic font-light text-[clamp(2rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.01em] max-w-5xl mx-auto reveal-on-scroll">
            <span className="text-gold">“</span>
            Une équipe à l'écoute, un résultat à la hauteur — chaque visite
            est un moment privilégié.
            <span className="text-gold">”</span>
          </blockquote>

          <div className="mt-14 inline-flex items-center gap-6 reveal-on-scroll">
            <span className="hairline w-16" />
            <span className="num">4,9 / 5 sur Google · Avis vérifiés</span>
            <span className="hairline w-16" />
          </div>

          <div className="mt-6 reveal-on-scroll">
            <a
              href="https://maps.app.goo.gl/d9dsBo4mUevJosHg8"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gold hover:underline underline-offset-4"
            >
              Voir tous les avis →
            </a>
          </div>
        </section>

        {/* CTA — full bleed dark */}
        <section className="relative mx-auto max-w-[1400px] px-6 pb-32">
          <div className="relative bg-ink text-ivory overflow-hidden grain">
            <div className="absolute inset-0 opacity-25 mix-blend-screen">
              <img src={heroPortrait} alt="" className="w-full h-full object-cover object-top" loading="lazy" />
            </div>
            <div className="relative z-10 px-8 md:px-20 py-24 md:py-36 text-center">
              <p className="num !text-gold">— Réservation —</p>
              <h2 className="mt-8 font-display font-light text-[clamp(2.5rem,8vw,7rem)] leading-[0.95]">
                Offrez-vous<br />
                <em className="italic text-shimmer">l'expérience.</em>
              </h2>
              <a
                href={PLANITY_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-14 inline-flex items-center gap-3 bg-ivory text-ink px-10 py-5 text-[11px] uppercase tracking-[0.3em] hover:bg-gold transition"
              >
                Prendre rendez-vous <ArrowUpRight size={16} />
              </a>
              <p className="mt-6 text-sm text-ivory/50">ou par téléphone — 05 61 68 95 74</p>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
