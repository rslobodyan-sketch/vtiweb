import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c1f3a",
          color: "#fffdf8",
          padding: "72px",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#f3d4b8",
          }}
        >
          Voice Talent International
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, lineHeight: 0.95, letterSpacing: "-0.04em" }}>
            Every Name Matters.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "rgba(255,253,248,0.72)", maxWidth: 760 }}>
            Professional name readers and commencement specialists for universities and colleges.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
