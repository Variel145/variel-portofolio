import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#FAF8F5",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: "#FFFFFF",
            border: "6px solid #111111",
            boxShadow: "14px 14px 0px #111111",
            padding: "48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                backgroundColor: "#F4B41A",
                color: "#111111",
                border: "3px solid #111111",
                padding: "8px 18px",
                fontSize: "22px",
                fontWeight: 800,
              }}
            >
              ISSUE #01 • WANTED FOR HIRE
            </span>
            <span
              style={{
                color: "#E23636",
                fontSize: "26px",
                fontWeight: 900,
              }}
            >
              ฿ 500,000,000+
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div
              style={{
                fontSize: "64px",
                fontWeight: 900,
                color: "#111111",
                lineHeight: 1.05,
              }}
            >
              VARIEL MARASI SIRAIT
            </div>
            <div
              style={{
                fontSize: "30px",
                fontWeight: 700,
                color: "#0057B8",
              }}
            >
              Data Science • Backend Engineering • Full Stack
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "4px solid #111111",
              paddingTop: "20px",
              fontSize: "22px",
              fontWeight: 700,
              color: "#111111",
            }}
          >
            <span>Backend Intern @ Disnaker Sleman</span>
            <span>Universitas Amikom Yogyakarta</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

