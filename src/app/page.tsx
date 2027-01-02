import { HomeView, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("id");

export default function HomePage() {
  return <HomeView locale="id" />;
}
