import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const PLANITY_URL = "https://www.planity.com/";

const navItems = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "Le Salon" },
  { to: "/services", label: "Prestations" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between gap-6">
        <Link to="/" className="group flex items-center gap-3 leading-none">
          <span className="text-gold font-mono text-[10px] tracking-[0.4em]">N°01</span>
          <span className="font-display text-xl tracking-[0.3em] text-foreground">
            LES&nbsp;COIFFEURS
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm tracking-wide text-foreground/75 hover:text-foreground transition-colors relative"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={PLANITY_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 border border-foreground px-5 py-2.5 text-xs uppercase tracking-[0.25em] text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
        >
          Prendre rendez-vous
        </a>

        <button
          aria-label="Menu"
          className="md:hidden p-2 -mr-2 text-foreground"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg border-t border-border mt-3">
          <div className="px-6 py-8 flex flex-col gap-6">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="font-display text-2xl text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={PLANITY_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex w-fit items-center border border-foreground px-5 py-2.5 text-xs uppercase tracking-[0.25em]"
            >
              Prendre rendez-vous
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export { PLANITY_URL };