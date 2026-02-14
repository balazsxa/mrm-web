import React, { useEffect } from "react";
import { CONFIG } from "../data/mock";
import { Navbar } from "../components/landing/Navbar";
import { HeroSection } from "../components/landing/HeroSection";
import { ServerStatus } from "../components/landing/ServerStatus";
import { CommunitySection } from "../components/landing/CommunitySection";
import { TeamSection } from "../components/landing/TeamSection";
import { RoadmapSection } from "../components/landing/RoadmapSection";
import { FeaturesSection } from "../components/landing/FeaturesSection";
import { FooterSection } from "../components/landing/FooterSection";

export default function LandingPage() {
  useEffect(() => {
    // Intersection Observer for fade-in animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = document.querySelectorAll(".fade-in-up");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        background: "var(--bg-page)",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* Background ambient glow */}
      <div className="bg-glow" />

      {/* Navigation */}
      <Navbar config={CONFIG} />

      {/* Sections */}
      <main style={{ position: "relative", zIndex: 1 }}>
        <HeroSection config={CONFIG} />
        <ServerStatus config={CONFIG} />
        <FeaturesSection config={CONFIG} />
        <CommunitySection config={CONFIG} />
        <TeamSection config={CONFIG} />
        <RoadmapSection config={CONFIG} />
      </main>

      {/* Footer */}
      <FooterSection config={CONFIG} />
    </div>
  );
}
