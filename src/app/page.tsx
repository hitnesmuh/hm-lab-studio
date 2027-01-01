import { CtaBanner } from "@/components/cta-banner";
import { HomeAbout, HomeHero, HomeProcess, HomeProjects, HomeProof, HomeServices, HomeShowcase, HomeTestimonials } from "@/components/home/sections";
import { getApprovedTestimonials } from "@/lib/content/testimonials";
import type { Metadata } from "next";
import { getCaseStudies, getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: { absolute: "HITS Digital Studio — Software House di Bandung" },
  description: site.description,
  path: "/",
});

export default function HomePage() {
  const studies = getCaseStudies();
  return (
    <>
      <HomeHero studies={studies} />
      <HomeShowcase studies={studies} />
      {/* Bagian di bawah layar pertama: layout & paint ditunda sampai mendekati viewport. */}
      <div className="cv-auto">
        <HomeProof studies={studies} />
        <HomeProjects studies={studies.slice(0, 6)} />
        <HomeAbout />
        <HomeServices services={getServices()} />
        <HomeProcess />
        <HomeTestimonials items={getApprovedTestimonials()} />
        <div className="mt-24 md:mt-[120px]">
          <CtaBanner />
        </div>
      </div>
    </>
  );
}
