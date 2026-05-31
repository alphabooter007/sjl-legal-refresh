import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import partner2 from "@/assets/partner-2.jpg";

export const Route = createFileRoute("/team/antoine-fortier-grethen")({
  component: AntoinePage,
  head: () => ({
    meta: [
      { title: "Antoine Fortier Grethen — Partner, Head of Fund Finance — SJL" },
      { name: "description", content: "Partner and Head of the Fund Finance practice of SJL Jimenez Lunz. Dual-qualified in Paris and Luxembourg." },
    ],
  }),
});

function AntoinePage() {
  return (
    <PageLayout>
      <section className="container-narrow pt-24 pb-12">
        <Link to="/team" className="link-arrow text-sm">← Back to team</Link>
      </section>

      <section className="container-narrow pb-24 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div className="aspect-square overflow-hidden bg-surface-2">
            <img
              src={partner2}
              alt="Portrait of Antoine Fortier Grethen"
              className="w-full h-full object-cover"
              style={{ filter: "grayscale(100%) brightness(1.05)" }}
            />
          </div>
          <div className="mt-8 border border-border p-6 bg-surface-2 space-y-4">
            <div>
              <div className="eyebrow mb-1">Position</div>
              <p className="text-ink">Partner — Head of Fund Finance</p>
            </div>
            <div>
              <div className="eyebrow mb-1">Bar admissions</div>
              <p className="text-ink-secondary text-sm">Paris &amp; Luxembourg — "avocat à la Cour"</p>
            </div>
            <div>
              <div className="eyebrow mb-1">Languages</div>
              <p className="text-ink-secondary text-sm">French, English</p>
            </div>
            <div>
              <div className="eyebrow mb-1">Contact</div>
              <a href="mailto:antoine.fortier@sjl-legal.com" className="!text-accent text-sm">antoine.fortier@sjl-legal.com</a>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 space-y-6">
          <div className="eyebrow">Senior Team</div>
          <h1 className="text-ink">Antoine Fortier Grethen</h1>
          <p className="text-accent italic text-lg">
            Partner &amp; Head of the Fund Finance practice of SJL.
          </p>

          <div className="space-y-5 text-ink-secondary text-lg pt-4">
            <p>
              Antoine Fortier Grethen is Partner and Head of the Fund Finance practice of SJL. He is admitted to the Bars of Paris and Luxembourg as <em>"avocat à la Cour"</em> and is dual-qualified to advise on both French and Luxembourg law.
            </p>
            <p>
              Antoine has developed a market-leading expertise in fund financing transactions — subscription / capital call facilities, NAV facilities, hybrid facilities, GP and management fee financings, and umbrella facilities — for the most active sponsors, lenders and alternative investment fund managers operating in Luxembourg and across Europe.
            </p>
            <p>
              He regularly advises top tier international banks, debt funds and private equity sponsors on the structuring, negotiation and implementation of bespoke fund finance solutions, with a particular focus on complex multi-jurisdictional structures involving Luxembourg vehicles. His commercial approach and deep knowledge of the alternative investment fund industry have made him a reference point in the market.
            </p>
            <p>
              Antoine speaks regularly at industry conferences on fund finance and contributes to leading publications on Luxembourg market trends in the asset management sector.
            </p>
          </div>

          <div className="pt-6 border-t border-border">
            <div className="eyebrow mb-4">Areas of expertise</div>
            <ul className="grid sm:grid-cols-2 gap-2 text-ink-secondary">
              <li>· Fund Finance</li>
              <li>· Subscription / Capital Call facilities</li>
              <li>· NAV &amp; Hybrid facilities</li>
              <li>· Banking &amp; Finance</li>
              <li>· Private Equity &amp; Investment Funds</li>
              <li>· Cross-border structured lending</li>
            </ul>
          </div>

          <div className="pt-6 border-t border-border">
            <div className="eyebrow mb-4">Education</div>
            <ul className="space-y-1 text-ink-secondary">
              <li>Master of Laws — Université Panthéon-Assas (Paris II)</li>
              <li>LL.M. — Business &amp; Banking Law</li>
            </ul>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
