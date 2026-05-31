import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import logoDark from "@/assets/sjl-logo.png";
import logoLight from "@/assets/sjl-logo-light.png";

const nav = [
  { to: "/about", label: "The Firm" },
  { to: "/practices", label: "Practices" },
  { to: "/sectors", label: "Sectors" },
  { to: "/values", label: "Values" },
  { to: "/team", label: "Team" },
  { to: "/career", label: "Career" },
  { to: "/track-record", label: "Track Record" },
  { to: "/credits", label: "Credits" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Header is transparent only on the homepage hero (before scroll).
  // On every other route it is always solid so the logo & nav stay visible.
  const transparent = isHome && !scrolled && !open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        transparent ? "bg-transparent" : "bg-background/95 backdrop-blur border-b border-border"
      }`}
    >
      <div className="container-narrow flex items-center justify-between h-20">
        <Link to="/" className="flex items-center !text-ink hover:!text-ink" onClick={() => setOpen(false)} aria-label="SJL Jimenez Lunz — Home">
          <img
            src={transparent ? logoLight : logoDark}
            alt="SJL Jimenez Lunz Law Firm Luxembourg"
            className="h-14 md:h-16 w-auto transition-opacity"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`text-sm font-medium tracking-wide ${
                transparent
                  ? "!text-background/90 hover:!text-accent"
                  : "!text-ink-secondary hover:!text-accent"
              }`}
              activeProps={{ className: "!text-accent" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="lg:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`block w-6 h-px transition-transform ${transparent ? "bg-background" : "bg-ink"} ${open ? "translate-y-[6px] rotate-45" : ""}`} />
          <span className={`block w-6 h-px transition-opacity ${transparent ? "bg-background" : "bg-ink"} ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px transition-transform ${transparent ? "bg-background" : "bg-ink"} ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="lg:hidden fixed inset-0 top-20 bg-background overflow-y-auto">
          <nav className="container-narrow py-12 flex flex-col gap-6">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="!text-ink hover:!text-accent text-2xl font-serif"
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
