import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Pingaksh Gaur | Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadAssets() {
  const root = process.cwd();
  const [syneExtraBold, dmSansBold, plexMonoSemiBold, profileBuffer] = await Promise.all([
    readFile(path.join(root, "src/assets/fonts/Syne-ExtraBold.ttf")),
    readFile(path.join(root, "src/assets/fonts/DMSans-Bold.ttf")),
    readFile(path.join(root, "src/assets/fonts/IBMPlexMono-SemiBold.ttf")),
    readFile(path.join(root, "public/profile.jpg")),
  ]);

  const profileSrc = `data:image/jpeg;base64,${profileBuffer.toString("base64")}`;

  return {
    syneExtraBold,
    dmSansBold,
    plexMonoSemiBold,
    profileSrc,
  };
}

export default async function OpenGraphImage() {
  const { syneExtraBold, dmSansBold, plexMonoSemiBold, profileSrc } = await loadAssets();

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "#050608",
          padding: "36px",
          fontFamily: '"DM Sans", sans-serif',
        }}
      >
        {/* Ambient Sky-Blue Studio Glow (Top-Left / Center) */}
        <div
          style={{
            position: "absolute",
            top: "-180px",
            left: "120px",
            width: "760px",
            height: "520px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(56, 189, 248, 0.06) 46%, rgba(5, 6, 8, 0) 74%)",
          }}
        />

        {/* Ambient Cool Platinum Glow (Bottom-Right) */}
        <div
          style={{
            position: "absolute",
            bottom: "-180px",
            right: "40px",
            width: "620px",
            height: "460px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(148, 163, 184, 0.18) 0%, rgba(56, 189, 248, 0.07) 48%, rgba(5, 6, 8, 0) 74%)",
          }}
        />

        {/* Sculptural Top-Right Chrome Orb (peeking cleanly behind bento seam) */}
        <div
          style={{
            position: "absolute",
            top: "-88px",
            right: "318px",
            width: "260px",
            height: "260px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle at 30% 28%, #f8fafc 0%, #94a3b8 34%, #334155 68%, #09090b 100%)",
            opacity: 0.72,
          }}
        />

        {/* Subtle Lower-Left Chrome Ring */}
        <div
          style={{
            position: "absolute",
            bottom: "-115px",
            left: "-85px",
            width: "290px",
            height: "290px",
            borderRadius: "9999px",
            border: "24px solid rgba(226, 232, 240, 0.14)",
          }}
        />

        {/* Subtle Floating Pearl Orb (Bottom-Right Edge) */}
        <div
          style={{
            position: "absolute",
            bottom: "18px",
            right: "10px",
            width: "76px",
            height: "76px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle at 32% 30%, #ffffff 0%, #cbd5e1 42%, #334155 82%, #09090b 100%)",
            opacity: 0.6,
          }}
        />

        {/* Main Asymmetric 2-Card Bento Layout */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            gap: "22px",
            position: "relative",
          }}
        >
          {/* LEFT CARD: Frosted-Glass Manifesto Slab */}
          <div
            style={{
              flex: 1,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
              overflow: "hidden",
              borderRadius: "28px",
              border: "1.5px solid rgba(255, 255, 255, 0.22)",
              background:
                "linear-gradient(142deg, rgba(255, 255, 255, 0.13) 0%, rgba(22, 25, 34, 0.84) 40%, rgba(10, 11, 15, 0.94) 100%)",
              padding: "38px 44px",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.78)",
            }}
          >
            {/* Top Specular Edge Highlight */}
            <div
              style={{
                position: "absolute",
                top: "0px",
                left: "36px",
                right: "36px",
                height: "2px",
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 35%, rgba(56,189,248,0.55) 68%, rgba(255,255,255,0) 100%)",
              }}
            />

            {/* Etched Dot-Grid Glass Overlay */}
            <div
              style={{
                position: "absolute",
                inset: "0px",
                backgroundImage:
                  "radial-gradient(circle, rgba(255, 255, 255, 0.16) 1.2px, transparent 1.2px)",
                backgroundSize: "24px 24px",
                opacity: 0.35,
              }}
            />

            {/* Top Brand & Edition Row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                position: "relative",
              }}
            >
              {/* Pg Monogram + Name */}
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    border: "1.5px solid rgba(255, 255, 255, 0.24)",
                    background: "rgba(9, 11, 16, 0.92)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 64 64"
                    width="28"
                    height="28"
                  >
                    <path
                      fill="#ffffff"
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M7 2H44C52.8 2 57.5 6.4 57.5 13C57.5 19.6 52.8 24 44 24H21V28.5H7V2ZM21 9.8V16.2H41.5C43.8 16.2 45 15.1 45 13C45 10.9 43.8 9.8 41.5 9.8H21Z"
                    />
                    <path
                      fill="#38bdf8"
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M57 32V38.2H51.8C53.2 39.6 54 41.4 54 43.5C54 48.2 48.8 51.2 38.5 51.2H26.5C24.4 51.2 23.4 51.9 23.4 53C23.4 54.1 24.5 54.7 27 54.7H44C52.5 54.7 56.5 57.2 56.5 61.5V62.5H43.5V61.6C43.5 60.4 42.3 59.8 39.5 59.8H21.5C13.5 59.8 9.5 57.3 9.5 53.3C9.5 50.6 11.4 48.7 15 47.8C11.2 46.5 9 44.1 9 41C9 35.8 15.2 32 28 32H57ZM29 37.8C24.2 37.8 21.8 39.1 21.8 41.4C21.8 43.7 24.2 45 29 45H35.5C40.2 45 42.6 43.7 42.6 41.4C42.6 39.1 40.2 37.8 35.5 37.8H29Z"
                    />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span
                    style={{
                      fontFamily: '"Syne", sans-serif',
                      fontSize: "21px",
                      fontWeight: 800,
                      letterSpacing: "0.04em",
                      color: "#fafafa",
                      lineHeight: 1.05,
                    }}
                  >
                    PINGAKSH GAUR
                  </span>
                  <span
                    style={{
                      fontFamily: '"IBM Plex Mono", monospace',
                      fontSize: "13px",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      color: "#94a3b8",
                      marginTop: "3px",
                    }}
                  >
                    BCA DATA SCIENCE / 2028
                  </span>
                </div>
              </div>

              {/* Edition Pill */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 15px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(56, 189, 248, 0.36)",
                  background: "rgba(56, 189, 248, 0.1)",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "9999px",
                    background: "#38bdf8",
                    boxShadow: "0 0 10px rgba(56, 189, 248, 0.9)",
                  }}
                />
                <span
                  style={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: "13.5px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    color: "#e0f2fe",
                  }}
                >
                  PORTFOLIO // 2026
                </span>
              </div>
            </div>

            {/* Centerpiece Display Headline */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "22px",
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  fontFamily: '"Syne", sans-serif',
                  fontSize: "48px",
                  fontWeight: 800,
                  lineHeight: 1.06,
                  letterSpacing: "-0.025em",
                  color: "#fafafa",
                }}
              >
                <span style={{ whiteSpace: "nowrap" }}>THINK SHARP.</span>
                <div style={{ display: "flex", alignItems: "baseline", gap: "14px" }}>
                  <span>BUILD</span>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ color: "#38bdf8" }}>BOLD</span>
                    <div
                      style={{
                        height: "4px",
                        width: "100%",
                        borderRadius: "9999px",
                        background:
                          "linear-gradient(90deg, #38bdf8 0%, rgba(255, 255, 255, 0.72) 100%)",
                        marginTop: "2px",
                      }}
                    />
                  </div>
                  <span style={{ marginLeft: "-14px" }}>.</span>
                </div>
                <span style={{ whiteSpace: "nowrap", marginTop: "2px" }}>LEAVE A MARK.</span>
              </div>

              <div
                style={{
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#d4d4d8",
                  letterSpacing: "-0.01em",
                }}
              >
                I turn wild ideas into working software.
              </div>
            </div>

            {/* Bottom Role / Pillar Pills */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid rgba(255, 255, 255, 0.14)",
                paddingTop: "22px",
                position: "relative",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                {[
                  { label: "AI Systems", accent: true },
                  { label: "Software Dev", accent: false },
                  { label: "Product", accent: false },
                ].map((tag) => (
                  <div
                    key={tag.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "10px 18px",
                      borderRadius: "13px",
                      border: tag.accent
                        ? "1px solid rgba(56, 189, 248, 0.42)"
                        : "1px solid rgba(255, 255, 255, 0.18)",
                      background: tag.accent
                        ? "rgba(56, 189, 248, 0.12)"
                        : "rgba(255, 255, 255, 0.06)",
                      color: tag.accent ? "#e0f2fe" : "#f4f4f5",
                      fontSize: "17.5px",
                      fontWeight: 700,
                    }}
                  >
                    {tag.accent && (
                      <div
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "9999px",
                          background: "#38bdf8",
                        }}
                      />
                    )}
                    <span>{tag.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT CARD: Studio Identity Rail + Portrait */}
          <div
            style={{
              width: "364px",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "16px",
              position: "relative",
              overflow: "hidden",
              borderRadius: "28px",
              border: "1.5px solid rgba(255, 255, 255, 0.22)",
              background:
                "linear-gradient(150deg, rgba(255, 255, 255, 0.12) 0%, rgba(20, 22, 30, 0.84) 44%, rgba(10, 11, 15, 0.94) 100%)",
              padding: "22px",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.78)",
            }}
          >
            {/* Top Specular Line */}
            <div
              style={{
                position: "absolute",
                top: "0px",
                left: "28px",
                right: "28px",
                height: "2px",
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.42) 50%, rgba(255,255,255,0) 100%)",
              }}
            />

            {/* Top Telemetry Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "9999px",
                    background: "#38bdf8",
                    boxShadow: "0 0 8px rgba(56, 189, 248, 0.9)",
                  }}
                />
                <span
                  style={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "#e4e4e7",
                  }}
                >
                  BENGALURU, IN
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "5px 11px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(52, 211, 153, 0.42)",
                  background: "rgba(6, 78, 59, 0.55)",
                }}
              >
                <div
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "9999px",
                    background: "#34d399",
                  }}
                />
                <span
                  style={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: "11.5px",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    color: "#a7f3d0",
                  }}
                >
                  OPEN TO WORK
                </span>
              </div>
            </div>

            {/* Portrait Frame */}
            <div
              style={{
                flex: 1,
                width: "100%",
                display: "flex",
                position: "relative",
                overflow: "hidden",
                borderRadius: "20px",
                border: "1.5px solid rgba(255, 255, 255, 0.2)",
                background: "#0b0d12",
              }}
            >
              <img
                src={profileSrc}
                alt="Pingaksh Gaur"
                width={404}
                height={539}
                style={{
                  position: "absolute",
                  top: "-124px",
                  left: "-42px",
                  width: "404px",
                  height: "539px",
                  objectFit: "cover",
                }}
              />
              {/* Editorial Bottom Vignette */}
              <div
                style={{
                  position: "absolute",
                  inset: "0px",
                  background:
                    "linear-gradient(180deg, rgba(5, 6, 8, 0.04) 0%, rgba(5, 6, 8, 0.0) 56%, rgba(5, 6, 8, 0.62) 100%)",
                }}
              />
            </div>

            {/* Bottom Live URL Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                borderRadius: "14px",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                background: "rgba(255, 255, 255, 0.06)",
              }}
            >
              <span
                style={{
                  fontFamily: '"IBM Plex Mono", monospace',
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#fafafa",
                  letterSpacing: "0.01em",
                }}
              >
                pingakshgaur.vercel.app
              </span>
              <span
                style={{
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#38bdf8",
                }}
              >
                ↗
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Syne",
          data: syneExtraBold,
          weight: 800,
          style: "normal",
        },
        {
          name: "DM Sans",
          data: dmSansBold,
          weight: 700,
          style: "normal",
        },
        {
          name: "IBM Plex Mono",
          data: plexMonoSemiBold,
          weight: 600,
          style: "normal",
        },
      ],
    }
  );
}
