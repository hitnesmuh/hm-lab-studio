import type { Metadata } from "next";
import { IndustryView, industryMetadata, industryStaticParams } from "@/views/industry";

export const generateStaticParams = industryStaticParams;

export async function generateMetadata({ params }: PageProps<"/industri/[slug]">): Promise<Metadata> {
  return industryMetadata((await params).slug, "id");
}

export default async function IndustryPage({ params }: PageProps<"/industri/[slug]">) {
  return <IndustryView slug={(await params).slug} locale="id" />;
}
