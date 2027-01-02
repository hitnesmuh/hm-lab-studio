import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ClickTracker } from "@/components/analytics/click-tracker";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer, type FooterLinks } from "@/components/layout/footer";
import { HtmlLang } from "@/components/layout/language-switch";
import { getIndustries } from "@/lib/content/industries";
import { TabBar } from "@/components/layout/tab-bar";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";
import { ogBase, organizationSchema, websiteSchema } from "@/lib/seo";
import { getServices } from "@/lib/content";
import { themeInitScript } from "@/components/theme-toggle";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Verifikasi kepemilikan Google Search Console (metode HTML tag).
  verification: { google: "ziJUA8iJJilX6kQa7abZZ1kw9-Zf79E2PUfhTpNxJCs" },
  title: {
    default: "HITS Digital Studio — Software House di Bandung",
    template: "%s — HITS Digital Studio",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  // Canonical & og:url diset per halaman lewat pageMetadata(), agar tidak terwariskan ke 404.
  openGraph: { ...ogBase },
  twitter: { card: "summary_large_image" },
  robots: site.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  // Konten boleh sampai tepi layar ber-notch; tab bar menambah padding safe-area sendiri.
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0e1a" },
  ],
};

// Data footer disiapkan di server: footer client tidak perlu memuat file konten.
const footerLinks: FooterLinks = {
  services: {
    id: getServices("id").map(({ slug, name }) => ({ slug, name })),
    en: getServices("en").map(({ slug, name }) => ({ slug, name })),
  },
  industries: {
    id: getIndustries("id").map(({ slug, name }) => ({ slug, name })),
    en: getIndustries("en").map(({ slug, name }) => ({ slug, name })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} ${montserrat.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
        <JsonLd data={organizationSchema(getServices())} />
        <JsonLd data={websiteSchema()} />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer links={footerLinks} />
        <HtmlLang />
        <WhatsAppFloat />
        <TabBar />
        <Analytics />
        <ClickTracker />
        <GoogleAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
