import type { Metadata } from "next";
import { NotFoundBody } from "@/components/not-found-body";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan / Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundBody />;
}
