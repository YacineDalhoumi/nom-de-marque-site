import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image affichée lors d'un partage du site (WhatsApp, Instagram, iMessage…). */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: siteConfig.colors.cream,
        color: siteConfig.colors.ink,
        fontFamily: "serif",
      }}
    >
      <div style={{ fontSize: 64, letterSpacing: "0.3em", textTransform: "uppercase" }}>{siteConfig.name}</div>
      <div style={{ marginTop: 28, fontSize: 30, color: siteConfig.colors.accent, fontStyle: "italic" }}>
        {siteConfig.slogan}
      </div>
    </div>,
    size,
  );
}
