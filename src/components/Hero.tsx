import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import hero1 from "@/assets/hero-1.jpg";
import hero3 from "@/assets/hero-3.jpg";
import artBenches from "@/assets/art-benches.jpg";

type Slide = { img: string; quote: string; attribution?: string };
const slides: Slide[] = [
  { img: artBenches, quote: "Leading law firm in banking, finance and corporate matters since 2010." },
  { img: hero3, quote: "Diligent, responsive, pragmatic and legally excellent." },
  { img: hero1, quote: "Independent law firm." },
];

export function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: "92vh" }}>
      {slides.map((s, idx) => (
        <div
          key={idx}
          className="absolute inset-0 transition-opacity duration-[800ms] ease-out"
          style={{
            opacity: idx === i ? 1 : 0,
            backgroundImage: `url(${s.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden={idx !== i}
        />
      ))}
      <div className="absolute inset-0 z-[1]" style={{ background: "rgba(26,24,20,0.55)" }} />

      <div className="relative z-[2] container-narrow flex flex-col justify-center" style={{ minHeight: "92vh" }}>
        <div className="max-w-3xl pt-32 pb-24">
          <div className="eyebrow !text-accent mb-8 fade-in">SJL Jimenez Lunz · Luxembourg</div>
          {slides.map((s, idx) =>
            idx === i ? (
              <div key={idx} className="hero-fade">
                <h1
                  className="text-background font-serif"
                  style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)", lineHeight: 1.15 }}
                >
                  {s.quote}
                </h1>
                {s.attribution && (
                  <div className="eyebrow !text-accent mt-6">— {s.attribution}</div>
                )}
              </div>
            ) : null,
          )}

          <div className="mt-12 flex flex-wrap items-center gap-6">
            <Link to="/practices" className="btn-primary !bg-background !text-ink hover:!bg-accent hover:!text-background">
              Our Practices
            </Link>
            <Link to="/about" className="link-arrow !text-background hover:!text-accent">
              About the Firm →
            </Link>
          </div>

          <div className="mt-16 flex gap-3">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Slide ${idx + 1}`}
                className="h-px transition-all"
                style={{
                  width: idx === i ? 48 : 24,
                  background: idx === i ? "var(--accent)" : "rgba(255,255,255,0.4)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
