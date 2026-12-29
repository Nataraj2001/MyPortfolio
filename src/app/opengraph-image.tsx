import { ImageResponse } from "next/og";
import { portfolioConfig } from "@/config/portfolio";

export const alt = `${portfolioConfig.personal.name} — ${portfolioConfig.personal.title}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { personal } = portfolioConfig;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #060913 0%, #0f172a 55%, #17153b 100%)",
          padding: "64px",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            borderRadius: "9999px",
            border: "1px solid rgba(52, 211, 153, 0.4)",
            background: "rgba(16, 185, 129, 0.12)",
            padding: "10px 20px",
            fontSize: "20px",
            fontWeight: 700,
            color: "#6ee7b7",
            alignSelf: "flex-start",
          }}
        >
          {personal.availabilityBadge}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "64px", fontWeight: 800, lineHeight: 1.1 }}>
            {personal.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 700,
              color: "#93c5fd",
            }}
          >
            {personal.heroRoles}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            {personal.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#94a3b8",
          }}
        >
          <span>Java • Spring Boot • React.js • Microservices • SQL</span>
          <span>{personal.currentLocation} • {personal.experienceYears} Exp</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
