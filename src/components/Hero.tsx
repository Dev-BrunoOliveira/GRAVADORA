import React from "react";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onOpenPortfolio: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenPortfolio }) => {
  const handleOpenContact = () => {
    const el = document.getElementById("contato");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero-topo"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "var(--bg-primary)",
        borderBottom: "1px solid var(--border-subtle)",
        overflow: "hidden",
      }}
    >
      {/* CRISP FULL-BLEED VIDEO BACKGROUND */}
      <video
        src="/run.mp4"
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.82,
          filter: "contrast(1.06) saturate(1.06)",
          pointerEvents: "none",
        }}
      />

      {/* SUBTLE LEGIBILITY OVERLAY (KEEPS VIDEO SHARP) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0, 0, 0, 0.42) 0%, rgba(0, 0, 0, 0.25) 50%, rgba(0, 0, 0, 0.72) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* HERO CENTER CONTENT */}
      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          paddingTop: "80px",
          paddingBottom: "40px",
          textAlign: "center",
        }}
      >
        <h1
          className="font-editorial"
          style={{
            fontSize: "clamp(2.4rem, 6.8vw, 5.75rem)",
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            textTransform: "uppercase",
            color: "var(--text-main)",
            maxWidth: "1050px",
            margin: "0 auto 36px auto",
            textShadow: "0 4px 24px rgba(0, 0, 0, 0.65)",
          }}
        >
          CRIAMOS CONEXÕES
          <br />
          ATRAVÉS DE{" "}
          <span style={{ color: "var(--accent-sand)" }}>CONTEÚDO</span>
        </h1>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <button onClick={onOpenPortfolio} className="btn-primary">
            Ver Cases
            <ArrowRight style={{ width: "16px", height: "16px" }} />
          </button>
          <button onClick={handleOpenContact} className="btn-secondary" style={{ backgroundColor: "rgba(12, 16, 20, 0.62)" }}>
            Fale com a gente
          </button>
        </div>
      </div>
    </section>
  );
};
