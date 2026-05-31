import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageLayout, PageHero } from "@/components/PageLayout";
import photoNews from "@/assets/photo-news.jpg";
import badgeChambers from "@/assets/badge-chambers-2024.jpg";
import badgeLegal500 from "@/assets/badge-legal500-2024.jpg";

export const Route = createFileRoute("/news")({
  component: NewsPage,
  head: () => ({
    meta: [
      { title: "News & Insights — SJL Jimenez Lunz" },
      { name: "description", content: "Latest news, recognitions and Luxembourg legal insights from SJL Jimenez Lunz." },
    ],
  }),
});

type Post = {
  date: string;
  year: number;
  category: "Recognition" | "Insights" | "Deals";
  title: string;
  excerpt: string;
  tags: string[];
  image?: string;
  featured?: boolean;
};

const posts: Post[] = [
  {
    date: "April 2, 2024",
    year: 2024,
    category: "Recognition",
    title: "SJL in Chambers Europe 2024",
    excerpt:
      "SJL is proud to announce that it has once again been recognised for its exceptional legal expertise and commitment to excellence. We are honoured to be ranked in Banking & Finance by Chambers Europe 2024 — a testament to the hard work, talent and passion of our teams, and to the trust placed in us by our clients.",
    tags: ["SJL", "Banking & Finance", "Awards"],
    image: badgeChambers,
    featured: true,
  },
  {
    date: "April 2, 2024",
    year: 2024,
    category: "Recognition",
    title: "SJL ranks again as a Tier 2 powerhouse in Real Estate",
    excerpt:
      "For the second consecutive year SJL has been ranked Band 2 in Real Estate by Legal 500 EMEA 2024. The recognition reflects our continued strength advising lenders and sponsors on the most demanding Luxembourg real estate financings.",
    tags: ["Real Estate", "Legal 500", "Awards"],
    image: badgeLegal500,
    featured: true,
  },
  {
    date: "November 16, 2023",
    year: 2023,
    category: "Insights",
    title: "Modernisation of Luxembourg insolvency proceedings",
    excerpt:
      "A new law modernising Luxembourg's bankruptcy regime took effect on 1 November 2023. The reform creates new administrative and judicial reorganisation proceedings allowing a distressed debtor to restructure its operations and negotiate a rescue plan with its creditors — including moratoria on debt collection and restructuring plans affecting capital structure and business operations.",
    tags: ["Insolvency", "Restructuring", "Luxembourg Law"],
  },
  {
    date: "May 30, 2023",
    year: 2023,
    category: "Recognition",
    title: "SJL Jimenez Lunz ranks as a Tier 2 powerhouse in Real Estate",
    excerpt:
      "SJL has been recognised among the top Luxembourg legal firms by Legal 500 — Tier 2 in Real Estate. Active for more than 13 years in the Luxembourg RE market, SJL has gained strong and recognised expertise in local and cross-border real estate transactions, from acquisitions and disposals to financings and restructurings.",
    tags: ["Real Estate", "Legal 500"],
  },
  {
    date: "February 2, 2023",
    year: 2023,
    category: "Insights",
    title: "A Look at Fund Finance in Luxembourg 2022: Trends, Developments and Insights",
    excerpt:
      "In spite of global economic headwinds, galloping inflation and rising interest rates, the fund financing market remained strong throughout 2022. The Luxembourg market was particularly active in the first half of the year, with continued appetite for financing continuity funds and secondary transactions.",
    tags: ["Fund Finance", "Investment Funds"],
  },
  {
    date: "February 15, 2022",
    year: 2022,
    category: "Insights",
    title: "New Luxembourg Securitization Law",
    excerpt:
      "The Luxembourg parliament voted on 9 February 2022 a major bill amending and modernising the law of March 2004 on securitisation. The new framework opens the door to actively managed CDO/CLOs and is expected to re-boost Luxembourg's position on the securitisation market for both EU and US actors.",
    tags: ["Securitization", "Structured Finance", "Capital Markets"],
  },
  {
    date: "September 2023",
    year: 2023,
    category: "Recognition",
    title: "Legal 500 EMEA 2023 Rankings",
    excerpt:
      "The firm and its partners are recognised across multiple practice areas — Banking & Finance, Real Estate Finance, and Investment Funds — in the latest Legal 500 EMEA edition.",
    tags: ["Legal 500", "Awards"],
  },
  {
    date: "March 2023",
    year: 2023,
    category: "Recognition",
    title: "IFLR1000 Recognition",
    excerpt:
      "SJL continues to be recognised as a Notable firm by IFLR1000 in Banking, Capital Markets and M&A — reflecting our consistent involvement in cross-border financings, securitisations and corporate transactions out of Luxembourg.",
    tags: ["IFLR1000", "Awards"],
  },
  {
    date: "October 2022",
    year: 2022,
    category: "Deals",
    title: "Advising on a EUR 235m syndicated facility",
    excerpt:
      "SJL advised on a EUR 235 million financing facility granted by a syndicate of banks including Natixis, Helaba and SEB to a leading European real estate platform.",
    tags: ["Banking & Finance", "Real Estate", "Deals"],
  },
];

