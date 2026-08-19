import { ImageResponse } from "next/og";
import { siteConfig } from "@/constants/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1a1c24",
          color: "#f4f5f7",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#7ddeb0",
          }}
        >
          {siteConfig.hero.eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.4,
              color: "#b8bcc8",
              maxWidth: 900,
            }}
          >
            {siteConfig.hero.headline}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            color: "#8b90a0",
          }}
        >
          {siteConfig.location}
        </div>
      </div>
    ),
    { ...size },
  );
}
