import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout, PageHero, VisualBreak } from "@/components/PageLayout";
import photoFirm from "@/assets/photo-firm.jpg";
import artStone from "@/assets/art-stone.jpg";
import badgeChambers from "@/assets/badge-chambers-2024.jpg";
import badgeLegal500 from "@/assets/badge-legal500-2024.jpg";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "The Firm — SJL Jimenez Lunz" },
      { name: "description", content: "SJL is a high-end independent business law firm renowned for its savoir faire and reliability." },
    ],
  }),
});

const stats = [
  { k: "2010", v: "Founded in Luxembourg" },
  { k: "6", v: "Core practice areas" },
  { k: "Tier 1", v: "Chambers · Legal 500 · IFLR1000" },
];

function AboutPage() {
  return (
    <PageLayout>
      <div className="-mt-20">
        <PageHero
          image={photoFirm}
          eyebrow="About SJL"
          title="A high-end independent business law firm in Luxembourg."
          intro="Built since 2010 around savoir faire, reliability and an independent vision of business law."
        />
      </div>

      <section className="container-narrow py-24 md:py-32 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-8 space-y-6 text-ink-secondary text-lg">
          <p className="text-ink">
            SJL is a high-end independent business law firm renowned for its <em className="not-italic text-accent">savoir faire</em> and reliability. The firm has been created in 2010 as an independent alternative investment funds, finance, corporate and insolvency &amp; restructuring boutique law firm to fill the increasing need of local legal advice of institutional and corporate clients.
          </p>
          <p>
            SJL provides the highest level of legal services to leading institutional clients, European and national public institutions, major corporate groups and high net worth individuals in complex cross-border transactions on various aspects of Luxembourg business law, including corporate M&amp;A, banking &amp; finance, structured finance, capital markets, securitisations, public offerings and private placements of securities, alternative investment vehicles (SIFs and SICARs) and restructuring &amp; insolvency.
          </p>
          <p>
            SJL is on the panel of many top international law firms and institutional and corporate clients. Chambers Europe, Legal 500 and IFLR1000 qualify SJL as a <span className="text-ink">"Leading Law Firm."</span>
          </p>
        </div>
        <aside className="md:col-span-4 space-y-6">
          <div className="border border-border p-6 bg-surface-2">
            <div className="eyebrow mb-3">Recognition</div>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>Chambers Europe 2024</li>
              <li>Legal 500 EMEA 2024</li>
              <li>IFLR1000</li>
            </ul>
          </div>
          <div className="border border-border p-6">
            <div className="eyebrow mb-3">See also</div>
            <ul className="space-y-2 text-sm">
              <li><Link to="/practices" className="!text-ink hover:!text-accent">SJL Practices →</Link></li>
              <li><Link to="/track-record" className="!text-ink hover:!text-accent">SJL Track Record →</Link></li>
              <li><Link to="/values" className="!text-ink hover:!text-accent">SJL Values →</Link></li>
              <li><Link to="/news" className="!text-ink hover:!text-accent">SJL News →</Link></li>
            </ul>
          </div>
        </aside>
      </section>

      <section className="bg-surface-2 border-y border-border">
        <div className="container-narrow py-20 md:py-24">
          <div className="eyebrow mb-10 text-center">Recognised by</div>
          <div className="grid sm:grid-cols-2 gap-8 md:gap-12 max-w-3xl mx-auto items-center">
            <a href="https://chambers.com/" target="_blank" rel="noopener noreferrer" className="block group">
              <div className="bg-background border border-border p-8 transition-shadow group-hover:shadow-lg">
                <img
                  src={badgeChambers}
                  alt="SJL Jimenez Lunz — Ranked in Chambers Europe 2024"
                  className="w-full h-auto max-h-64 object-contain mx-auto"
                  loading="lazy"
                />
              </div>
              <p className="mt-4 text-center text-sm text-ink-muted tracking-wide">Chambers Europe 2024</p>
            </a>
            <a href="https://www.legal500.com/" target="_blank" rel="noopener noreferrer" className="block group">
              <div className="bg-background border border-border p-8 transition-shadow group-hover:shadow-lg">
                <img
                  src={badgeLegal500}
                  alt="SJL Jimenez Lunz — Leading Firm, Legal 500 EMEA 2024"
                  className="w-full h-auto max-h-64 object-contain mx-auto"
                  loading="lazy"
                />
              </div>
              <p className="mt-4 text-center text-sm text-ink-muted tracking-wide">Legal 500 EMEA 2024</p>
            </a>
          </div>
        </div>
      </section>

      <VisualBreak image={artStone} />

      <section className="container-narrow py-24 md:py-32">
        <div className="eyebrow mb-6">In numbers</div>
        <dl className="grid sm:grid-cols-3 gap-px bg-border">
          {stats.map((s) => (
            <div key={s.k} className="bg-background p-8 md:p-10 transition-colors hover:bg-surface-2">
              <dt className="font-serif text-4xl text-ink">{s.k}</dt>
              <dd className="mt-3 text-sm text-ink-muted tracking-wide">{s.v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </PageLayout>
  );
}
