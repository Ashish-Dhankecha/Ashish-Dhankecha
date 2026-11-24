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
          backgroundColor: "#ffffff",
          padding: "60px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Soft emerald ambient glow in corner */}
        <div
          style={{
            position: "absolute",
            top: "-150px",
            right: "-150px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(5,150,105,0.15) 0%, rgba(255,255,255,0) 70%)",
          }}
        />

        {/* Top Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "#ecfdf5",
              border: "1px solid #a7f3d0",
              color: "#059669",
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
                backgroundColor: "#059669",
              }}
            />
            Ashish Labs · Systems Portfolio
          </div>
        </div>

        {/* Center Main Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1
            style={{
              fontSize: "64px",
              fontWeight: 900,
              color: "#0f172a",
              lineHeight: 1.1,
              margin: 0,
              letterSpacing: "-0.03em",
            }}
          >
            Ashish <span style={{ color: "#059669" }}>Dhankecha</span>
          </h1>
          <p
            style={{
              fontSize: "28px",
              fontWeight: 600,
              color: "#334155",
              margin: 0,
              lineHeight: 1.3,
            }}
          >
            AI Developer &amp; Systems Builder
          </p>
          <p
            style={{
              fontSize: "20px",
              color: "#64748b",
              margin: 0,
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Cognitive Runtimes · Sovereign Local SLMs · Autonomous Agents · 24 Empirical Lab Experiments
          </p>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #f1f5f9",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "20px", color: "#64748b", fontSize: "16px", fontFamily: "monospace" }}>
            <span>llama.cpp</span>
            <span>·</span>
            <span>PyTorch</span>
            <span>·</span>
            <span>Docker Sandboxes</span>
            <span>·</span>
            <span>AST Invariants</span>
          </div>
          <div style={{ color: "#059669", fontSize: "18px", fontWeight: 700, fontFamily: "monospace" }}>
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
