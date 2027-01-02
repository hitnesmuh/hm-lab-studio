/**
 * Testimoni klien.
 *
 * ATURAN: kutipan di sini adalah NASKAH USULAN yang dikirim ke klien untuk disetujui atau diubah.
 * Testimoni ditampilkan atas nama perusahaan/instansi saja, tanpa nama orang.
 * Sebuah testimoni hanya tampil di situs bila `approved` berisi tanggal persetujuan (YYYY-MM-DD).
 * Jangan set `approved` tanpa persetujuan tertulis (WhatsApp/email) dari klien; simpan buktinya.
 * Saat klien mengubah kalimat, ganti `quote` dengan versi mereka persis.
 */
export interface Testimonial {
  /** Nama perusahaan/instansi, sama dengan `client` di case-studies.ts. */
  client: string;
  /** Studi kasus yang dirujuk (slug di case-studies.ts). */
  caseStudy: string;
  quote: string;
  /** Terjemahan English untuk /en. Kutipan yang disetujui klien tetap `quote`. */
  quoteEn?: string;
  /** Tanggal persetujuan klien (YYYY-MM-DD). Kosong = draf, tidak tampil. */
  approved?: string;
}

export const testimonials: Testimonial[] = [
  {
    client: "PT Sectoor Indonesia",
    caseStudy: "sistem-penggantian-biaya-sectoor",
    quoteEn:
      "We used to record courier expense claims by hand, and they often got stuck halfway. Now submissions, receipts, and approvals are all in one place. The HITS team patiently followed our fairly complicated workflow.",
    approved: "2027-01-01",
    quote:
      "Dulu klaim biaya kurir kami dicatat manual dan sering tertahan di tengah jalan. Sekarang pengajuan, bukti, dan persetujuannya ada di satu tempat. Tim HITS sabar mengikuti alur kerja kami yang cukup rumit.",
  },
  {
    client: "Neo Group",
    caseStudy: "e-commerce-neo-group",
    quoteEn:
      "We have many product lines and a membership program, and HITS helped organize them into a shopping experience that is easy to follow. Communication was clear and our feedback was always heard.",
    approved: "2027-01-01",
    quote:
      "Kami punya banyak lini produk dan program membership, dan HITS membantu merapikannya menjadi pengalaman belanja yang mudah diikuti. Komunikasinya jelas dan masukan kami selalu didengar.",
  },
  {
    client: "Diagnos",
    caseStudy: "laboratorium-klinis-diagnos",
    quoteEn:
      "Our website has to serve patients, prospective patients, and investors at the same time. HITS structured it neatly without confusing visitors, and we are glad to keep working together on several more projects.",
    approved: "2027-01-01",
    quote:
      "Website kami harus melayani pasien, calon pasien, dan investor sekaligus. HITS menyusunnya dengan rapi tanpa membuat pengunjung bingung, dan kami senang bisa lanjut bekerja sama di beberapa proyek berikutnya.",
  },
  {
    client: "Tantri",
    caseStudy: "kasir-tantri",
    quoteEn:
      "Our cashiers work in busy outlets, so the interface has to be simple. HITS's design makes the flow from ordering to split bills feel quick, and they were open to revisions.",
    approved: "2027-01-01",
    quote:
      "Kasir kami bekerja di tengah outlet yang sibuk, jadi tampilannya harus sederhana. Desain dari HITS membuat alur pesanan sampai split bill terasa ringkas, dan mereka terbuka pada revisi.",
  },
  {
    client: "Yayasan CBI Sport",
    caseStudy: "sistem-event-olahraga-cbi",
    quoteEn:
      "Registration for our events involves teams, officials, and many participants. HITS broke it down into steps that are easy to fill in. Working with them was comfortable and responsive.",
    approved: "2027-01-01",
    quote:
      "Pendaftaran event kami melibatkan kontingen, official, dan banyak peserta. HITS memecahnya menjadi langkah-langkah yang mudah diisi. Kerja samanya nyaman dan responsif.",
  },
];
