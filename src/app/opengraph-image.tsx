import { renderOg, ogSize } from "@/lib/og";

export const alt = "CriptBuilders: websites, systems and apps for Kenyan businesses";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({
    title: "Websites, systems and apps for Kenyan businesses",
    sub: "School, POS and SACCO systems, online shops and apps, with M-Pesa built in.",
    mosaicId: "business-website",
    tag: "Websites from KES 35,000",
  });
}
