import { ContactView, contactMetadata } from "@/views/contact";

export const metadata = contactMetadata("id");

export default function Page() {
  return <ContactView locale="id" />;
}
