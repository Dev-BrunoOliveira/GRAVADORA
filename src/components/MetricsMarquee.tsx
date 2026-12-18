import React from "react";
import { AGENCY_METRICS } from "../data/gearData";

export const MetricsMarquee: React.FC = () => {
  return (
    <section
      id="manifesto"
      style={{
        backgroundColor: "var(--bg-primary)",
        overflow: "hidden",
        padding: "100px 0 90px",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      {/* EDITORIAL STATEMENT (sand.black sesh-02 style) */}
      <div className="container" style={{ marginBottom: "64px" }}>
        <div className="manifesto-layout">
          <div>
            <span
              className="font-display"
              style={{
                display: "block",
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--accent-sand)",
                marginBottom: "16px",
              }}
            >
              DOIS TERRITÓRIOS · UM PADRÃO
            </span>
            <h2
              className="font-editorial"
              style={{
                fontSize: "clamp(1.75rem, 3.6vw, 3.1rem)",
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                textTransform: "uppercase",
                color: "var(--text-main)",
              }}
            >
              NUNCA SEPARAMOS O VÍDEO BONITO DO VÍDEO QUE{" "}
              <span style={{ color: "var(--accent-sand)" }}>PERFORMA.</span>
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              gap: "16px",
            }}
          >
            <p
              className="font-script"
              style={{
                fontSize: "1.9rem",
                color: "var(--accent-sand)",
                lineHeight: 1.05,
              }}
            >
              experiências ao vivo &amp; campanhas digitais.
            </p>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.96rem",
                lineHeight: 1.65,
              }}
            >
              Da intensidade das pistas e festivais aos filmes estratégicos para grandes marcas — operamos com agilidade de set, direção precisa e entrega imediata em real time.
            </p>
          </div>
        </div>
      </div>

      {/* ARCHITECTURAL HAIRLINE METRICS GRID (sand.black sesh-10 style) */}
      <div className="container">
        <div className="metrics-grid">
          {AGENCY_METRICS.map((metric, idx) => (
            <div
              key={idx}
              className="metric-card"
              style={{
                backgroundColor: "var(--bg-surface)",
                padding: "32px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  className="font-display"
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    color: "var(--accent-sand)",
                  }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    backgroundColor: "var(--border-subtle)",
                  }}
                />
              </div>

              <div>
                <div
                  className="font-editorial metric-value"
                  style={{
                    fontSize: "clamp(2.4rem, 3.6vw, 3.2rem)",
                    fontWeight: 700,
                    lineHeight: 1,
                    marginBottom: "12px",
                    color: "var(--text-main)",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {metric.value}
                  {metric.unit && (
                    <span
                      className="metric-unit font-display"
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        marginLeft: "6px",
                        color: "var(--accent-sand)",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {metric.unit}
                    </span>
                  )}
                </div>
                <h3
                  className="metric-label font-display"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    color: "var(--text-main)",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    marginBottom: "6px",
                  }}
                >
                  {metric.label}
                </h3>
                <p
                  className="metric-desc"
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.5,
                  }}
                >
                  {metric.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .manifesto-layout {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: 48px;
          align-items: end;
        }
        @media (max-width: 868px) {
          .manifesto-layout {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
      `}</style>
    </section>
  );
};
