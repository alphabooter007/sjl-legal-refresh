import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHero } from "@/components/PageLayout";
import photoTrack from "@/assets/photo-track.jpg";

export const Route = createFileRoute("/credits")({
  component: CreditsPage,
  head: () => ({
    meta: [
      { title: "Credits & Awards — SJL Jimenez Lunz" },
      { name: "description", content: "SJL Jimenez Lunz is a highly recommended and acclaimed business law firm — recognised by Chambers Europe, Legal 500 and IFLR1000." },
    ],
  }),
});

const chambersQuotes = [
  { year: "Chambers Europe, 2024", body: "SJL Jimenez Lunz enters the rankings this year with a client base comprising significant financial institutions, insurance companies and investment firms. It demonstrates strength acting on real estate and acquisition financings, as well as restructuring and insolvency mandates. In addition, it boasts particular prowess assisting with the granting of equity bridge facilities to funds. From its base in Luxembourg, the team is well equipped to advise on domestic mandates as well as cross-border matters across Europe and the United States." },
  { year: "Chambers Europe, 2024", body: "“The team provides a highly qualified and skilled service.” — “The law firm is a model for its commercial sense and support.” — “The SJL Jimenez Lunz team is really good, responsive and knows what it is doing.”" },
  { year: "Chambers & Partners, 2015", body: "“Esteemed banking and finance practice, home to a dedicated and experienced bench of practitioners. Sought after for advice on the local aspects of complex financing transactions.” — Advised Hansteen Holdings on a EUR 235 million financing facility granted by a syndicate of banks including Natixis, Helaba and SEB." },
  { year: "Chambers & Partners, 2014", body: "“The team is well experienced, always very communicative and efficient.”" },
  { year: "Chambers & Partners, 2013", body: "“This business boutique handles an impressive range of financing, refinancing and restructuring mandates, as well as advising on finance issues relating to corporate transactions.”" },
  { year: "Chambers & Partners, 2012", body: "“This recently established boutique enters the rankings as a result of enthusiastic client feedback. Primarily acting for financial institutions, its advice encompasses the full range of banking and finance work, including secured loans, restructuring and capital markets.”" },
];

const legal500Quotes = [
  { year: "Legal 500, 2024 — Banking & Finance", body: "“The team is very strong and responsive to all requests, with significant partner attention given to every matter, and flexibility when needed.” — “Very good expertise, efficient and proactive.” — “Excellent understanding of the regulatory matters.”" },
  { year: "Legal 500, 2024 — Real Estate (Band 2)", body: "“SJL is ‘incredibly able’, advising both lenders and borrowers on new money and refinancing transactions in the sector.”" },
  { year: "Legal 500, 2023", body: "“SJL provides ‘responsive and knowledgeable’ advice to borrowers and lenders engaged in real estate finance deals.” — “They know the real estate sector quite well and they are able to structure the financing of any transaction and put in place the best security package possible in a very short period of time.”" },
];

function CreditsPage() {
  return (
    <PageLayout>
      <div className="-mt-20">
        <PageHero
          image={photoTrack}
          eyebrow="Credits & Awards"
          title="A highly recommended and acclaimed business law firm."
          intro="Recognised year after year by the leading independent legal directories — Chambers Europe, Legal 500 and IFLR1000."
        />
      </div>

      <section className="container-narrow py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-4">
            <div className="eyebrow mb-4">Chambers Europe</div>
            <h2>“Highly recommended” since 2012.</h2>
          </div>
          <p className="md:col-span-8 text-ink-secondary text-lg">
            SJL is highly recommended as a leading law firm in <em>Banking &amp; Finance</em> by Chambers since 2012, and now ranks across Real Estate, Investment Funds and Restructuring &amp; Insolvency.
          </p>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {chambersQuotes.map((q) => (
            <li key={q.year} className="py-8 grid md:grid-cols-12 gap-6">
              <div className="md:col-span-3 eyebrow !text-ink-muted">{q.year}</div>
              <p className="md:col-span-9 text-ink-secondary">{q.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface-2">
        <div className="container-narrow py-24 md:py-32">
          <div className="grid md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-4">
              <div className="eyebrow mb-4">Legal 500</div>
              <h2>Recognised across multiple practices.</h2>
            </div>
            <p className="md:col-span-8 text-ink-secondary text-lg">
              SJL is ranked by Legal 500 EMEA in Banking &amp; Finance, Real Estate Finance and Investment Funds.
            </p>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {legal500Quotes.map((q) => (
              <li key={q.year} className="py-8 grid md:grid-cols-12 gap-6">
                <div className="md:col-span-3 eyebrow !text-ink-muted">{q.year}</div>
                <p className="md:col-span-9 text-ink-secondary">{q.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-narrow py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="eyebrow mb-4">IFLR1000</div>
            <h2>Notable firm — Banking, Capital Markets, M&amp;A.</h2>
          </div>
          <p className="md:col-span-8 text-ink-secondary text-lg">
            SJL continues to be recognised by IFLR1000 as a Notable firm in banking, capital markets and M&amp;A — reflecting the firm’s consistent involvement in cross-border financings, securitisations and corporate transactions out of Luxembourg.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
