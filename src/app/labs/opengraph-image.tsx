import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Ashish Labs — 24 Verified Empirical Experiments";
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
          backgroundColor: "#000000",
          color: "#ffffff",
          padding: "60px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Vercel style subtle grid line */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            border: "1px solid rgba(255,255,255,0.08)",
            margin: "24px",
            pointerEvents: "none",
          }}
        />

        {/* Top Header Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              borderRadius: "9999px",
              backgroundColor: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#a3a3a3",
              fontSize: "16px",
              fontWeight: 600,
              fontFamily: "monospace",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#10b981",
              }}
            />
            Ashish Labs // Research &amp; Benchmarks
          </div>
        </div>

        {/* Center Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1
            style={{
              fontSize: "56px",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.1,
              margin: 0,
              letterSpacing: "-0.03em",
            }}
          >
            24 Verified Empirical Experiments
          </h1>
          <p
            style={{
              fontSize: "24px",
              color: "#a3a3a3",
              margin: 0,
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Local SLM inference benchmarks, subagent sandboxing, AST invariant verifiers, and cognitive memory gatekeepers with verbatim reproduction proof dossiers.
          </p>
        </div>

        {/* Bottom Categories & Author */}
        <div
          style={{
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "16px", color: "#737373", fontSize: "16px", fontFamily: "monospace" }}>
            <span>4 Benchmarks</span>
            <span>·</span>
            <span>5 Chaos Audits</span>
            <span>·</span>
            <span>5 Cognitive State</span>
            <span>·</span>
            <span>6 Sandboxing</span>
            <span>·</span>
            <span>4 Edge</span>
          </div>
          <div style={{ color: "#ffffff", fontSize: "18px", fontWeight: 700, fontFamily: "monospace" }}>
            Ashish Dhankecha
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
