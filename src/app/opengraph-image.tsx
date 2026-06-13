import { ImageResponse } from "next/og";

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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0b0a14 0%, #1d1733 45%, #3a1740 100%)",
          color: "white",
          fontFamily: "sans-serif",
          padding: 80,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 90, marginBottom: 20 }}>🤔</div>
        <div
          style={{
            fontSize: 76,
            fontWeight: 800,
            backgroundImage: "linear-gradient(120deg, #ff5fa2, #7c5cff 50%, #34e0ff)",
            backgroundClip: "text",
            color: "transparent",
            lineHeight: 1.1,
          }}
        >
          Would You Rather?
        </div>
        <div style={{ fontSize: 34, marginTop: 24, color: "#cfc9e8", maxWidth: 800 }}>
          300+ hilarious, dark &amp; deep dilemmas. Vote, build streaks, unlock achievements.
        </div>
      </div>
    ),
    { ...size },
  );
}
