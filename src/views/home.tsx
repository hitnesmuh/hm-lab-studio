import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { HomeAbout, HomeHero, HomeProcess, HomeProjects, HomeProof, HomeServices, HomeShowcase, HomeTestimonials } from "@/components/home/sections";
import { getApprovedTestimonials } from "@/lib/content/testimonials";
import { getCaseStudies, getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Locale } from "@/i18n/config";

const meta = {
  id: { title: "HITS Digital Studio — Software House di Bandung", description: site.description },
  en: {
    title: "HITS Digital Studio — Software House in Bandung, Indonesia",
    description:
      "UI/UX studio and software house in Bandung, Indonesia. We build websites, web apps, and mobile apps for businesses and government, from research to launch.",
  },
} satisfies Record<Locale, { title: string; description: string }>;

export const homeMetadata = (locale: Locale): Metadata =>
  pageMetadata({ title: { absolute: meta[locale].title }, description: meta[locale].description, path: "/", locale });

export function HomeView({ locale }: { locale: Locale }) {
  const studies = getCaseStudies(locale);
  return (
    <>
      <HomeHero studies={studies} locale={locale} />
      <HomeShowcase studies={studies} locale={locale} />
      {/* Bagian di bawah layar pertama: layout & paint ditunda sampai mendekati viewport. */}
      <div className="cv-auto">
        <HomeProof studies={studies} locale={locale} />
        <HomeProjects studies={studies.slice(0, 6)} locale={locale} />
        <HomeAbout locale={locale} />
        <HomeServices services={getServices(locale)} locale={locale} />
        <HomeProcess locale={locale} />
        <HomeTestimonials items={getApprovedTestimonials()} locale={locale} />
        <div className="mt-24 md:mt-[120px]">
          <CtaBanner locale={locale} />
        </div>
      </div>
    </>
  );
}
