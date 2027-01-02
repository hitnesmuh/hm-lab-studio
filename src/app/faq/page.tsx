import { FaqView, faqMetadata } from "@/views/faq";

export const metadata = faqMetadata("id");

export default function Page() {
  return <FaqView locale="id" />;
}
