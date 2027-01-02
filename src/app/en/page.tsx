import { HomeView, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("en");

export default function HomePageEn() {
  return <HomeView locale="en" />;
}
