import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "@/components/PageLayout";
import { Hero } from "@/components/Hero";
import partner1 from "@/assets/partner-1.jpg";
import partner2 from "@/assets/partner-2.jpg";
import partner3 from "@/assets/partner-3.jpg";
import artStrings from "@/assets/art-strings.jpg";
import artWireframe from "@/assets/art-wireframe.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "SJL Jimenez Lunz — Independent Luxembourg Business Law Firm" },
      { name: "description", content: "High-end independent business law firm in Luxembourg. Banking, finance, corporate, structured finance, insolvency & restructuring, tax." },
    ],
  }),
});

const practices = [
  { slug: "private-equity", title: "Private Equity, Venture Capital & Investment Funds", blurb: "Specialised Investment Funds (SIFs), SICARs, UCITS and UCIS, …" },
  { slug: "corporate", title: "Corporate", blurb: "Incorporations, Mergers & Acquisitions, Joint Ventures, …" },
  { slug: "banking-finance", title: "Banking & Finance", blurb: "Bank and corporate lendings (acquisition, project, funds, infrastructure, real estate finance), intercreditor and security arrangements, international financings, …" },
  { slug: "structured-finance", title: "Structured Finance & Capital Markets", blurb: "Issuance and listing of securities on Luxembourg Exchanges, securitisations (CDOs, CLOs, RMBS, CMBS), …" },
  { slug: "insolvency", title: "Insolvency & Restructuring", blurb: "DIP financings, exit financings, debt restructurings and reorganisations, …" },
  { slug: "tax", title: "Tax", blurb: "Holding and financing structures, private equity, real estate, infrastructure and debt funds (regulated & unregulated), …" },
];

const values = [
  { title: "Selection", body: "Our lawyers are recruited among the best of their classes and offered the tools, training and opportunities to enable the most demanding of them to give the best of their capabilities at any moment of their career." },
  { title: "Savoir Faire", body: "Our law firm advises on complex high-value and high-profile transactions and related litigation that involve, in particular, deep industry knowledge." },
  { title: "Excellence", body: "We are driven by excellence. Our lawyers provide accurate, precise and comprehensive legal advice across all of our areas of expertise." },
  { title: "Responsiveness, Proactivity & Foresight", body: "These values are the cornerstone of our philosophy of client service. The strong knowledge and experience of our professionals enable us to anticipate the client's needs." },
  { title: "Client Care", body: "We are dedicated to our clients' success. Our professionals are solution-driven and focused on our clients' objectives." },
];

const partners = [
  { name: "Michel Jimenez Lunz", role: "Founding & Managing Partner", photo: partner1, bio: "Founding and Managing Partner of SJL, Michel Jimenez Lunz is a seasoned lawyer with 22 years of experience and is admitted to the Bar of Luxembourg as \"avocat à la Cour.\"" },
  { name: "Antoine Fortier Grethen", role: "Partner — Fund Finance", photo: partner2, bio: "Partner and Head of the Fund Finance practice of SJL, Antoine Fortier Grethen is admitted to the Bars of Paris and Luxembourg as \"avocat à la Cour.\"" },
  { name: "Mathilde Lavenu", role: "Counsel — Banking & Finance", photo: partner3, bio: "Mathilde is a Counsel in the Banking & Finance practice of SJL Jimenez Lunz. She has ten years of experience and is dual-qualified, admitted to practice in both France and Luxembourg." },
];

function Index() {
  return (
    <PageLayout>
      {/* Hero is full-bleed; pull above the layout's pt-20 */}
      <div className="-mt-20">
        <Hero />
      </div>

      {/* Intro */}
      <section className="container-narrow py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <div className="eyebrow mb-4">The Firm</div>
            <h2>An independent boutique for Luxembourg business law.</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-6 text-ink-secondary">
            <p>
              SJL is a high-end independent business law firm renowned for its savoir faire and reliability. The firm was created in 2010 as an independent alternative investment funds, finance, corporate and insolvency &amp; restructuring boutique.
            </p>
            <p>
              SJL is on the panel of many top international law firms and institutional and corporate clients. Chambers Europe, Legal500 and IFLR1000 qualify SJL as a "Leading Law Firm."
            </p>
            <Link to="/about" className="link-arrow">Read more →</Link>
          </div>
        </div>
      </section>

      {/* Practices */}
      <section className="bg-surface-2">
        <div className="container-narrow py-24 md:py-32">
          <div className="flex items-end justify-between mb-12 gap-8 flex-wrap">
            <div>
              <div className="eyebrow mb-4">Expertise</div>
              <h2>Practices</h2>
            </div>
            <Link to="/practices" className="link-arrow">All practices →</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {practices.map((p) => (
              <Link
                key={p.slug}
                to="/practices"
                className="card-bordered !border-0 !bg-background hover:!bg-surface-elevated group"
              >
                <h3 className="font-serif">{p.title}</h3>
                <p className="mt-4 text-sm text-ink-secondary flex-1">{p.blurb}</p>
                <span className="link-arrow mt-6">Read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visual break — wireframe */}
      <div
        aria-hidden
        className="w-full"
        style={{
          height: "clamp(220px, 32vw, 460px)",
          backgroundImage: `url(${artWireframe})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Values */}
      <section className="container-narrow py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="eyebrow mb-4">What guides us</div>
            <h2>Values.</h2>
            <p className="mt-6 text-ink-secondary">
              Five principles that have shaped the way we work since 2010.
            </p>
          </div>
          <ol className="md:col-span-8 divide-y divide-border">
            {values.map((v, i) => (
              <li key={v.title} className="grid grid-cols-[3rem_1fr] gap-6 py-8 first:pt-0">
                <div className="font-serif text-2xl text-accent">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h3 className="font-serif">{v.title}</h3>
                  <p className="mt-3 text-ink-secondary">{v.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Visual break — strings */}
      <div
        aria-hidden
        className="w-full"
        style={{
          height: "clamp(220px, 32vw, 460px)",
          backgroundImage: `url(${artStrings})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Senior team */}
      <section className="bg-surface-2">
        <div className="container-narrow py-24 md:py-32">
          <div className="flex items-end justify-between mb-12 gap-8 flex-wrap">
            <div>
              <div className="eyebrow mb-4">People</div>
              <h2>Senior Team</h2>
            </div>
            <Link to="/team" className="link-arrow">View full team →</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {partners.map((p) => (
              <article key={p.name} className="card-bordered">
                <div className="aspect-square overflow-hidden mb-6 bg-surface-2">
                  <img
                    src={p.photo}
                    alt={`Portrait of ${p.name}`}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    style={{ filter: "grayscale(100%) brightness(1.05)" }}
                  />
                </div>
                <h3 className="font-serif">{p.name}</h3>
                <div className="eyebrow mt-2 !text-ink-muted">{p.role}</div>
                <p className="mt-4 text-sm text-ink-secondary flex-1">{p.bio}</p>
                <Link to="/team" className="link-arrow mt-6">See profile →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-narrow py-24 md:py-32 text-center">
        <div className="eyebrow mb-6">Get in touch</div>
        <h2 className="mx-auto max-w-2xl">2 rue Heine, L-1720 Luxembourg.</h2>
        <p className="mx-auto mt-6 text-ink-secondary">
          Speak with our team about your transaction or matter.
        </p>
        <Link to="/contact" className="btn-primary mt-10">Contact the Firm</Link>
      </section>
    </PageLayout>
  );
}
