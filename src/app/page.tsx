import { CtaBanner } from "@/components/cta-banner";
import { HomeAbout, HomeHero, HomeProjects, HomeServices } from "@/components/home/sections";
import { getCaseStudies, getServices } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeAbout />
      <HomeProjects studies={getCaseStudies().slice(0, 6)} />
      <HomeServices services={getServices()} />
      <div className="mt-24 md:mt-[120px]">
        <CtaBanner />
      </div>
    </>
  );
}
