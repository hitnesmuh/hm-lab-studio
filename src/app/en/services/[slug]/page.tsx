import type { Metadata } from "next";
import { ServiceDetailView, serviceMetadata, serviceStaticParams } from "@/views/service-detail";

export const generateStaticParams = serviceStaticParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return serviceMetadata((await params).slug, "en");
}

export default async function ServiceDetailPageEn({ params }: { params: Promise<{ slug: string }> }) {
  return <ServiceDetailView slug={(await params).slug} locale="en" />;
}
