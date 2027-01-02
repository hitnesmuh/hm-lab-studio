import { EstimasiView, estimasiMetadata } from "@/views/estimasi";

export const metadata = estimasiMetadata("id");

export default function Page() {
  return <EstimasiView locale="id" />;
}
