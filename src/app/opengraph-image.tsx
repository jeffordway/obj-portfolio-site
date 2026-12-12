import { ImageResponse } from "next/og";

// The preview picture shown when someone shares a link to the site
// (LinkedIn, iMessage, Slack, X...). Next.js draws it once at build time.
// Project pages use their own hero photo instead.

export const alt = "Jeff Ordway: Purpose-Driven Design and Development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          // Same dark gray as the site's dark mode
          background: "#030712",
          color: "#f9fafb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, color: "#9ca3af", marginBottom: 24 }}>
          jeffordway.com
        </div>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
          Jeff Ordway
        </div>
        <div style={{ fontSize: 48, marginTop: 24, color: "#d1d5db" }}>
          Purpose-Driven Design and Development
        </div>
      </div>
    ),
    size
  );
}
