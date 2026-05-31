import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import partner1 from "@/assets/partner-1.jpg";

export const Route = createFileRoute("/team/michel-jimenez-lunz")({
  component: MichelPage,
  head: () => ({
    meta: [
      { title: "Michel Jimenez Lunz — Founding & Managing Partner — SJL" },
      { name: "description", content: "Founding and Managing Partner of SJL. \"He is fantastic, a choice lawyer\" — Chambers Europe." },
    ],
  }),
});

function MichelPage() {
  return (
    <PageLayout>
      <section className="container-narrow pt-24 pb-12">
        <Link to="/team" className="link-arrow text-sm">← Back to team</Link>
      </section>

      <section className="container-narrow pb-24 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div className="aspect-square overflow-hidden bg-surface-2">
            <img
              src={partner1}
              alt="Portrait of Michel Jimenez Lunz"
              className="w-full h-full object-cover"
              style={{ filter: "grayscale(100%) brightness(1.05)" }}
            />
          </div>
          <div className="mt-8 border border-border p-6 bg-surface-2 space-y-4">
            <div>
              <div className="eyebrow mb-1">Position</div>
              <p className="text-ink">Founding &amp; Managing Partner</p>
            </div>
            <div>
              <div className="eyebrow mb-1">Bar admissions</div>
              <p className="text-ink-secondary text-sm">Luxembourg — "avocat à la Cour"</p>
            </div>
            <div>
              <div className="eyebrow mb-1">Languages</div>
              <p className="text-ink-secondary text-sm">French, English, Spanish, Luxembourgish</p>
            </div>
            <div>
              <div className="eyebrow mb-1">Contact</div>
              <a href="mailto:michel.jimenezlunz@sjl-legal.com" className="!text-accent text-sm">michel.jimenezlunz@sjl-legal.com</a>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 space-y-6">
          <div className="eyebrow">Senior Team</div>
          <h1 className="text-ink">Michel Jimenez Lunz</h1>
          <p className="text-accent italic text-lg">
            "He is fantastic, a choice lawyer, and I am really pleased to have found him." — Chambers Europe
          </p>

          <div className="space-y-5 text-ink-secondary text-lg pt-4">
            <p>
              Founding and Managing Partner of SJL, Michel Jimenez Lunz is a seasoned lawyer with more than 22 years of experience and is admitted to the Bar of Luxembourg as <em>"avocat à la Cour."</em>
            </p>
            <p>
              Michel is highly recognised by his peers and clients for his market-leading expertise in banking &amp; finance, corporate, structured finance, capital markets, securitisations, investment funds and insolvency &amp; restructuring. He regularly advises leading financial institutions, private equity sponsors, alternative investment fund managers and corporate groups on the most complex cross-border transactions structured through Luxembourg.
            </p>
            <p>
              Prior to founding SJL in 2010, Michel practised in top tier international law firms in Luxembourg, where he developed the banking &amp; finance and capital markets practices. His pragmatic, business-oriented approach and his ability to deliver creative, robust legal structures have established him as one of the most trusted advisers of the Luxembourg market.
            </p>
            <p>
              Michel is consistently ranked as a leading individual by Chambers Europe, Legal 500 EMEA and IFLR1000, where he is described as <em>"a great lawyer, very technical, very responsive and very commercial."</em>
            </p>
          </div>

          <div className="pt-6 border-t border-border">
            <div className="eyebrow mb-4">Areas of expertise</div>
            <ul className="grid sm:grid-cols-2 gap-2 text-ink-secondary">
              <li>· Banking &amp; Finance</li>
              <li>· Corporate / M&amp;A</li>
              <li>· Structured Finance</li>
              <li>· Capital Markets &amp; Securitisation</li>
              <li>· Investment Funds</li>
              <li>· Insolvency &amp; Restructuring</li>
            </ul>
          </div>

          <div className="pt-6 border-t border-border">
            <div className="eyebrow mb-4">Education</div>
            <ul className="space-y-1 text-ink-secondary">
              <li>Master of Laws — Université de Nancy</li>
              <li>LL.M. in Business Law — Université Catholique de Louvain</li>
            </ul>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
