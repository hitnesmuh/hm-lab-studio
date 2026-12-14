import { ogSize, renderOg } from "@/lib/og";

export const alt = "HITS Digital Studio — Software House di Bandung";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "UI/UX · Website · Web App · Mobile", title: "Studio desain & teknologi" });
}
