import type { Metadata } from "next";
import { CaseStudyView, caseStudyMetadata, caseStudyStaticParams } from "@/views/case-study";

export const generateStaticParams = caseStudyStaticParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return caseStudyMetadata((await params).slug, "en");
}

export default async function CaseStudyPageEn({ params }: { params: Promise<{ slug: string }> }) {
  return <CaseStudyView slug={(await params).slug} locale="en" />;
}
