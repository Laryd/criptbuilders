import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const colors = ["#d7262e", "#ffffff", "#f5c400", "#ffffff", "#f5c400", "#ffffff", "#f5c400", "#ffffff", "#d7262e"];

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#141414", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", flexWrap: "wrap", width: 126, gap: 9 }}>
          {colors.map((c, i) => (
            <div key={i} style={{ width: 36, height: 36, borderRadius: 36, background: c }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
