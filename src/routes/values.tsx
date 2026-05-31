import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageLayout, PageHero, VisualBreak } from "@/components/PageLayout";
import photoValues from "@/assets/photo-values.jpg";
import artBenches from "@/assets/art-benches.jpg";

export const Route = createFileRoute("/values")({
  component: ValuesPage,
  head: () => ({
    meta: [
      { title: "Values — SJL Jimenez Lunz" },
      { name: "description", content: "Selection, savoir faire, excellence, responsiveness and client care — the principles that have guided SJL since 2010." },
    ],
  }),
});

const values = [
  { title: "Selection", body: "Our lawyers are recruited among the best of their classes and offered the tools, training and opportunities to enable the most demanding of them to give the best of their capabilities at any moment of their career, to be involved in challenging transactions, and to be entrusted with early responsibilities. Associates are well-respected and evolve in a courteous and cultivating atmosphere. Career path is transparent." },
  { title: "Savoir Faire", body: "Our law firm advises on complex high-value and high-profile transactions and related litigation that involve, in particular, deep industry knowledge. Our teams are constantly adapting their expertise to market evolutions in order to provide first class services to our clients." },
  { title: "Excellence", body: "We are driven by excellence. Our lawyers provide accurate, precise and comprehensive legal advice. We offer the benefit of our deep knowledge and cutting-edge experience across all of our areas of expertise. Our firm offers a challenging intellectual environment and an efficiently organised internal structure to highly motivated and talented multi-cultural lawyers and employees." },
  { title: "Responsiveness, Proactivity & Foresight", body: "These values are the cornerstone of our philosophy of client service. Our teams answer in a timely manner the legal queries of the client. The strong knowledge and experience of our professionals enable us to understand and anticipate the client's needs, identify potential legal issues and bring alternative solutions." },
  { title: "Client Care", body: "We are dedicated to our clients' success. Our professionals are solution-driven and focused on our clients' objectives. Our clients are demanding industry and global leaders. They have been relying on the exceptional dedication and expertise of our lawyers and staff for more than a decade." },
];

function ValuesPage() {
  const [active, setActive] = useState(0);

  return (
    <PageLayout>
      <div className="-mt-20">
        <PageHero
          image={photoValues}
          eyebrow="What guides us"
          title="Values."
          intro="Five principles that have shaped how we work since 2010."
        />
      </div>

      <section className="container-narrow py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Sticky tab nav */}
          <nav className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <div className="eyebrow mb-6">Five principles</div>
              <ul className="border-l border-border">
                {values.map((v, i) => {
                  const isActive = i === active;
                  return (
                    <li key={v.title}>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        className={`w-full text-left py-3 pl-6 -ml-px border-l flex items-baseline gap-3 transition-colors ${
                          isActive
                            ? "border-accent text-ink"
                            : "border-transparent text-ink-muted hover:text-ink"
                        }`}
                      >
                        <span className="font-serif text-sm text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-serif text-lg">{v.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>

          {/* Detail panel */}
          <article className="md:col-span-7 md:col-start-6 fade-in" key={active}>
            <div className="eyebrow !text-ink-muted mb-4">
              Value {String(active + 1).padStart(2, "0")} / {String(values.length).padStart(2, "0")}
            </div>
            <h2 className="text-ink">{values[active].title}</h2>
            <p className="mt-8 text-lg text-ink-secondary leading-relaxed">
              {values[active].body}
            </p>
            <div className="mt-10 flex gap-2">
              <button
                type="button"
                onClick={() => setActive((a) => (a - 1 + values.length) % values.length)}
                className="px-4 py-2 border border-border text-sm hover:border-ink hover:text-ink text-ink-secondary transition-colors"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setActive((a) => (a + 1) % values.length)}
                className="px-4 py-2 border border-border text-sm hover:border-ink hover:text-ink text-ink-secondary transition-colors"
              >
                Next →
              </button>
            </div>
          </article>
        </div>
      </section>

      <VisualBreak image={artBenches} />

      <section className="container-narrow py-24 md:py-32 max-w-3xl">
        <blockquote className="font-serif text-2xl md:text-3xl text-ink leading-snug border-l-2 border-accent pl-6">
          "Excellence is not a method. It is a discipline that touches every line of advice
          we give."
        </blockquote>
        <div className="eyebrow mt-6 !text-ink-muted pl-6">— SJL partners</div>
      </section>
    </PageLayout>
  );
}
