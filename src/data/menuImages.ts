export interface MenuImageBookConfig {
  slug: string;
  folder: string;
  pageCount: number;
  orientation: "portrait" | "landscape";
  /** Natural width / height ratio of a single page (strictly preserved, zero distortion) */
  aspectRatio: string;
  /** Matching stage background & UI tokens tailored to each menu's real artwork */
  stageBgClass: string;
  isLightStage: boolean;
  accentColor: string;
  subtitleVi: string;
  subtitleEn: string;
  subtitleJp: string;
}

export const MENU_IMAGE_BOOKS: Record<string, MenuImageBookConfig> = {
  "rikyu-hcm": {
    slug: "rikyu-hcm",
    folder: "rikyu-15a",
    pageCount: 35,
    orientation: "portrait",
    aspectRatio: "1600 / 2473",
    stageBgClass:
      "bg-[#21231F] bg-[radial-gradient(ellipse_at_top,rgba(140,148,118,0.18),transparent_65%)]",
    isLightStage: false,
    accentColor: "#c41e2a",
    subtitleVi: "35 trang thực đơn gốc • Lật trang giữ nguyên tỷ lệ",
    subtitleEn: "35 original menu pages • Exact aspect ratio",
    subtitleJp: "全35ページ・オリジナルお品書き",
  },
  "rikyu-obanzai": {
    slug: "rikyu-obanzai",
    folder: "rikyu-obanzai",
    pageCount: 14,
    orientation: "landscape",
    aspectRatio: "2400 / 1697",
    stageBgClass:
      "bg-[#EDE6D8] bg-[radial-gradient(ellipse_at_top,rgba(196,30,42,0.06),transparent_65%)]",
    isLightStage: true,
    accentColor: "#b91c1c",
    subtitleVi: "14 trang thực đơn ngang Kyoto • Lật trang giữ nguyên tỷ lệ",
    subtitleEn: "14 horizontal Kyoto menu spreads • Exact aspect ratio",
    subtitleJp: "全14ページ・京都おばんざいお品書き",
  },
  "barrio-wine-dine": {
    slug: "barrio-wine-dine",
    folder: "barrio",
    pageCount: 22,
    orientation: "portrait",
    aspectRatio: "1400 / 1980",
    stageBgClass:
      "bg-[#1B1511] bg-[radial-gradient(ellipse_at_top,rgba(184,149,102,0.18),transparent_65%)]",
    isLightStage: false,
    accentColor: "#C49A6C",
    subtitleVi: "22 trang thực đơn Barrio • Phong cách sách lật trang",
    subtitleEn: "22 original Barrio menu pages • Book-flip edition",
    subtitleJp: "全22ページ・Barrioフードメニュー",
  },
  "miya-1-nguyen-trai": {
    slug: "miya-1-nguyen-trai",
    folder: "miya-1",
    pageCount: 32,
    orientation: "portrait",
    aspectRatio: "1697 / 2400",
    stageBgClass:
      "bg-[#0B0B0D] bg-[radial-gradient(ellipse_at_top,rgba(196,30,42,0.12),transparent_60%)]",
    isLightStage: false,
    accentColor: "#e12635",
    subtitleVi: "32 trang thực đơn đen Miya • Lật trang giữ nguyên tỷ lệ",
    subtitleEn: "32 Miya black-edition menu pages • Exact aspect ratio",
    subtitleJp: "全32ページ・宮寿司グランドメニュー",
  },
  "miya-2-huynh-man-dat": {
    slug: "miya-2-huynh-man-dat",
    folder: "miya-2",
    pageCount: 32,
    orientation: "portrait",
    aspectRatio: "1697 / 2400",
    stageBgClass:
      "bg-[#0B0B0D] bg-[radial-gradient(ellipse_at_top,rgba(196,30,42,0.12),transparent_60%)]",
    isLightStage: false,
    accentColor: "#e12635",
    subtitleVi: "32 trang thực đơn đen Miya • Lật trang giữ nguyên tỷ lệ",
    subtitleEn: "32 Miya black-edition menu pages • Exact aspect ratio",
    subtitleJp: "全32ページ・宮寿司グランドメニュー",
  },
};

export function getMenuImageBook(slug: string): MenuImageBookConfig {
  return MENU_IMAGE_BOOKS[slug] || MENU_IMAGE_BOOKS["rikyu-hcm"];
}

export function getMenuPageUrl(folder: string, pageNumber: number): string {
  return `/images/menus/${folder}/page-${String(pageNumber).padStart(2, "0")}.jpg`;
}
