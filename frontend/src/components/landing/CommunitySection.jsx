import React from "react";
import { CheckCircle, MessageCircle } from "lucide-react";

export const CommunitySection = ({ config }) => {
  return (
    <section
      id="community"
      style={{
        padding: "96px 0",
        position: "relative",
      }}
    >
      <div className="section-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "64px",
            alignItems: "center",
          }}
          className="community-grid"
        >
          {/* Left - Text content */}
          <div className="fade-in-up">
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
              Community
            </span>
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "var(--text-white)",
                textTransform: "uppercase",
                marginTop: "8px",
                marginBottom: "20px",
                letterSpacing: "-0.03em",
                lineHeight: 0.95,
              }}
            >
              Join Our
              <br />
              <span style={{ color: "var(--brand-primary)" }}>Discord</span>
            </h2>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1rem",
                fontWeight: 500,
                color: "var(--text-secondary)",
                lineHeight: 1.6,
                marginBottom: "32px",
                maxWidth: "480px",
              }}
            >
              {config.communityDescription}
            </p>

            <a
              href={config.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ marginBottom: "0" }}
            >
              <MessageCircle size={18} />
              Join Discord Server
            </a>
          </div>

          {/* Right - Bullet points */}
          <div className="fade-in-up">
            <div
              className="glass-panel"
              style={{ padding: "32px" }}
            >
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  color: "var(--text-white)",
                  marginBottom: "24px",
                  textTransform: "uppercase",
                  letterSpacing: "-0.02em",
                }}
              >
                Why Choose Us
              </h3>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {config.communityBullets.map((bullet, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                      padding: "12px",
                      borderRadius: "10px",
                      background: "rgba(63, 72, 22, 0.15)",
                      border: "1px solid rgba(63, 72, 22, 0.2)",
                      transition: "border-color 0.3s ease, background 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--border-medium)";
                      e.currentTarget.style.background = "rgba(63, 72, 22, 0.25)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(63, 72, 22, 0.2)";
                      e.currentTarget.style.background = "rgba(63, 72, 22, 0.15)";
                    }}
                  >
                    <CheckCircle
                      size={18}
                      style={{
                        color: "var(--brand-primary)",
                        flexShrink: 0,
                        marginTop: "2px",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.9rem",
                        fontWeight: 500,
                        color: "var(--text-white)",
                        lineHeight: 1.4,
                      }}
                    >
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 767px) {
          .community-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
};
