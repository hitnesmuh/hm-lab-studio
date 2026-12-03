import { CtaBanner } from "@/components/cta-banner";
import { HomeAbout, HomeHero, HomeProcess, HomeProjects, HomeProof, HomeServices } from "@/components/home/sections";
import { getCaseStudies, getServices } from "@/lib/content";

export default function HomePage() {
  const studies = getCaseStudies();
  return (
    <>
      <HomeHero />
      <HomeProof studies={studies} />
      <HomeAbout />
      <HomeProjects studies={studies.slice(0, 6)} />
      <HomeServices services={getServices()} />
      <HomeProcess />
      <div className="mt-24 md:mt-[120px]">
        <CtaBanner />
      </div>
    </>
  );
}
