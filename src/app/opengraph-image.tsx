import { ImageResponse } from "next/og";
import { portfolio as p } from "@/data/portfolio";

export const alt = `${p.person.name} – AI/ML Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#060a16,#101a3a)", color: "#e8ecf7" }}>
        <div style={{ fontSize: 28, color: "#22d3ee" }}>{p.person.location}</div>
        <div style={{ fontSize: 72, fontWeight: 700, marginTop: 16 }}>{p.person.name}</div>
        <div style={{ fontSize: 36, marginTop: 16, color: "#94a0bd" }}>AI/ML Engineer · Generative AI · LLM &amp; RAG</div>
      </div>
    ),
    size,
  );
}
