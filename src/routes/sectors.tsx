import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHero, VisualBreak } from "@/components/PageLayout";
import photoFirm from "@/assets/photo-firm.jpg";
import artStone from "@/assets/art-stone.jpg";

export const Route = createFileRoute("/sectors")({
  component: SectorsPage,
  head: () => ({
    meta: [
      { title: "Sectors — SJL Jimenez Lunz" },
      {
        name: "description",
        content:
          "SJL advises clients across banking, energy, funds, industrials, insurance, investment management, media, private equity, real estate, technology and telecommunications.",
      },
    ],
  }),
});

const sectors = [
  { name: "Banks", body: "Lending, regulatory, capital markets and structured finance for Luxembourg and international banks." },
  { name: "Energy", body: "Project finance, infrastructure investments and cross-border M&A in the energy sector." },
  { name: "Funds", body: "Structuring and operating Luxembourg regulated and unregulated investment funds across strategies." },
  { name: "Industrials", body: "Cross-border acquisitions, joint ventures and group reorganisations for industrial groups." },
  { name: "Insurance", body: "Acquisitions, reinsurance structures and regulated investment platforms for insurers." },
  { name: "Investment Management", body: "Establishment and ongoing advice for asset managers, AIFMs and ManCos." },
  { name: "Media", body: "Corporate, financing and IP-related advice for media and broadcasting groups." },
  { name: "Private Equity", body: "Fund formation, portfolio acquisitions, fund finance and exits across the European market." },
  { name: "Real Estate", body: "Acquisition, development and financing of real estate portfolios and platforms across Europe." },
  { name: "Technology", body: "Venture capital, growth equity, M&A and structuring for technology companies and investors." },
  { name: "Telecommunications", body: "Financing, acquisitions and infrastructure investments in the telecommunications sector." },
];

function SectorsPage() {
  return (
    <PageLayout>
      <div className="-mt-20">
        <PageHero
          image={photoFirm}
          eyebrow="Expertise"
          title="Sectors."
          intro="Industry knowledge across the principal sectors of the Luxembourg and European business landscape."
        />
      </div>

      <section className="container-narrow py-24 md:py-32">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {sectors.map((s, i) => (
            <article
              key={s.name}
              className="bg-background p-8 md:p-10 hover:bg-surface-2 transition-colors"
            >
              <div className="font-serif text-accent text-sm">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-serif mt-3 text-ink">{s.name}</h3>
              <p className="mt-4 text-sm text-ink-secondary">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      <VisualBreak image={artStone} />

      <section className="container-narrow py-24 md:py-32 max-w-3xl">
        <div className="eyebrow mb-6">Cross-sector approach</div>
        <h2 className="text-ink">
          Each mandate combines{" "}
          <span className="text-accent">deep sector knowledge</span> with the
          right cross-practice team.
        </h2>
      </section>
    </PageLayout>
  );
}
