import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Icône d'onglet : l'initiale de la marque (remplacez par votre logo : app/icon.png). */
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: siteConfig.colors.accent,
        color: siteConfig.colors.cream,
        fontSize: 40,
        fontFamily: "serif",
      }}
    >
      {siteConfig.name.charAt(0)}
    </div>,
    size,
  );
}
