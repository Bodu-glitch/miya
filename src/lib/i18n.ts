export type Locale = "vi" | "en" | "jp";

export type LocalizedText = {
  vi: string;
  en: string;
  jp: string;
};

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.vi;
}

export const SITE_COPY = {
  nav: {
    about: { vi: "GIỚI THIỆU", en: "ABOUT", jp: "私たちについて" },
    restaurants: { vi: "NHÀ HÀNG", en: "RESTAURANTS", jp: "店舗一覧" },
    menu: { vi: "THỰC ĐƠN", en: "MENU", jp: "お品書き" },
    locations: { vi: "VỊ TRÍ", en: "LOCATIONS", jp: "アクセス" },
    gallery: { vi: "KHÔNG GIAN", en: "SPACES", jp: "店舗空間" },
    membership: { vi: "THÀNH VIÊN", en: "MEMBERSHIP", jp: "会員・ポイント" },
  },
  hero: {
    viewMenu: { vi: "Xem thực đơn", en: "View Menu", jp: "メニューを見る" },
    viewLocation: { vi: "Xem vị trí", en: "View Location", jp: "アクセスを見る" },
  },
  aboutSection: {
    eyebrow: {
      vi: "HỆ THỐNG NHÀ HÀNG MIYA GROUP",
      en: "MIYA GROUP HOSPITALITY",
      jp: "MIYA GROUP ダイニングコレクション",
    },
    title: {
      vi: "TINH HOA ẨM THỰC NHẬT BẢN GIỮA LÒNG SÀI GÒN",
      en: "THE ART OF JAPANESE DINING IN THE HEART OF SAIGON",
      jp: "サイゴンの中心で味わう、本格和食の真髄",
    },
    p1: {
      vi: "Miya Group quy tụ 5 không gian ẩm thực mang 4 sắc thái riêng biệt tại Quận 1 và Bình Thạnh — từ nét tinh tế truyền thống của RIKYU & RIKYU Obanzai nơi phố Nhật Lê Thánh Tôn, phong vị Âu – Nhật lãng mạn của Barrio Wine & Dine, đến sự ấm cúng trọn vị tại Miya Nguyễn Trãi và Miya Huỳnh Mẫn Đạt.",
      en: "Miya Group brings together 5 dining destinations across 4 distinct concepts in District 1 and Binh Thanh — from the authentic Japanese elegance of RIKYU & RIKYU Obanzai in Little Tokyo Le Thanh Ton, to the intimate Yoshoku wine bistro Barrio Wine & Dine, and the welcoming craft of Miya Nguyễn Trãi & Miya Huỳnh Mẫn Đạt.",
      jp: "Miya Groupは、ホーチミン1区とビンタイン区に4つの個性・5つの店舗を展開。日本人街レタントン通りの本格和食『裏宮 RIKYU』と京都おばんざい『RIKYU Obanzai & OSAKE』、洋食ワインビストロ『Barrio』、そして『Miya Nguyễn Trãi』『Miya Huỳnh Mẫn Đạt』で至福のひとときをお届けします。",
    },
    p2: {
      vi: "Mỗi món ăn là sự giao hòa giữa nguồn nguyên liệu tươi tuyển chọn mỗi ngày, kỹ nghệ chế biến chuẩn Nhật và tinh thần hiếu khách Omotenashi tận tâm.",
      en: "Every dish celebrates daily-selected fresh ingredients, time-honored Japanese culinary craft, and the heartfelt spirit of Omotenashi hospitality.",
      jp: "毎日厳選される新鮮な食材、職人の繊細な技、そして心からのおもてなしが織りなす一皿をご堪能ください。",
    },
    cta: { vi: "Khám phá 5 nhà hàng", en: "Explore Our 5 Restaurants", jp: "5つの店舗を知る" },
    statBranches: { vi: "Cơ sở tại TP.HCM", en: "Locations in HCMC", jp: "ホーチミン市内の店舗" },
    statConcepts: { vi: "Phong cách ẩm thực", en: "Distinct Concepts", jp: "個性豊かなブランド" },
    statRating: { vi: "Thực khách hài lòng", en: "Guest Satisfaction", jp: "お客様満足度" },
  },
  restaurantsSection: {
    eyebrow: { vi: "HỆ THỐNG 5 NHÀ HÀNG", en: "OUR 5 RESTAURANTS", jp: "5つの店舗" },
    title: { vi: "5 KHÔNG GIAN ẨM THỰC", en: "FIVE DINING DESTINATIONS", jp: "5つのダイニング空間" },
    subtitle: {
      vi: "Mỗi chi nhánh là một trải nghiệm độc bản — chọn nhà hàng để xem thực đơn hoặc vị trí bản đồ chi tiết.",
      en: "Each venue offers its own signature atmosphere — select any restaurant to explore its menu or view its exact location.",
      jp: "寿司・刺身、京都おばんざいと日本酒、ワイン＆洋食、そして団らんの寿司＆BBQまで、シーンに合わせてお選びいただけます。",
    },
    viewLocation: { vi: "Xem vị trí", en: "Location & Map", jp: "アクセス" },
    viewMenu: { vi: "Xem thực đơn", en: "View Menu", jp: "メニュー" },
  },
  culinarySection: {
    eyebrow: { vi: "THỰC ĐƠN ĐẶC TRƯNG", en: "SIGNATURE MENUS", jp: "厳選メニュー" },
    title: { vi: "THỰC ĐƠN", en: "CULINARY HIGHLIGHTS", jp: "お品書き" },
    cta: { vi: "Chọn nhà hàng & Xem thực đơn", en: "Select Restaurant & View Menu", jp: "店舗を選んでメニューを見る" },
  },
  journalSection: {
    eyebrow: { vi: "CHUYỆN BẾP & VĂN HÓA NHẬT", en: "STORIES & CRAFT", jp: "食文化と物語" },
    title: { vi: "TẢN MẠN", en: "CULINARY JOURNAL", jp: "たしなみ・コラム" },
    viewAll: { vi: "Khám phá ngay", en: "Explore", jp: "詳しく見る" },
  },
  gallerySection: {
    eyebrow: { vi: "KHÔNG GIAN 5 NHÀ HÀNG", en: "FIVE DINING SANCTUARIES", jp: "5店舗の空間" },
    title: { vi: "KHÔNG GIAN QUÁN", en: "DINING SPACES", jp: "店舗空間" },
    viewGallery: { vi: "Xem không gian 5 quán", en: "Explore 5 Dining Spaces", jp: "5店舗の空間を見る" },
  },
  footer: {
    tagline: {
      vi: "Hệ thống 5 nhà hàng ẩm thực Nhật Bản & Âu – Nhật tinh tuyển tại TP. Hồ Chí Minh.",
      en: "A curated collection of 5 Japanese & Yoshoku dining destinations in Ho Chi Minh City.",
      jp: "ホーチミン市に展開する5つの本格和食＆洋食ダイニングコレクション。",
    },
    branchesTitle: { vi: "5 CƠ SỞ MIYA GROUP", en: "OUR 5 LOCATIONS", jp: "5つの店舗" },
    newsletterTitle: { vi: "ĐĂNG KÝ NHẬN ƯU ĐÃI", en: "EXCLUSIVE OFFERS", jp: "最新情報・特典" },
    newsletterDesc: {
      vi: "Nhận thông tin thực đơn theo mùa, đêm Sake và ưu đãi riêng từ Miya Group.",
      en: "Receive seasonal menu launches, Sake nights, and exclusive Miya Group invitations.",
      jp: "季節限定メニューや日本酒イベント、特別優待のご案内をお届けします。",
    },
    newsletterPlaceholder: { vi: "Nhập email của bạn...", en: "Enter your email...", jp: "メールアドレスを入力..." },
    newsletterBtn: { vi: "ĐĂNG KÝ", en: "SUBSCRIBE", jp: "登録する" },
    newsletterDone: { vi: "Cảm ơn bạn đã đăng ký!", en: "Thank you for subscribing!", jp: "ご登録ありがとうございます！" },
    rights: {
      vi: "© 2026 Miya Group. Bảo lưu mọi quyền.",
      en: "© 2026 Miya Group. All rights reserved.",
      jp: "© 2026 Miya Group. All rights reserved.",
    },
  },
} as const;
