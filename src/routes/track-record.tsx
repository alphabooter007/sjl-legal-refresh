import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageLayout, PageHero, VisualBreak } from "@/components/PageLayout";
import photoTrack from "@/assets/photo-track.jpg";
import artCorridor from "@/assets/art-corridor.jpg";

export const Route = createFileRoute("/track-record")({
  component: TrackRecordPage,
  head: () => ({
    meta: [
      { title: "Track Record — SJL Jimenez Lunz" },
      { name: "description", content: "Notable mandates of SJL across banking & finance, corporate, private equity, capital markets, restructuring and tax." },
    ],
  }),
});

const sections = [
  {
    title: "Banking & Finance / Corporate Finance",
    items: [
      "Pradera on the acquisition of a EUR 900 million pan-European real estate portfolio of IKEA Centres.",
      "A vertically integrated steel, mining and vanadium business company on an amendment to the original framework agreement regarding individual loans in the aggregate amount of EUR 114 million and a commercial facility in the aggregate amount of EUR 50 million.",
      "A leading English bank in the enforcement of a Luxembourg law governed pledge agreement over financial instruments granted in connection with a EUR 2,217 billion facility agreement.",
    ],
  },
  {
    title: "Corporate",
    items: [
      "An American company specialised in the development, marketing and supporting of engineering in connection with the Luxembourg aspects of a global restructuring of the Group in order to obtain a long-term tax-efficient redeployment of worldwide cash.",
      "Kiswire Ltd., a South Korean entity, with the acquisition of USD 55 million wire production businesses from ArcelorMittal, located in the United States, China, Hungary and Luxembourg.",
      "Marfrig Global Foods S.A. on a EUR 330 million global restructuring of their investment structure by reorganization under an existing Luxembourg entity and a new Luxembourg entity.",
    ],
  },
  {
    title: "Private Equity / Venture Capital / Investment Funds",
    items: [
      "The European Energy Efficiency Fund as Luxembourg tax and legal counsel. The EEEF is an innovative European public-private partnership dedicated to mitigating climate change through energy efficiency measures and renewable energy across the European Union. It is structured as a Luxembourg SIF managed by Deutsche Bank.",
      "GDF Suez with respect to a EUR 2.2 billion assets under management SICAV-SIF used as a Pension Pooling Vehicle.",
      "A US investment firm on the structuring and setting-up of a EUR 2.2 billion Senior Infrastructure Debt Fund under the form of a specialised investment fund (SIF).",
    ],
  },
  {
    title: "Capital Markets / Structured Finance / Securitisation",
    items: [
      "A Luxembourg issuer in connection with the issue of USD 600 million 8 per cent loan participation notes due 2022 under the USD 1.5 billion programme for the issuance of loan participation notes by the issuer for the purpose of financing loans to a Russian leading bank.",
      "Aviva Investors European Secondary Infrastructure Credit SV S.A. (a Luxembourg securitisation vehicle) as Luxembourg advisor in connection with the issue of EUR 500 million secured revolving profit participating notes for the acquisition of infrastructure loans.",
      "A US investment firm in the structuring and creation of several securitisation entities in connection with the launch of a EUR 2.2 billion Senior Infrastructure Debt Fund.",
    ],
  },
  {
    title: "Restructuring / Insolvency",
    items: [
      "A Scandinavian bank in the refinancing of certain CZK 2 billion senior and mezzanine multicurrency revolving facilities made available to Czech borrowers and the restructuring of a EUR 100 million facility made available to a Luxembourg entity.",
      "Two leading US private equity houses in a restructuring of existing loans of EUR 975 million granted to Luxembourg entities by leading German banks.",
      "A leading real estate private equity house in a restructuring of a real estate acquisition financing in an amount of EUR 40 million.",
    ],
  },
  {
    title: "Tax",
    items: [
      "Arminius Funds in the tax structuring of the acquisition of the controlling majority stake in various SPVs holding 28 commercial properties with a value of EUR 1 billion.",
      "A US investment firm in the tax structuring of a EUR 2.2 billion Senior Infrastructure Debt Fund.",
      "A pool of European banks with respect to the analysis of the thin cap situation of a real estate fund in connection with a refinancing in the amount of EUR 82.5 million of term loan facilities.",
    ],
  },
];

function TrackRecordPage() {
  const [active, setActive] = useState(0);

  return (
    <PageLayout>
      <div className="-mt-20">
        <PageHero
          image={photoTrack}
          eyebrow="Selected mandates"
          title="Track Record."
          intro="Notable mandates of SJL Jimenez Lunz across our core practice areas."
        />
      </div>

      <section className="container-narrow py-24 md:py-32">
        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-12 -mx-1">
          {sections.map((s, i) => {
            const isActive = i === active;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setActive(i)}
                className={`text-sm px-4 py-2 border transition-colors ${
                  isActive
                    ? "bg-ink text-background border-ink"
                    : "bg-transparent text-ink-secondary border-border hover:border-ink hover:text-ink"
                }`}
              >
                {s.title}
              </button>
            );
          })}
        </div>

        {/* Active section */}
        <article key={active} className="fade-in">
          <div className="eyebrow !text-ink-muted mb-4">
            Section {String(active + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}
          </div>
          <h2 className="font-serif text-ink">{sections[active].title}</h2>
          <div className="mt-3 h-px w-12 bg-accent" />

          <ul className="mt-12 grid gap-px bg-border md:grid-cols-3">
            {sections[active].items.map((it, i) => (
              <li
                key={i}
                className="bg-background p-8 transition-colors hover:bg-surface-2"
              >
                <span className="font-serif text-2xl text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 text-ink-secondary leading-relaxed">{it}</p>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <VisualBreak image={artCorridor} />

      <section className="container-narrow py-24 md:py-32 max-w-3xl">
        <div className="eyebrow mb-6">A selective view</div>
        <p className="text-lg text-ink-secondary">
          The mandates listed above are a small selection. Many recent matters remain
          confidential at the request of our clients.
        </p>
      </section>
    </PageLayout>
  );
}
