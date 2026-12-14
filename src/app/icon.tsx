import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#08090c",
          color: "#e8eef4",
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "0.08em",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        DA
      </div>
    ),
    { ...size },
  );
}
