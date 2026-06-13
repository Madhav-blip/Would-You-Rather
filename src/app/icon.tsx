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
          fontSize: 38,
          borderRadius: 14,
          background: "linear-gradient(135deg, #7c5cff 0%, #ff5fa2 60%, #34e0ff 100%)",
        }}
      >
        🤔
      </div>
    ),
    { ...size },
  );
}
