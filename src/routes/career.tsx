import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHero } from "@/components/PageLayout";
import photoFirm from "@/assets/photo-firm.jpg";

export const Route = createFileRoute("/career")({
  component: CareerPage,
  head: () => ({
    meta: [
      { title: "Career — SJL Jimenez Lunz" },
      { name: "description", content: "SJL attracts, develops and retains the most talented people. Apply to join our Luxembourg business law firm." },
    ],
  }),
});

function CareerPage() {
  return (
    <PageLayout>
      <div className="-mt-20">
        <PageHero
          image={photoFirm}
          eyebrow="Career"
          title="SJL attracts, develops and retains the most talented people."
          intro="Tools, training and early responsibilities — to enable our most demanding lawyers to give the best of their capabilities."
        />
      </div>

      <section className="container-narrow py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="eyebrow mb-4">Why SJL</div>
            <h2>An environment built for ambitious lawyers.</h2>
          </div>
          <div className="md:col-span-7 space-y-6 text-ink-secondary text-lg">
            <p>
              SJL attracts, develops and retains the most talented people. Our team members are offered the tools, training and opportunities to enable the most demanding of them to give the best of their capabilities at any moment of their career, to be involved in challenging transactions, and to be entrusted with early responsibilities.
            </p>
            <p>
              Associates are well-respected and evolve in a courteous and cultivating atmosphere. The career path is transparent and merit-based.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-2">
        <div className="container-narrow py-24 md:py-32">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <div className="eyebrow mb-4">Apply</div>
              <h2>Submit your application.</h2>
            </div>
            <div className="md:col-span-7 space-y-6 text-ink-secondary text-lg">
              <p>
                SJL is happy to receive applications from junior and experienced lawyers, qualified employees and students.
              </p>
              <p>
                Please submit your cover letter, resume and law school transcript by post to the attention of the Head of Human Resources, or by e-mail.
              </p>
              <div className="pt-4">
                <a href="mailto:info@sjl-legal.com?subject=Application" className="btn-primary">
                  info@sjl-legal.com
                </a>
              </div>
              <div className="pt-4 border-t border-border text-sm text-ink-muted">
                SJL Jimenez Lunz — 2 rue Heine, L-1720 Luxembourg
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
