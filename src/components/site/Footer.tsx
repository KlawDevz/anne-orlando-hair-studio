import { Link } from "@tanstack/react-router";
import { PLANITY_URL } from "./Header";

const hours: Array<[string, string]> = [
  ["Lundi", "Fermé"],
  ["Mardi – Jeudi", "10:00 — 19:00"],
  ["Vendredi", "09:00 — 19:00"],
  ["Samedi", "09:00 — 18:00"],
  ["Dimanche", "Fermé"],
];

export function Footer() {
  return (
    <footer className="bg-ink text-ivory mt-32">
      <div className="mx-auto max-w-7xl px-6 py-20 grid gap-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="font-display text-2xl tracking-[0.25em]">LES COIFFEURS</div>
          <p className="mt-4 text-sm text-ivory/60 leading-relaxed">
            Société ANOR.<br />
            Anne-Laure & Orlando.<br />
            Salon de coiffure haut de gamme.
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gold">
            ★ 4,9 / 5 sur Google
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Adresse</h4>
          <p className="text-sm text-ivory/80 leading-relaxed">
            39 Cours Colonel Petitpied<br />
            09500 Mirepoix<br />
            France
          </p>
          <a
            href="tel:0561689574"
            className="mt-5 inline-block text-sm text-ivory/80 hover:text-gold transition"
          >
            05 61 68 95 74
          </a>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Horaires</h4>
          <ul className="space-y-2 text-sm text-ivory/80">
            {hours.map(([d, h]) => (
              <li key={d} className="flex justify-between gap-4">
                <span>{d}</span>
                <span className="text-ivory/60">{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Naviguer</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="text-ivory/80 hover:text-gold">Accueil</Link></li>
            <li><Link to="/a-propos" className="text-ivory/80 hover:text-gold">Le Salon</Link></li>
            <li><Link to="/services" className="text-ivory/80 hover:text-gold">Prestations</Link></li>
            <li><Link to="/contact" className="text-ivory/80 hover:text-gold">Contact</Link></li>
          </ul>
          <a
            href={PLANITY_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center border border-gold px-5 py-2.5 text-xs uppercase tracking-[0.25em] text-gold hover:bg-gold hover:text-ink transition"
          >
            Réserver en ligne
          </a>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-ivory/40">
          <p>© {new Date().getFullYear()} LES COIFFEURS — Société ANOR. Tous droits réservés.</p>
          <p>Partenaire L'Oréal Professionnel</p>
        </div>
      </div>
    </footer>
  );
}