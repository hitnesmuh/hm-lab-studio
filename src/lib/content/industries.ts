import { industries } from "@/content/industries";

export const getIndustries = () => industries;
export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
