import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#09090A", color: "#EDEDEA", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 70 }}>
        <div style={{ fontSize: 110, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>Abdelwaheb Ghoubali</div>
        <div style={{ fontSize: 40, color: "#4F8CFF", marginTop: 16 }}>Web developer and AI engineer · Algiers</div>
      </div>
    ),
    size
  );
}
