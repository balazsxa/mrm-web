import React from "react";
import {
  Zap,
  Crosshair,
  Shield,
  Lock,
  Trophy,
  Settings,
} from "lucide-react";

const iconMap = {
  Zap,
  Crosshair,
  Shield,
  Lock,
  Trophy,
  Settings,
};

export const FeaturesSection = ({ config }) => {
  return (
    <section
      id="features"
      style={{
        padding: "96px 0",
        position: "relative",
      }}
    >
      {/* Subtle separator line */}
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
            Why Moonrise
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
            Server Features
          </h2>
        </div>

        <div
          className="fade-in-up"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon] || Zap;
            return (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  padding: "32px 28px",
                  transition:
                    "border-color 0.4s ease, transform 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor =
                    "rgba(217, 251, 6, 0.25)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor =
                    "rgba(217, 251, 6, 0.12)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: "rgba(63, 72, 22, 0.3)",
                    border: "1px solid var(--border-medium)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "20px",
                  }}
                >
                  <IconComponent
                    size={20}
                    style={{ color: "var(--brand-primary)" }}
                  />
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    color: "var(--text-white)",
                    marginBottom: "10px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {feature.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    color: "var(--text-secondary)",
                    lineHeight: 1.5,
                  }}
                >
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 991px) {
          #features .fade-in-up > div {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          #features .fade-in-up > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
