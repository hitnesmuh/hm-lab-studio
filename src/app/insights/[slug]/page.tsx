import type { Metadata } from "next";
import { InsightView, insightMetadata, insightStaticParams } from "@/views/insight";

export const generateStaticParams = insightStaticParams;

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  return insightMetadata((await params).slug, "id");
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  return <InsightView slug={(await params).slug} locale="id" />;
}
