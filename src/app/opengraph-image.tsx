import { ImageResponse } from "next/og";

export const alt = "Daniel Acuña Torres — Websites for service businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(145deg, #08090c 0%, #122a26 55%, #0b1a18 100%)",
          color: "#e8eef4",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: 28,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(232, 238, 244, 0.62)",
          }}
        >
          DA
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 650,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              maxWidth: 920,
            }}
          >
            Daniel Acuña Torres
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "rgba(232, 238, 244, 0.72)",
              letterSpacing: "-0.01em",
              maxWidth: 860,
            }}
          >
            Bilingual websites for service businesses
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.04em",
            color: "#8fa3b5",
          }}
        >
          daniel-acuna.vercel.app
        </div>
      </div>
    ),
    { ...size },
  );
}
