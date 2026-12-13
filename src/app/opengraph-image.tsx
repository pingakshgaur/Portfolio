import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Pingaksh Gaur — AI Systems, Data Science & Software Engineer";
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
          alignItems: "center",
          justifyContent: "center",
          background: "#070708",
          position: "relative",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "48px",
        }}
      >
        {/* Background Chrome Orb */}
        <div
          style={{
            position: "absolute",
            top: "-80px",
            right: "60px",
            width: "380px",
            height: "380px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle at 30% 30%, #f8fafc 0%, #94a3b8 32%, #334155 68%, #09090b 100%)",
            opacity: 0.65,
          }}
        />
        {/* Lower-left Metallic Ring */}
        <div
          style={{
            position: "absolute",
            bottom: "-90px",
            left: "-60px",
            width: "320px",
            height: "320px",
            borderRadius: "9999px",
            border: "28px solid rgba(226, 232, 240, 0.25)",
          }}
        />

        {/* Thick Frosted Glass Slab */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRadius: "28px",
            border: "2px solid rgba(255, 255, 255, 0.24)",
            background:
              "linear-gradient(140deg, rgba(255, 255, 255, 0.12) 0%, rgba(24, 26, 32, 0.78) 45%, rgba(12, 13, 17, 0.88) 100%)",
            padding: "52px 58px",
            boxShadow: "0 28px 64px rgba(0, 0, 0, 0.85)",
          }}
        >
          {/* Top Eyebrow */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              color: "#a1a1aa",
              fontSize: "20px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "9999px",
                  background: "#38bdf8",
                }}
              />
              <span style={{ color: "#fafafa", fontWeight: 700 }}>PINGAKSH GAUR</span>
            </div>
            <span>PORTFOLIO // EDITION 2026</span>
          </div>

          {/* Main Display Copy */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                color: "#fafafa",
                fontSize: "64px",
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.03em",
              }}
            >
              <span>THINK SHARP. BUILD BOLD.</span>
              <span>LEAVE A MARK.</span>
            </div>
            <div
              style={{
                color: "#d4d4d8",
                fontSize: "26px",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              I TURN WILD IDEAS INTO WORKING SOFTWARE.
            </div>
          </div>

          {/* Bottom Metadata Pills */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(255, 255, 255, 0.16)",
              paddingTop: "24px",
              color: "#a1a1aa",
              fontSize: "20px",
            }}
          >
            <div style={{ display: "flex", gap: "14px" }}>
              {["AI Systems", "Software Dev", "Product"].map((tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "12px",
                    border: "1px solid rgba(255, 255, 255, 0.18)",
                    background: "#131317",
                    color: "#e4e4e7",
                    fontSize: "18px",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
            <span style={{ color: "#d4d4d8" }}>Bengaluru, IN · BCA Data Science</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
