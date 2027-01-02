import { AboutView, aboutMetadata } from "@/views/about";

export const metadata = aboutMetadata("en");

export default function AboutPageEn() {
  return <AboutView locale="en" />;
}
