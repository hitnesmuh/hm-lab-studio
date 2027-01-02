import { InsightsView, insightsMetadata } from "@/views/insights";

export const metadata = insightsMetadata("en");

export default function InsightsPageEn() {
  return <InsightsView locale="en" />;
}
