import type { Metadata } from "next";
import { InsightView, insightMetadata, insightStaticParams } from "@/views/insight";

export const generateStaticParams = insightStaticParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return insightMetadata((await params).slug, "en");
}

export default async function InsightPageEn({ params }: { params: Promise<{ slug: string }> }) {
  return <InsightView slug={(await params).slug} locale="en" />;
}
