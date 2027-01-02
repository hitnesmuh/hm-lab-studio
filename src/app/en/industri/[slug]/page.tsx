import type { Metadata } from "next";
import { IndustryView, industryMetadata, industryStaticParams } from "@/views/industry";

export const generateStaticParams = industryStaticParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return industryMetadata((await params).slug, "en");
}

export default async function IndustryPageEn({ params }: { params: Promise<{ slug: string }> }) {
  return <IndustryView slug={(await params).slug} locale="en" />;
}
