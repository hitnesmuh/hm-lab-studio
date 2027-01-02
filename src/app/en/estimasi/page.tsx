import { EstimasiView, estimasiMetadata } from "@/views/estimasi";

export const metadata = estimasiMetadata("en");

export default function Page() {
  return <EstimasiView locale="en" />;
}
