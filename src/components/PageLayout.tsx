import { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 pt-20">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="container-narrow pt-20 md:pt-32 pb-16 md:pb-24 fade-in">
      {eyebrow && <div className="eyebrow mb-6">{eyebrow}</div>}
      <h1 className="max-w-3xl">{title}</h1>
      {intro && (
        <p className="mt-8 text-lg text-ink-secondary leading-relaxed max-w-2xl">{intro}</p>
      )}
      <div className="mt-12 h-px w-16 bg-accent" />
    </section>
  );
}

/**
 * Full-bleed image hero used at the top of inner pages.
 * Solid header sits above it; image fills behind a dark overlay.
 */
export function PageHero({
  image,
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  image: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
}) {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ minHeight: "clamp(360px, 56vh, 620px)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(26,24,20,0.55) 0%, rgba(26,24,20,0.65) 100%)",
        }}
        aria-hidden
      />
      <div
        className={`relative z-[1] container-narrow flex flex-col justify-end pb-16 md:pb-20 pt-24 md:pt-32 ${
          align === "center" ? "items-center text-center" : ""
        }`}
        style={{ minHeight: "inherit" }}
      >
        {eyebrow && <div className="eyebrow !text-accent mb-6 fade-in">{eyebrow}</div>}
        <h1 className="text-background max-w-3xl hero-fade">{title}</h1>
        {intro && (
          <p
            className={`mt-6 text-background/85 text-lg leading-relaxed max-w-2xl ${
              align === "center" ? "mx-auto" : ""
            }`}
          >
            {intro}
          </p>
        )}
        <div
          className={`mt-10 h-px w-16 bg-accent ${align === "center" ? "mx-auto" : ""}`}
        />
      </div>
    </section>
  );
}

/** Full-bleed visual break between sections. */
export function VisualBreak({ image, height = "clamp(220px, 32vw, 460px)" }: { image: string; height?: string }) {
  return (
    <div
      aria-hidden
      className="w-full"
      style={{
        height,
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
  );
}
