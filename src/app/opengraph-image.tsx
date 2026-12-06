import { ogSize, renderOg } from "@/lib/og";

export const alt = "HITS Digital Studio — Studio UI/UX, Web & Mobile App";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "UI/UX · Website · Web App · Mobile", title: "Studio desain & teknologi" });
}
