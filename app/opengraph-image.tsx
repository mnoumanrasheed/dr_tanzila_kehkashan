import { ImageResponse } from "next/og";

export const alt = "Dr. Tanzila Kehkashan — AI Researcher & Computer Science Academic";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#F7F6F2",
          color: "#14213d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <div style={{ fontSize: 26, letterSpacing: 6, color: "#8a5a2b", textTransform: "uppercase" }}>
            VLCMatrix Research Lab
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -4 }}>Dr. Tanzila</div>
          <div style={{ fontSize: 112, lineHeight: 1.05, letterSpacing: -4, color: "#8a5a2b" }}>Kehkashan</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#4A5160" }}>
            Computer Vision · NLP · Explainable AI · University of Lahore
          </div>
        </div>
      </div>
    ),
    size,
  );
}
