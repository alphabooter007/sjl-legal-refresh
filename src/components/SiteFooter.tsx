import { Link } from "@tanstack/react-router";
import logoLight from "@/assets/sjl-logo-light.png";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-background mt-32">
      <div className="container-narrow py-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img
            src={logoLight}
            alt="SJL Jimenez Lunz"
            className="h-14 w-auto mb-5"
          />
          <div className="text-[0.75rem] tracking-[0.08em] uppercase text-background/60 mb-6">
            Law Firm · Luxembourg
          </div>
          <p className="text-sm text-background/70 leading-relaxed">
            High-end independent business law firm renowned for its savoir faire and reliability since 2010.
          </p>
        </div>

        <div>
          <div className="eyebrow !text-accent mb-4">Office</div>
          <address className="not-italic text-sm text-background/80 leading-relaxed">
            2, rue Heine<br />
            L-1720 Luxembourg<br /><br />
            T. +352 246 185 201<br />
            F. +352 246 185 2050<br />
            <a href="mailto:info@sjl-legal.com" className="!text-accent hover:!text-background">
              info@sjl-legal.com
            </a>
          </address>
        </div>

        <div>
          <div className="eyebrow !text-accent mb-4">Site</div>
          <ul className="space-y-2 text-sm">
            {[
              ["/about", "The Firm"],
              ["/practices", "Practices"],
              ["/sectors", "Sectors"],
              ["/values", "Values"],
              ["/team", "Team"],
              ["/career", "Career"],
              ["/track-record", "Track Record"],
              ["/credits", "Credits & Awards"],
              ["/news", "News"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="!text-background/80 hover:!text-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="eyebrow !text-accent mb-4">Find Us</div>
          <div className="aspect-[4/3] border border-background/10 overflow-hidden">
            <iframe
              title="2 rue Heine, Luxembourg"
              src="https://www.google.com/maps?q=2%20rue%20Heine%2C%20L-1720%20Luxembourg&output=embed"
              className="w-full h-full"
              style={{ filter: "grayscale(100%) invert(0.92) contrast(0.9)" }}
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="container-narrow py-6 flex flex-col md:flex-row gap-3 justify-between items-center text-xs text-background/60">
          <div>© SJL Jimenez Lunz {new Date().getFullYear()}</div>
          <div className="flex gap-6">
            <a href="#" className="!text-background/60 hover:!text-accent">Privacy</a>
            <a href="#" className="!text-background/60 hover:!text-accent">Cookies</a>
            <a href="#" className="!text-background/60 hover:!text-accent">Imprint</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
