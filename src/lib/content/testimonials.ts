import { testimonials, type Testimonial } from "@/content/testimonials";

export type PublishedTestimonial = Testimonial & { approved: string };

const isPublished = (t: Testimonial): t is PublishedTestimonial =>
  /^\d{4}-\d{2}-\d{2}$/.test(t.approved ?? "");

/** Hanya testimoni yang sudah disetujui klien (ada tanggal persetujuan YYYY-MM-DD). */
export const getApprovedTestimonials = (list: Testimonial[] = testimonials) => list.filter(isPublished);
