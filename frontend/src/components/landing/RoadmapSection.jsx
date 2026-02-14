import React from "react";
import { ChevronRight } from "lucide-react";

export const RoadmapSection = ({ config }) => {
  return (
    <section
      id="roadmap"
      style={{
        padding: "96px 0",
        position: "relative",
      }}
    >
      {/* Subtle separator */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          maxWidth: "1200px",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(63,72,22,0.4), transparent)",
        }}
      />

      <div className="section-container">
        <div
          className="fade-in-up"
          style={{ textAlign: "center", marginBottom: "56px" }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "var(--brand-primary)",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
            }}
          >
            What's Next
          </span>
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--text-white)",
              textTransform: "uppercase",
              marginTop: "8px",
              letterSpacing: "-0.03em",
            }}
          >
            Roadmap
          </h2>
        </div>

        {/* Timeline */}
        <div
          className="fade-in-up"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            position: "relative",
          }}
        >
          {/* Connection line */}
          <div
            className="roadmap-line"
            style={{
              position: "absolute",
              top: "32px",
              left: "10%",
              right: "10%",
              height: "2px",
              background:
                "linear-gradient(90deg, var(--border-medium), var(--brand-primary), var(--border-medium))",
              opacity: 0.3,
              zIndex: 0,
            }}
          />

          {config.roadmap.map((quarter, idx) => (
            <div
              key={idx}
              className="glass-panel"
              style={{
                padding: "28px 24px",
                position: "relative",
                zIndex: 1,
                transition:
                  "border-color 0.4s ease, transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor =
                  "rgba(217, 251, 6, 0.3)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor =
                  "rgba(217, 251, 6, 0.12)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {/* Timeline dot */}
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: idx === 0 ? "var(--brand-primary)" : "var(--secondary-olive)",
                  border: `2px solid ${
                    idx === 0 ? "var(--brand-primary)" : "var(--border-medium)"
                  }`,
                  boxShadow:
                    idx === 0
                      ? "0 0 12px var(--brand-glow-strong)"
                      : "none",
                  marginBottom: "20px",
                }}
              />

              {/* Quarter title */}
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 800,
                  fontSize: "1.15rem",
                  color:
                    idx === 0
                      ? "var(--brand-primary)"
                      : "var(--text-white)",
                  marginBottom: "16px",
                  letterSpacing: "-0.02em",
                }}
              >
                {quarter.title}
              </h3>

              {/* Items */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {quarter.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                    }}
                  >
                    <ChevronRight
                      size={14}
                      style={{
                        color: "var(--brand-primary)",
                        flexShrink: 0,
                        marginTop: "3px",
                        opacity: 0.7,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.82rem",
                        fontWeight: 500,
                        color: "var(--text-secondary)",
                        lineHeight: 1.4,
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 991px) {
          #roadmap .fade-in-up > div:not(.roadmap-line) {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .roadmap-line {
            display: none !important;
          }
        }
        @media (max-width: 600px) {
          #roadmap .fade-in-up > div:not(.roadmap-line) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
