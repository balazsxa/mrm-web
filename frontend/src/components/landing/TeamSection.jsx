import React from "react";
import { ExternalLink, Crown, Code } from "lucide-react";

const TeamCard = ({ member, isOwner }) => {
  return (
    <div
      className="glass-panel"
      style={{
        padding: "28px",
        position: "relative",
        overflow: "hidden",
        transition: "border-color 0.4s ease, box-shadow 0.4s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = isOwner
          ? "var(--brand-primary)"
          : "rgba(217, 251, 6, 0.3)";
        e.currentTarget.style.boxShadow = isOwner
          ? "0 0 20px var(--brand-glow), inset 0 0 20px var(--brand-glow)"
          : "0 0 12px var(--brand-glow)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(217, 251, 6, 0.12)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Role badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "5px 14px",
          borderRadius: "10rem",
          border: `1px solid ${
            isOwner ? "var(--brand-primary)" : "var(--border-medium)"
          }`,
          background: isOwner
            ? "rgba(217, 251, 6, 0.1)"
            : "rgba(63, 72, 22, 0.3)",
          marginBottom: "20px",
        }}
      >
        {isOwner ? (
          <Crown size={13} style={{ color: "var(--brand-primary)" }} />
        ) : (
          <Code size={13} style={{ color: "var(--brand-primary)" }} />
        )}
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.7rem",
            fontWeight: 700,
            color: "var(--brand-primary)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          {member.roleLabel}
        </span>
      </div>

      {/* Name */}
      <h3
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 800,
          fontSize: "1.3rem",
          color: "var(--text-white)",
          marginBottom: "10px",
          letterSpacing: "-0.02em",
        }}
      >
        {member.name}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.85rem",
          fontWeight: 500,
          color: "var(--text-secondary)",
          lineHeight: 1.5,
          marginBottom: "20px",
        }}
      >
        {member.description}
      </p>

      {/* Discord link */}
      <a
        href={member.discordProfileUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.8rem",
          fontWeight: 600,
          color: "var(--brand-primary)",
          textDecoration: "none",
          transition: "opacity 0.3s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
      >
        Discord Profile
        <ExternalLink size={13} />
      </a>
    </div>
  );
};

export const TeamSection = ({ config }) => {
  return (
    <section
      id="team"
      style={{
        padding: "96px 0",
        position: "relative",
      }}
    >
      <div className="section-container">
        <div
          className="fade-in-up"
          style={{ textAlign: "center", marginBottom: "48px" }}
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
            The Team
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
            Owners & Developers
          </h2>
        </div>

        {/* Owners */}
        <div className="fade-in-up" style={{ marginBottom: "48px" }}>
          <h3
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: "0.85rem",
              color: "var(--text-secondary)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "20px",
            }}
          >
            Owners
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {config.owners.map((owner, idx) => (
              <TeamCard key={idx} member={owner} isOwner={true} />
            ))}
          </div>
        </div>

        {/* Developers */}
        <div className="fade-in-up">
          <h3
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: "0.85rem",
              color: "var(--text-secondary)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "20px",
            }}
          >
            Developers
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {config.developers.map((dev, idx) => (
              <TeamCard key={idx} member={dev} isOwner={false} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
