import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
export const alt = `${site.name} — ${site.role}`;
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
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 20% 0%, rgba(167,139,250,0.45), transparent 55%), radial-gradient(circle at 80% 100%, rgba(34,211,238,0.4), transparent 55%), #0a0b10",
          color: "#f4f4f8",
          fontFamily: "system-ui, sans-serif",
          letterSpacing: "-0.02em",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "linear-gradient(135deg, #a78bfa 0%, #22d3ee 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              color: "#0a0b10",
            }}
          >
            A
          </div>
          <div style={{ fontSize: 22, opacity: 0.8 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 32,
              opacity: 0.6,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            Senior Python · AI Engineer
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1,
              backgroundImage: "linear-gradient(120deg, #fff, #a78bfa, #22d3ee)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Calm, modern AI
            <br /> engineering.
          </div>
          <div style={{ fontSize: 30, opacity: 0.7, maxWidth: 900 }}>
            Production backends, agentic AI, and automation systems for
            fast-moving teams.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            opacity: 0.7,
          }}
        >
          <div>alexkovac.dev</div>
          <div style={{ display: "flex", gap: 16 }}>
            <span>Python</span>
            <span>·</span>
            <span>FastAPI</span>
            <span>·</span>
            <span>LangGraph</span>
            <span>·</span>
            <span>OpenAI</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
