import type { StaticImageData } from "next/image";
import uiuxImage from "../../public/images/home/services.jpg";
import websiteLight from "../../public/images/services/services-website-illustration-light-1042x800.svg";
import websiteDark from "../../public/images/services/services-website-illustration-dark-1042x800.svg";
import webappLight from "../../public/images/services/services-webapp-illustration-light-1042x800.svg";
import webappDark from "../../public/images/services/services-webapp-illustration-dark-1042x800.svg";
import mobileLight from "../../public/images/services/services-mobile-illustration-light-1042x800.svg";
import mobileDark from "../../public/images/services/services-mobile-illustration-dark-1042x800.svg";

export type ServiceVisual = { image: StaticImageData; imageDark?: StaticImageData; alt: string };

/** Visual per layanan (kunci = slug), dipakai di halaman Services dan detail layanan. */
export const serviceVisuals: Record<string, ServiceVisual> = {
  "ui-ux-design": { image: uiuxImage, alt: "Tim merancang wireframe di atas kertas" },
  "website-development": {
    image: websiteLight,
    imageDark: websiteDark,
    alt: "Ilustrasi jendela browser berisi tata letak halaman website: navigasi, hero, dan kartu fitur",
  },
  "web-app-development": {
    image: webappLight,
    imageDark: webappDark,
    alt: "Ilustrasi dashboard web app dengan kartu ringkasan, grafik garis, grafik batang, dan tabel data",
  },
  "mobile-development": {
    image: mobileLight,
    imageDark: mobileDark,
    alt: "Ilustrasi tiga layar aplikasi mobile: beranda, detail, dan statistik",
  },
};
