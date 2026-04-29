import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PLANITY_URL } from "@/components/site/Header";
import { useReveal } from "@/hooks/use-reveal";
import { Phone, MapPin, Clock, Accessibility, CreditCard, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Horaires — LES COIFFEURS Mirepoix" },
      {
        name: "description",
        content:
          "Adresse, téléphone, horaires et accès du salon LES COIFFEURS à Mirepoix. Réservez en ligne ou contactez-nous au 05 61 68 95 74.",
      },
      { property: "og:title", content: "Contact — LES COIFFEURS Mirepoix" },
      { property: "og:description", content: "39 Cours Colonel Petitpied, 09500 Mirepoix — 05 61 68 95 74." },
    ],
  }),
  component: ContactPage,
});

const hours: Array<[string, string]> = [
  ["Lundi", "Fermé"],
  ["Mardi", "10:00 — 19:00"],
  ["Mercredi", "10:00 — 19:00"],
  ["Jeudi", "10:00 — 19:00"],
  ["Vendredi", "09:00 — 19:00"],
  ["Samedi", "09:00 — 18:00"],
  ["Dimanche", "Fermé"],
];

function ContactPage() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <PageShell>
      <div ref={ref}>
        <section className="pt-40 pb-20 mx-auto max-w-[1200px] px-6">
          <div className="num flex items-center gap-4 reveal-on-scroll">
            <span>—</span>
            <span>Visite & contact</span>
            <span className="text-gold">N°03</span>
          </div>
          <h1 className="mt-8 font-display font-light text-[clamp(3.5rem,12vw,12rem)] leading-[0.85] tracking-[-0.03em]">
            Venez<br />
            <em className="italic text-shimmer">nous rencontrer.</em>
          </h1>
        </section>

        <section className="mx-auto max-w-[1400px] px-6 grid md:grid-cols-12 gap-8 pb-24">
          {/* Left infos */}
          <div className="md:col-span-5 reveal-on-scroll">
            <div className="bg-card border border-border p-10 md:p-12 space-y-10">
              <div className="flex gap-5">
                <MapPin className="text-gold shrink-0 mt-1" strokeWidth={1.25} />
                <div>
                  <p className="num">— Adresse</p>
                  <p className="mt-3 font-display text-2xl leading-tight">
                    39 Cours Colonel Petitpied<br />
                    09500 Mirepoix
                  </p>
                  <a
                    href="https://maps.app.goo.gl/d9dsBo4mUevJosHg8"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm text-gold hover:underline underline-offset-4"
                  >
                    Itinéraire Google Maps →
                  </a>
                </div>
              </div>

              <div className="flex gap-5">
                <Phone className="text-gold shrink-0 mt-1" strokeWidth={1.25} />
                <div>
                  <p className="num">— Téléphone</p>
                  <a
                    href="tel:0561689574"
                    className="mt-3 block font-display text-3xl hover:text-gold transition"
                  >
                    05 · 61 · 68 · 95 · 74
                  </a>
                </div>
              </div>

              <div className="flex gap-5">
                <Clock className="text-gold shrink-0 mt-1" strokeWidth={1.25} />
                <div className="flex-1">
                  <p className="num">— Horaires</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {hours.map(([d, h]) => {
                      const closed = h === "Fermé";
                      return (
                        <li
                          key={d}
                          className="flex justify-between gap-6 border-b border-border/60 pb-2"
                        >
                          <span className="text-foreground/85">{d}</span>
                          <span className={closed ? "text-muted-foreground italic" : "text-foreground"}>
                            {h}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <a
                href={PLANITY_URL}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex justify-center items-center gap-3 bg-ink text-ivory px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-gold hover:text-ink transition"
              >
                Prendre rendez-vous en ligne <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Map + practical */}
          <div className="md:col-span-7 space-y-2 reveal-on-scroll">
            <iframe
              title="Plan du salon LES COIFFEURS à Mirepoix"
              src="https://www.google.com/maps?q=39+Cours+Colonel+Petitpied,+09500+Mirepoix&output=embed"
              className="w-full aspect-square md:aspect-[16/12] grayscale-[60%] contrast-[0.95]"
              loading="lazy"
            />
            <div className="grid sm:grid-cols-2 gap-2">
              <div className="bg-card border border-border p-8">
                <Accessibility className="text-gold" strokeWidth={1.25} />
                <p className="num mt-4">— Accessibilité PMR</p>
                <p className="mt-3 font-display text-xl leading-snug">
                  Parking, entrée et toilettes adaptés au fauteuil roulant.
                </p>
              </div>
              <div className="bg-card border border-border p-8">
                <CreditCard className="text-gold" strokeWidth={1.25} />
                <p className="num mt-4">— Paiement</p>
                <p className="mt-3 font-display text-xl leading-snug">
                  Cartes de crédit, débit & paiement sans contact acceptés.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
