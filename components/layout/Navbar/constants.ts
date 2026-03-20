export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  subItems?: NavSubItem[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Beranda",
    href: "/",
  },
  {
    label: "Layanan",
    href: "/layanan",
    subItems: [
      { label: "Web Development", href: "/layanan/web" },
      { label: "Bot WhatsApp", href: "/layanan/bot-wa" },
      { label: "Jasa Tugas", href: "/layanan/tugas" },
      { label: "PPOB", href: "/layanan/ppob" },
      { label: "Social Media Marketing", href: "/layanan/smm" },
      { label: "Aplikasi Premium", href: "/layanan/aplikasi-premium" },
    ],
  },
  {
    label: "Tentang Kami",
    href: "/tentang-kami",
  },
  {
    label: "Portofolio",
    href: "/portofolio",
  },
  {
    label: "Kontak",
    href: "/kontak",
  },
];

export const BRAND_NAME = "GRA TECH SOLUTION";
export const LOGO_PATH = "/logo.png";