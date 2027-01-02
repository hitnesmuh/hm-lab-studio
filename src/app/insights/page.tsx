import { InsightsView, insightsMetadata } from "@/views/insights";

export const metadata = insightsMetadata("id");

export default function InsightsPage() {
  return <InsightsView locale="id" />;
}
