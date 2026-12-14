import { ImageResponse } from "next/og";
import { HITS_MARK_BODY_PATH, HITS_MARK_DOT_PATH } from "@/components/logo";

// Logo raster 512×512 untuk JSON-LD Organization.logo (Google menyarankan bitmap ≥ 112px).

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFFFFF" }}>
        <svg width={330} height={370} viewBox="0 0 660 740">
          <path d={HITS_MARK_BODY_PATH} fill="#0A0E1A" />
          <path d={HITS_MARK_DOT_PATH} fill="#0A0E1A" />
        </svg>
      </div>
    ),
    { width: 512, height: 512 },
  );
}
