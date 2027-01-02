import { ServicesView, servicesMetadata } from "@/views/services";

export const metadata = servicesMetadata("id");

export default function ServicesPage() {
  return <ServicesView locale="id" />;
}