const filters = ["All", "Recognition", "Insights", "Deals"] as const;

function NewsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const visible = useMemo(
    () => (filter === "All" ? posts : posts.filter((p) => p.category === filter)),
    [filter],
  );

  const featured = posts.filter((p) => p.featured);
  const rest = visible.filter((p) => !p.featured || filter !== "All");

  return (
    <PageLayout>
      <div className="-mt-20">
        <PageHero
          image={photoNews}
          eyebrow="News & Insights"
          title="From the firm."
          intro="Recognitions, transactions and analyses of Luxembourg business law from SJL Jimenez Lunz."
        />
      </div>

      {filter === "All" && (
        <section className="container-narrow py-20 md:py-24 border-b border-border">
          <div className="eyebrow mb-8">Featured</div>
          <div className="grid md:grid-cols-2 gap-8">
            {featured.map((p) => (
              <article key={p.title} className="group border border-border bg-surface-2 overflow-hidden flex flex-col">
                {p.image && (
                  <div className="aspect-[3/2] bg-background border-b border-border flex items-center justify-center p-10">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="eyebrow !text-ink-muted">{p.date}</span>
                    <span className="text-xs text-accent tracking-wide">{p.category}</span>
                  </div>
                  <h2 className="font-serif text-2xl text-ink group-hover:text-accent transition-colors">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-ink-secondary text-base flex-1">{p.excerpt}</p>
                  <a href="#" className="link-arrow mt-6">Read more →</a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="container-narrow py-20 md:py-24">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div>
            <div className="eyebrow">All articles</div>
            <h2 className="mt-2 text-ink">{visible.length} {visible.length === 1 ? "post" : "posts"}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => {
              const isActive = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`text-sm px-4 py-2 border transition-colors ${
                    isActive
                      ? "bg-ink text-background border-ink"
                      : "bg-transparent text-ink-secondary border-border hover:border-ink hover:text-ink"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {rest.length === 0 ? (
          <p className="text-ink-muted">No items in this category yet.</p>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {rest.map((p) => (
              <li key={p.title} className="py-10 grid md:grid-cols-12 gap-6 group transition-colors hover:bg-surface-2 -mx-6 md:-mx-12 px-6 md:px-12">
                <div className="md:col-span-3">
                  <div className="eyebrow !text-ink-muted">{p.date}</div>
                  <div className="text-xs text-accent mt-2 tracking-wide">{p.category}</div>
                </div>
                <div className="md:col-span-9">
                  <h2 className="font-serif text-2xl text-ink group-hover:text-accent transition-colors">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-ink-secondary">{p.excerpt}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs text-ink-muted border border-border px-2 py-1">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href="#" className="link-arrow mt-5">Read more →</a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="bg-surface-2 border-t border-border">
        <div className="container-narrow py-20 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <div className="eyebrow mb-3">Stay informed</div>
            <h2 className="text-ink">Subscribe to SJL updates.</h2>
            <p className="mt-3 text-ink-secondary">
              Receive our analyses of Luxembourg banking, finance, funds and corporate law directly in your inbox.
            </p>
          </div>
          <div className="md:col-span-5">
            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="your@email.com"
                className="flex-1 bg-background border border-border px-4 py-3 text-ink outline-none focus:border-ink"
              />
              <button type="submit" className="btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
