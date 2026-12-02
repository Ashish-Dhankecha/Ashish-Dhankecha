import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Ashish Dhankecha — AI Developer & Systems Builder";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#292d32",
          padding: "60px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle emerald radial glow */}
        <div
          style={{
            position: "absolute",
            top: "-140px",
            right: "-140px",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(16,185,129,0.16) 0%, rgba(41,45,50,0) 70%)",
          }}
        />

        {/* Top Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "#23272c",
              border: "1px solid rgba(16,185,129,0.35)",
              color: "#10b981",
              fontSize: "18px",
              fontWeight: 700,
              fontFamily: "monospace",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: "#10b981",
              }}
            />
            Ashish Labs · Systems &amp; AI Portfolio
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1
            style={{
              fontSize: "66px",
              fontWeight: 900,
              color: "#f4f4f6",
              lineHeight: 1.08,
              margin: 0,
              letterSpacing: "-0.03em",
            }}
          >
            Ashish <span style={{ color: "#10b981" }}>Dhankecha</span>
          </h1>
          <p
            style={{
              fontSize: "28px",
              fontWeight: 600,
              color: "#d1d5db",
              margin: 0,
              lineHeight: 1.3,
            }}
          >
            AI Developer &amp; Systems Builder · Surat, India
          </p>
          <p
            style={{
              fontSize: "20px",
              color: "#9ca3af",
              margin: 0,
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            ÆON Cognitive OS · SIH26117 Sovereign Workbench · Ashish Labs (lab.ashishdhankecha.com)
          </p>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "18px",
              color: "#9ca3af",
              fontSize: "16px",
              fontFamily: "monospace",
            }}
          >
            <span>Python</span>
            <span>·</span>
            <span>TypeScript</span>
            <span>·</span>
            <span>Next.js</span>
            <span>·</span>
            <span>llama.cpp</span>
            <span>·</span>
            <span>Docker</span>
          </div>
          <div
            style={{
              color: "#10b981",
              fontSize: "18px",
              fontWeight: 700,
              fontFamily: "monospace",
            }}
          >
            ashishdhankecha256@gmail.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
