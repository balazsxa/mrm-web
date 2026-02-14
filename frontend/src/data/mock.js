// MOONRISE MILITARY - Server Configuration
// All content is configurable from this single file
// Later this can be replaced with a backend API or config.json fetch

export const CONFIG = {
  serverName: "MOONRISE MILITARY",
  tagline: "Tactical Operations. No Mercy. Pure PvP.",
  discordInviteUrl: "https://discord.gg/moonrise-military",
  cfxConnectUrl: "cfx.re/join/abc123",

  communityDescription:
    "Join the most dedicated military roleplay community on FiveM. We offer a hardcore PvP experience with balanced gameplay, regular events, and a fair environment for all soldiers.",
  communityBullets: [
    "Hardcore PvP focused gameplay",
    "Weekly tactical operations & events",
    "Fair play enforced – zero tolerance for cheaters",
    "Active staff team 24/7",
    "Custom military systems & vehicles",
  ],

  owners: [
    {
      name: "ShadowCommander",
      roleLabel: "Owner",
      description:
        "Founder & lead strategist. Building the ultimate military RP experience since 2022.",
      discordProfileUrl: "https://discord.com/users/000000000000000001",
    },
    {
      name: "IronWolf",
      roleLabel: "Co-Owner",
      description:
        "Operations manager & community lead. Keeping the server running at peak performance.",
      discordProfileUrl: "https://discord.com/users/000000000000000002",
    },
  ],

  developers: [
    {
      name: "NightCoder",
      roleLabel: "Lead Developer",
      description:
        "Full-stack developer. Responsible for custom scripts, systems, and server optimization.",
      discordProfileUrl: "https://discord.com/users/000000000000000003",
    },
    {
      name: "ByteStorm",
      roleLabel: "Developer",
      description:
        "Frontend & UI specialist. Creating immersive interfaces and HUD elements.",
      discordProfileUrl: "https://discord.com/users/000000000000000004",
    },
    {
      name: "PhantomScript",
      roleLabel: "Developer",
      description:
        "Backend systems & anti-cheat specialist. Keeping the server secure and stable.",
      discordProfileUrl: "https://discord.com/users/000000000000000005",
    },
  ],

  roadmap: [
    {
      title: "Q3 2025",
      items: [
        "Advanced PvP balancing system",
        "New military base interiors",
        "Squad formation mechanics",
        "Improved vehicle handling",
      ],
    },
    {
      title: "Q4 2025",
      items: [
        "Territory control system",
        "Custom weapon attachments",
        "Ranked competitive mode",
        "Holiday special events",
      ],
    },
    {
      title: "Q1 2026",
      items: [
        "New map expansion – Desert Ops",
        "AI-driven NPC patrols",
        "Economy system overhaul",
        "Cross-server alliance system",
      ],
    },
    {
      title: "Q2 2026",
      items: [
        "Mobile companion app",
        "Advanced anti-cheat v3.0",
        "Performance optimization phase",
        "Community tournament platform",
      ],
    },
  ],

  features: [
    {
      title: "Optimized Performance",
      description:
        "60+ FPS guaranteed with our custom-built optimization framework. No lag, no excuses.",
      icon: "Zap",
    },
    {
      title: "PvP Focused",
      description:
        "Built from the ground up for competitive military combat. Every firefight matters.",
      icon: "Crosshair",
    },
    {
      title: "Active Staff",
      description:
        "24/7 moderation team ensuring fair gameplay and quick issue resolution.",
      icon: "Shield",
    },
    {
      title: "Anti-Cheat Layers",
      description:
        "Multi-layered anti-cheat system with real-time detection and instant bans.",
      icon: "Lock",
    },
    {
      title: "Events & Rewards",
      description:
        "Weekly operations, tournaments, and exclusive rewards for top performers.",
      icon: "Trophy",
    },
    {
      title: "Custom Systems",
      description:
        "Proprietary military systems: ranks, squads, loadouts, and tactical operations.",
      icon: "Settings",
    },
  ],

  theme: {
    accentColor: "#d9fb06",
    glassOpacity: 0.08,
    backgroundGlowIntensity: 0.4,
  },

  // Server status mock data
  // TODO: Replace with actual CFX API call
  serverStatus: {
    online: true,
    players: 47,
    maxPlayers: 64,
    serverName: "MOONRISE MILITARY | Tactical RP",
    lastUpdated: "2025-08-15T14:30:00Z",
  },

  footer: {
    copyright: "© 2025 Moonrise Military. All rights reserved.",
    quickLinks: [
      { label: "Connect", url: "cfx.re/join/abc123" },
      { label: "Discord", url: "https://discord.gg/moonrise-military" },
      { label: "Rules", url: "#" },
    ],
    socials: [
      { platform: "Discord", url: "https://discord.gg/moonrise-military" },
      { platform: "YouTube", url: "#" },
      { platform: "Twitter", url: "#" },
    ],
  },
};
