import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout, PageHeader } from "@/components/PageLayout";
import partner1 from "@/assets/partner-1.jpg";
import partner2 from "@/assets/partner-2.jpg";
import partner3 from "@/assets/partner-3.jpg";

export const Route = createFileRoute("/team/")({
  component: TeamPage,
  head: () => ({
    meta: [
      { title: "Team — SJL Jimenez Lunz" },
      { name: "description", content: "Our lawyers' high-end expertise encompasses all areas of Luxembourg business law. They are all multi-lingual and selected from the most prestigious universities." },
    ],
  }),
});

const partners = [
  { slug: "michel-jimenez-lunz", name: "Michel Jimenez Lunz", role: "Founding & Managing Partner", photo: partner1, bio: "Founding and Managing Partner of SJL, Michel Jimenez Lunz is a seasoned lawyer with 22 years of experience and is admitted to the Bar of Luxembourg as \"avocat à la Cour.\"" },
  { slug: "antoine-fortier-grethen", name: "Antoine Fortier Grethen", role: "Partner — Head of Fund Finance", photo: partner2, bio: "Partner and Head of the Fund Finance practice of SJL, Antoine Fortier Grethen is admitted to the Bars of Paris and Luxembourg as \"avocat à la Cour.\"" },
  { slug: null, name: "Mathilde Lavenu", role: "Counsel — Banking & Finance", photo: partner3, bio: "Mathilde is a Counsel in the Banking & Finance practice of SJL Jimenez Lunz. She has ten years of experience and is dual-qualified, admitted to practice in both France and Luxembourg." },
];

function TeamPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="People"
        title="Our lawyers."
        intro="High-end expertise across all areas of Luxembourg business law. Multi-lingual, selected from the most prestigious universities."
      />
      <section className="container-narrow pb-24 md:pb-32">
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
              <h2 className="font-serif text-2xl">{p.name}</h2>
              <div className="eyebrow mt-2 !text-ink-muted">{p.role}</div>
              <p className="mt-4 text-ink-secondary flex-1">{p.bio}</p>
              {p.slug === "michel-jimenez-lunz" ? (
                <Link to="/team/michel-jimenez-lunz" className="link-arrow mt-6">View profile →</Link>
              ) : p.slug === "antoine-fortier-grethen" ? (
                <Link to="/team/antoine-fortier-grethen" className="link-arrow mt-6">View profile →</Link>
              ) : (
                <span className="link-arrow mt-6 opacity-50 cursor-default">Profile coming soon</span>
              )}
            </article>
          ))}
        </div>

        <div className="mt-24 border-t border-border pt-12">
          <div className="eyebrow mb-4">Career</div>
          <h2>Join SJL.</h2>
          <p className="mt-4 max-w-2xl text-ink-secondary">
            We continually seek talented and motivated lawyers to join our team. Speculative applications are welcome.
          </p>
          <a href="mailto:info@sjl-legal.com" className="btn-primary mt-8">Apply</a>
        </div>
      </section>
    </PageLayout>
  );
}
