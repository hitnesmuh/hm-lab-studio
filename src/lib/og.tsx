import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Template OG 1200×630: monokrom, teks di area aman tengah 1000×500. */
export function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "65px 100px",
          background: "#0A0E1A",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 8, fontWeight: 700 }}>HM LAB STUDIO</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, color: "#A1A1AA", textTransform: "uppercase" }}>
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: title.length > 40 ? 60 : 76,
              fontWeight: 800,
              lineHeight: 1.05,
              textTransform: "uppercase",
            }}
          >
            {title}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#A1A1AA" }}>Dirancang rapi, dibangun andal.</div>
      </div>
    ),
    ogSize,
  );
}
