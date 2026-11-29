import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getAssetBytes, getBrand } from "./brand";
import { beadColors, mosaics } from "@/components/beads";

// Share images (1200 x 630) in the Beadwork style: ink panel, headline on the
// left, the project's bead mosaic on the right. Fonts are bundled in
// src/assets (Bricolage Grotesque and Figtree, SIL Open Font License).
export const ogSize = { width: 1200, height: 630 };


async function fonts() {
  const dir = join(process.cwd(), "src/assets");
  const [bricolage, figtree] = await Promise.all([
    readFile(join(dir, "BricolageGrotesque-Bold.ttf")),
    readFile(join(dir, "Figtree-SemiBold.ttf")),
  ]);
  return [
    { name: "Bricolage", data: bricolage, weight: 700 as const, style: "normal" as const },
    { name: "Figtree", data: figtree, weight: 600 as const, style: "normal" as const },
  ];
}

export async function renderOg({ title, sub, mosaicId, tag }: { title: string; sub: string; mosaicId: string; tag?: string }) {
  const [{ body, contentType }, brand] = await Promise.all([getAssetBytes("logoLight"), getBrand()]);
  const logo = `data:${contentType};base64,${Buffer.from(body).toString("base64")}`;
  const logoHeight = 48;
  const logoWidth = Math.round((logoHeight * brand.logoLight.width) / brand.logoLight.height);
  const rows = mosaics[mosaicId] ?? mosaics["business-website"];
  const bead = 34;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#141414", padding: 64, fontFamily: "Figtree" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 48 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
          <img src={logo} alt="" width={logoWidth} height={logoHeight} />

          <div
            style={{
              display: "flex",
              marginTop: "auto",
              fontFamily: "Bricolage",
              fontSize: title.length > 60 ? 50 : title.length > 34 ? 58 : 72,
              lineHeight: 1,
              letterSpacing: -2.5,
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 26, lineHeight: 1.35, color: "#b9bcc4" }}>
            {sub.length > 120 ? `${sub.slice(0, 117).replace(/\s+\S*$/, "")}…` : sub}
          </div>
          {tag && (
            <div style={{ display: "flex", marginTop: 32 }}>
              <div
                style={{
                  display: "flex",
                  background: "#f5c400",
                  color: "#141414",
                  fontSize: 26,
                  padding: "10px 24px",
                  borderRadius: 999,
                }}
              >
                {tag}
              </div>
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          {rows.map((row, y) => (
            <div key={y} style={{ display: "flex" }}>
              {row.split("").map((cell, x) => {
                const d = cell === "." ? 10 : 28;
                return (
                  <div key={x} style={{ display: "flex", width: bead, height: bead, alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: d, height: d, borderRadius: d, background: beadColors[cell] ?? beadColors["."] }} />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
