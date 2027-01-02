import type { Metadata } from "next";
import { CaseStudyView, caseStudyMetadata, caseStudyStaticParams } from "@/views/case-study";

export const generateStaticParams = caseStudyStaticParams;

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  return caseStudyMetadata((await params).slug, "id");
}

export default async function CaseStudyPage({ params }: PageProps<"/works/[slug]">) {
  return <CaseStudyView slug={(await params).slug} locale="id" />;
}
