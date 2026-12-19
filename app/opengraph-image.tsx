import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image affichée lors d'un partage du site (WhatsApp, Instagram, iMessage…) : le logo sur fond crème. */
export default async function OpengraphImage() {
  const svg = await readFile(path.join(process.cwd(), "public", siteConfig.logo.src), "utf8");
  const logo = `data:image/svg+xml;base64,${Buffer.from(svg.replaceAll("currentColor", siteConfig.colors.ink)).toString("base64")}`;
  const width = 760;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: siteConfig.colors.cream,
      }}
    >
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img src={logo} width={width} height={Math.round(width / siteConfig.logo.ratio)} />
    </div>,
    size,
  );
}
