import { ImageResponse } from "next/og";

export const alt = "Anil Suva — Full-Stack Developer";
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
          padding: "72px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.18), transparent 45%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.1), transparent 40%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 24,
            color: "#34d399",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>AS.</span>
          <span style={{ color: "#52525b" }}>/</span>
          <span style={{ color: "#a1a1aa" }}>anilsuva.com</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Anil Suva
          </div>
          <div style={{ fontSize: 38, color: "#d4d4d8", fontWeight: 500 }}>
            Full-Stack Developer &amp; Software Engineer
          </div>
          <div style={{ fontSize: 24, color: "#a1a1aa", maxWidth: "900px", lineHeight: 1.4 }}>
            Building real-time multiplayer engines, web apps, and interactive developer experiences with Next.js, TypeScript, Node.js &amp; Python.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 22,
            color: "#d4d4d8",
          }}
        >
          <span
            style={{
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              color: "#34d399",
            }}
          >
            OmniPlay (16 Playable Games)
          </span>
          <span
            style={{
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "#18181b",
              border: "1px solid #27272a",
            }}
          >
            Laptop Builder
          </span>
          <span
            style={{
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "#18181b",
              border: "1px solid #27272a",
            }}
          >
            Blood Finder
          </span>
          <span
            style={{
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "#18181b",
              border: "1px solid #27272a",
            }}
          >
            Digital Clone AI
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
