import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0c1f3a",
          color: "#f6f1e8",
          fontSize: 64,
          letterSpacing: "-0.05em",
          fontWeight: 600,
        }}
      >
        VTI
      </div>
    ),
    size,
  );
}
