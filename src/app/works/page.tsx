import { WorksView, worksMetadata } from "@/views/works";

export const metadata = worksMetadata("id");

export default function Page() {
  return <WorksView locale="id" />;
}
