import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export const Navbar = ({ config }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Status", href: "#status" },
    { label: "Features", href: "#features" },
    { label: "Community", href: "#community" },
    { label: "Team", href: "#team" },
    { label: "Roadmap", href: "#roadmap" },
  ];

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? "12px 0" : "20px 0",
          background: scrolled
            ? "rgba(26, 28, 27, 0.85)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(217, 251, 6, 0.08)"
            : "none",
          transition: "padding 0.3s ease, background 0.3s ease, border-bottom 0.3s ease",
        }}
      >
        <div
          className="section-container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 900,
                fontSize: "1.25rem",
                color: "var(--brand-primary)",
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
              }}
            >
              MOONRISE
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: "1.25rem",
                color: "var(--text-white)",
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
              }}
            >
              MILITARY
            </span>
          </a>

          {/* Desktop Links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
            className="nav-desktop"
          >
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--text-white)",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  padding: "8px 16px",
                  cursor: "pointer",
                  borderRadius: "8px",
                  transition: "color 0.3s ease, background 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = "var(--brand-primary)";
                  e.target.style.background = "rgba(217, 251, 6, 0.06)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = "var(--text-white)";
                  e.target.style.background = "none";
                }}
              >
                {link.label}
              </button>
            ))}
            <a
              href={config.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{
                padding: "0.5em 1.5em",
                fontSize: "0.8rem",
                minHeight: "38px",
                marginLeft: "8px",
              }}
            >
              Discord
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="nav-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: "none",
              background: "none",
              border: "1px solid var(--border-medium)",
              borderRadius: "8px",
              padding: "8px",
              cursor: "pointer",
              color: "var(--text-white)",
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="nav-mobile-menu"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 99,
            background: "rgba(26, 28, 27, 0.96)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            padding: "20px",
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-white)",
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.25rem",
                fontWeight: 600,
                padding: "12px 24px",
                cursor: "pointer",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--brand-primary)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--text-white)")}
            >
              {link.label}
            </button>
          ))}
          <a
            href={config.discordInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ marginTop: "16px" }}
          >
            Join Discord
          </a>
        </div>
      )}

      {/* Responsive CSS for nav */}
      <style>{`
        @media (max-width: 767px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: flex !important; }
        }
        @media (min-width: 768px) {
          .nav-mobile-menu { display: none !important; }
        }
      `}</style>
    </>
  );
};
