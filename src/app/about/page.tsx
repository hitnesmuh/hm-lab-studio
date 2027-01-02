import { AboutView, aboutMetadata } from "@/views/about";

export const metadata = aboutMetadata("id");

export default function AboutPage() {
  return <AboutView locale="id" />;
}
