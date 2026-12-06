import { ImageResponse } from "next/og";

export const alt = "dev.nova — custom AI automation, MVP engineering, web and mobile development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "stretch",
          background: "#070a19",
          color: "white",
          display: "flex",
          fontFamily: "Arial, sans-serif",
          height: "100%",
          overflow: "hidden",
          padding: "72px 78px",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.52) 0%, rgba(124,58,237,0) 68%)",
            display: "flex",
            height: 560,
            left: -120,
            position: "absolute",
            top: -230,
            width: 560,
          }}
        />
        <div
          style={{
            background: "radial-gradient(circle, rgba(217,70,239,0.38) 0%, rgba(217,70,239,0) 70%)",
            bottom: -270,
            display: "flex",
            height: 620,
            position: "absolute",
            right: -130,
            width: 620,
          }}
        />
        <div
          style={{
            border: "1px solid rgba(167,139,250,0.22)",
            borderRadius: 34,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 58px",
            position: "relative",
            width: "100%",
          }}
        >
          <div style={{ alignItems: "center", display: "flex", fontSize: 38, fontWeight: 800 }}>
            <span>dev</span>
            <span style={{ color: "#c4b5fd" }}>.nova</span>
            <span
              style={{
                background: "rgba(139,92,246,0.16)",
                border: "1px solid rgba(167,139,250,0.34)",
                borderRadius: 999,
                color: "#ddd6fe",
                display: "flex",
                fontSize: 18,
                fontWeight: 600,
                marginLeft: 24,
                padding: "9px 16px",
              }}
            >
              A NovaShield studio
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
            <div style={{ fontSize: 68, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1.04 }}>
              Ideas into production-ready software.
            </div>
            <div style={{ color: "#aeb8d4", fontSize: 27, lineHeight: 1.4, marginTop: 24 }}>
              Custom AI automation · MVP engineering · Web & mobile development
            </div>
          </div>

          <div style={{ alignItems: "center", color: "#8d98b8", display: "flex", fontSize: 19 }}>
            <span>dev.novashield.in</span>
            <span style={{ color: "#a78bfa", margin: "0 14px" }}>•</span>
            <span>Discovery to deployment</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
