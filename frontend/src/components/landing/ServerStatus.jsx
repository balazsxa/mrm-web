import React, { useState, useEffect } from "react";
import { Wifi, WifiOff, Users, Clock } from "lucide-react";

// TODO: StatusProvider - Replace with actual CFX API integration
// Example: fetch(`https://servers-frontend.fivem.net/api/servers/single/${serverId}`)
// The StatusProvider function is a placeholder for future CFX status API integration
const StatusProvider = {
  // TODO: Implement actual CFX API call here
  fetchStatus: async (/* cfxServerId */) => {
    // Placeholder: Return mock data
    // Replace this with actual API call:
    // const response = await fetch(`https://servers-frontend.fivem.net/api/servers/single/${cfxServerId}`);
    // const data = await response.json();
    // return { online: true, players: data.Data.clients, maxPlayers: data.Data.sv_maxclients, serverName: data.Data.hostname };
    return null;
  },
};

export const ServerStatus = ({ config }) => {
  const [status, setStatus] = useState(config.serverStatus);
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleString());

  useEffect(() => {
    // TODO: Replace mock with real CFX API call via StatusProvider
    const fetchData = async () => {
      const liveStatus = await StatusProvider.fetchStatus();
      if (liveStatus) {
        setStatus(liveStatus);
      }
      setLastUpdated(new Date().toLocaleString());
    };
    fetchData();
    // Auto-refresh every 60 seconds
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, []);

  const playerPercentage = (status.players / status.maxPlayers) * 100;

  return (
    <section
      id="status"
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
            Live Status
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
            Server Status
          </h2>
        </div>

        <div
          className="fade-in-up glass-panel"
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            padding: "32px",
          }}
        >
          {/* Online/Offline indicator */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              {status.online ? (
                <Wifi size={20} style={{ color: "var(--brand-primary)" }} />
              ) : (
                <WifiOff size={20} style={{ color: "#ef4444" }} />
              )}
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: status.online
                    ? "var(--brand-primary)"
                    : "#ef4444",
                  textTransform: "uppercase",
                }}
              >
                {status.online ? "Online" : "Offline"}
              </span>
            </div>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.8rem",
                fontWeight: 500,
                color: "var(--text-secondary)",
                padding: "4px 12px",
                background: "rgba(63, 72, 22, 0.3)",
                borderRadius: "10rem",
              }}
            >
              FiveM
            </span>
          </div>

          {/* Server name */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.1rem",
              fontWeight: 600,
              color: "var(--text-white)",
              marginBottom: "24px",
            }}
          >
            {status.serverName}
          </p>

          {/* Player count */}
          <div style={{ marginBottom: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Users size={16} style={{ color: "var(--text-secondary)" }} />
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    color: "var(--text-secondary)",
                  }}
                >
                  Players
                </span>
              </div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  color: "var(--text-white)",
                }}
              >
                {status.players}
                <span
                  style={{
                    color: "var(--text-secondary)",
                    fontWeight: 500,
                    fontSize: "0.9rem",
                  }}
                >
                  {" "}
                  / {status.maxPlayers}
                </span>
              </span>
            </div>

            {/* Progress bar */}
            <div
              style={{
                width: "100%",
                height: "6px",
                background: "rgba(63, 72, 22, 0.3)",
                borderRadius: "10rem",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${playerPercentage}%`,
                  height: "100%",
                  background: "var(--brand-primary)",
                  borderRadius: "10rem",
                  boxShadow: "0 0 10px var(--brand-glow-strong)",
                  transition: "width 0.6s ease",
                }}
              />
            </div>
          </div>

          {/* Last updated */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              marginTop: "20px",
              paddingTop: "16px",
              borderTop: "1px solid rgba(63, 72, 22, 0.3)",
            }}
          >
            <Clock size={13} style={{ color: "var(--text-muted)" }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.7rem",
                fontWeight: 500,
                color: "var(--text-muted)",
              }}
            >
              Last updated: {lastUpdated}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
