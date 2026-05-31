import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageLayout, PageHero, VisualBreak } from "@/components/PageLayout";
import photoPractices from "@/assets/photo-practices.jpg";
import artStrings from "@/assets/art-strings.jpg";

export const Route = createFileRoute("/practices")({
  component: PracticesPage,
  head: () => ({
    meta: [
      { title: "Practices — SJL Jimenez Lunz" },
      { name: "description", content: "SJL focuses on all aspects of business law and advises leading institutional and major corporate clients as well as high-net-worth individuals." },
    ],
  }),
});

const practices = [
  { title: "Banking & Finance", items: ["Bank and corporate lendings (acquisition, project, funds, infrastructure and real estate finance)", "Intercreditor, subordination and security arrangements", "International financings, …"] },
  { title: "Structured Finance & Capital Markets", items: ["Issuance of Securities", "Listing of Securities on Luxembourg Exchanges", "Securitisations (CDOs, CLOs, RMBS, CMBS), …"] },
  { title: "Insolvency & Restructuring", items: ["DIP Financings", "Exit Financings", "Debt Restructurings and Reorganisations, …"] },
  { title: "Private Equity, Venture Capital & Investment Funds", items: ["Specialised Investment Funds (SIFs)", "SICARs", "UCITS and UCIS, …"] },
  { title: "Corporate", items: ["Incorporations", "Mergers & Acquisitions", "Joint Ventures, …"] },
  { title: "Tax", items: ["Holding and financing structures", "Private equity", "Real estate, infrastructure and debt funds (regulated & unregulated), …"] },
];

function PracticesPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <PageLayout>
      <div className="-mt-20">
        <PageHero
          image={photoPractices}
          eyebrow="Expertise"
          title="Practices."
          intro="SJL focuses on all aspects of business law. The firm advises leading institutional and major corporate clients as well as high-net-worth individuals."
        />
      </div>

      <section className="container-narrow py-24 md:py-32">
        <figure className="border-l-2 border-accent pl-6 mb-16 max-w-2xl">
          <blockquote className="font-serif text-2xl text-ink leading-snug">
            "SJL advised ESO Capital Partners, as lender, on a €32m senior term loan to Moventas Gears Oy."
          </blockquote>
          <figcaption className="eyebrow mt-4 !text-ink-muted">— Legal 500, 2016</figcaption>
        </figure>

        <ul className="divide-y divide-border border-y border-border">
          {practices.map((p, i) => {
            const isOpen = open === i;
            return (
              <li key={p.title}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full grid grid-cols-[3rem_1fr_2rem] gap-6 items-center py-8 text-left group"
                >
                  <span className="font-serif text-accent text-xl">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="font-serif text-ink group-hover:text-accent transition-colors">
                    {p.title}
                  </h2>
                  <span
                    className="justify-self-end text-2xl text-ink-muted transition-transform duration-300"
                    style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0)" }}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <ul className="grid grid-cols-[3rem_1fr] gap-6 pb-8">
                      <span />
                      <div className="space-y-2 text-ink-secondary max-w-2xl">
                        {p.items.map((it) => (
                          <div key={it} className="grid grid-cols-[1rem_1fr] gap-3">
                            <span className="mt-2.5 h-px w-3 bg-accent" />
                            <span>{it}</span>
                          </div>
                        ))}
                      </div>
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <VisualBreak image={artStrings} />

      <section className="container-narrow py-24 md:py-32 max-w-3xl">
        <div className="eyebrow mb-6">Cross-practice approach</div>
        <h2 className="text-ink">
          Each mandate is staffed by a small, senior team —{" "}
          <span className="text-accent">drawing across practices when complexity demands it.</span>
        </h2>
      </section>
    </PageLayout>
  );
}
