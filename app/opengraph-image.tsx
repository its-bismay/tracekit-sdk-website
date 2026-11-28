import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";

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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 84px",
          backgroundColor: "#0c0e14",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              backgroundColor: "#4f46e5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "32px",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            T
          </div>
          <span
            style={{
              fontSize: "48px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            {siteConfig.name}
          </span>
        </div>

        <div
          style={{
            fontSize: "36px",
            fontWeight: 500,
            color: "#cbd5e1",
            lineHeight: 1.35,
            maxWidth: "880px",
          }}
        >
          {siteConfig.tagline}
        </div>

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            gap: "16px",
            fontSize: "22px",
            color: "#94a3b8",
          }}
        >
          <span>pip install {siteConfig.packageName}</span>
          <span>·</span>
          <span>Python {siteConfig.pythonVersion}</span>
          <span>·</span>
          <span>Zero dependencies</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
