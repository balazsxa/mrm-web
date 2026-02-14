import React from "react";
import { ChevronDown } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1713643562362-ee02557b21b1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwzfHxkYXJrJTIwbWlsaXRhcnklMjB0YWN0aWNhbHxlbnwwfHx8fDE3NzExMDY5NDh8MA&ixlib=rb-4.1.0&q=85";

export const HeroSection = ({ config }) => {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        padding: "120px 0 80px",
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      >
        <img
          src={HERO_IMAGE}
          alt="Military tactical operations"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
        {/* Dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(26,28,27,0.88) 0%, rgba(26,28,27,0.6) 50%, rgba(26,28,27,0.85) 100%)",
          }}
        />
        {/* Green ambient glow */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "10%",
            width: "400px",
            height: "400px",
            background:
              "radial-gradient(circle, rgba(217,251,6,0.08) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Content */}
      <div
        className="section-container"
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
        }}
      >
        <div style={{ maxWidth: "700px" }}>
          {/* Tagline badge */}
          <div
            className="fade-in-up"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              background: "rgba(63, 72, 22, 0.5)",
              border: "1px solid var(--border-medium)",
              borderRadius: "10rem",
              marginBottom: "28px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--brand-primary)",
                boxShadow: "0 0 8px var(--brand-glow-strong)",
              }}
            />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--brand-primary)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              FiveM Military RP
            </span>
          </div>

          {/* Title */}
          <h1
            className="fade-in-up"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(3rem, 6vw, 5.5rem)",
              lineHeight: 0.9,
              color: "var(--text-white)",
              textTransform: "uppercase",
              marginBottom: "24px",
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ color: "var(--brand-primary)" }}>MOONRISE</span>
            <br />
            MILITARY
          </h1>

          {/* Tagline */}
          <p
            className="fade-in-up"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.15rem",
              fontWeight: 500,
              color: "var(--text-secondary)",
              lineHeight: 1.5,
              marginBottom: "40px",
              maxWidth: "480px",
            }}
          >
            {config.tagline}
          </p>

          {/* CTA Buttons */}
          <div
            className="fade-in-up"
            style={{
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <a
              href={config.cfxConnectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Connect to Server
            </a>
            <a
              href={config.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Join Discord
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "4px",
          opacity: 0.5,
          cursor: "pointer",
        }}
        onClick={() =>
          document
            .querySelector("#status")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      >
        <span
          style={{
            fontSize: "0.7rem",
            fontWeight: 500,
            color: "var(--text-secondary)",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
          }}
        >
          Scroll
        </span>
        <ChevronDown
          size={18}
          style={{
            color: "var(--text-secondary)",
            animation: "bounce 2s infinite",
          }}
        />
        <style>{`
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(6px); }
            60% { transform: translateY(3px); }
          }
        `}</style>
      </div>
    </section>
  );
};
