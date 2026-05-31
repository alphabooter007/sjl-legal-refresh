import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHero } from "@/components/PageLayout";
import photoContact from "@/assets/photo-contact.jpg";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — SJL Jimenez Lunz" },
      { name: "description", content: "SJL Jimenez Lunz, 2 rue Heine, L-1720 Luxembourg. T. +352 246 185 201." },
    ],
  }),
});

function ContactPage() {
  return (
    <PageLayout>
      <div className="-mt-20">
        <PageHero
          image={photoContact}
          eyebrow="Contact"
          title="Get in touch."
          intro="Speak with our team about your transaction or matter."
        />
      </div>

      <section className="container-narrow py-24 md:py-32 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5 space-y-10">
          <div>
            <div className="eyebrow mb-3">Office</div>
            <address className="not-italic text-lg leading-relaxed text-ink">
              SJL Jimenez Lunz<br />
              <span className="text-ink-secondary">2, rue Heine</span><br />
              <span className="text-ink-secondary">L-1720 Luxembourg</span>
            </address>
          </div>
          <div>
            <div className="eyebrow mb-3">Phone</div>
            <p className="text-lg text-ink">T. +352 246 185 201</p>
            <p className="text-ink-muted text-sm">F. +352 246 185 2050</p>
          </div>
          <div>
            <div className="eyebrow mb-3">Email</div>
            <a href="mailto:info@sjl-legal.com" className="text-lg !text-accent hover:!text-ink">
              info@sjl-legal.com
            </a>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="eyebrow mb-3">Location</div>
          <h2 className="text-ink">2 rue Heine, Luxembourg.</h2>
          <p className="mt-4 text-ink-secondary max-w-xl">
            Our office is located in the heart of Luxembourg City. Visits by appointment.
          </p>
          <div className="aspect-[4/3] border border-border overflow-hidden mt-8">
            <iframe
              title="Map of 2 rue Heine, Luxembourg"
              src="https://www.google.com/maps?q=2%20rue%20Heine%2C%20L-1720%20Luxembourg&output=embed"
              className="w-full h-full"
              style={{ filter: "grayscale(100%) contrast(0.95)" }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
