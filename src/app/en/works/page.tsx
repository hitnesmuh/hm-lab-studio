import { WorksView, worksMetadata } from "@/views/works";

export const metadata = worksMetadata("en");

export default function Page() {
  return <WorksView locale="en" />;
}
