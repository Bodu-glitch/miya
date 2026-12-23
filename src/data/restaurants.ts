import type { LocalizedText } from "@/lib/i18n";

export interface MenuItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: string;
  category: "sashimi" | "obanzai" | "bbq" | "yoshoku" | "noodles" | "drinks";
  tag?: LocalizedText;
}

export interface Restaurant {
  slug: string;
  id: string;
  name: string;
  kanji: string;
  shortName: string;
  brandGroup: "rikyu" | "obanzai" | "barrio" | "miya";
  district: "district-1" | "binh-thanh";
  districtLabel: LocalizedText;
  tagline: LocalizedText;
  cuisineLabel: LocalizedText;
  summary: LocalizedText;
  story: LocalizedText;
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  hours: LocalizedText;
  priceRange: string;
  seatingCapacity: LocalizedText;
  vibe: LocalizedText;
  signatureExperience: LocalizedText;
  specialOffers: LocalizedText[];
  mapEmbedQuery: string;
  facebookUrl: string;
  mapsUrl: string;
  tiktokUrl?: string;
  logo: string;
  banner: string;
  cover: string;
  gallery: string[];
  highlights: LocalizedText[];
  signatureMenu: MenuItem[];
  accentBadge: LocalizedText;
}

export const RESTAURANTS: Restaurant[] = [
  {
    slug: "miya-1-nguyen-trai",
    id: "miya-1-nguyen-trai",
    name: "Miya Nguyễn Trãi",
    kanji: "宮寿司 グエンチャイ",
    shortName: "MIYA NGUYỄN TRÃI",
    brandGroup: "miya",
    district: "district-1",
    districtLabel: { vi: "Quận 1", en: "District 1", jp: "ホーチミン1区" },
    tagline: {
      vi: "Sushi, Sashimi & BBQ Nhật Bản trứ danh tại trung tâm Bến Thành",
      en: "Beloved Sushi, Sashimi & Japanese BBQ in Central District 1",
      jp: "ベンタイン中心部で愛される本格寿司・刺身＆BBQ",
    },
    cuisineLabel: {
      vi: "Sushi • Sashimi • Ramen & BBQ Nhật",
      en: "Sushi • Sashimi • Ramen & Japanese BBQ",
      jp: "寿司・刺身・ラーメン・焼肉BBQ",
    },
    summary: {
      vi: "Cơ sở đầu tiên của Miya Sushi & BBQ tại 150/43A Nguyễn Trãi, Quận 1 — điểm hẹn quen thuộc suốt nhiều năm với thực đơn phong phú từ Sashimi tươi, Maki cuốn giòn, Ramen đến BBQ nướng xèo xèo.",
      en: "The flagship Miya Sushi & BBQ branch at 150/43A Nguyen Trai, District 1 — loved by locals and expats alike for fresh sashimi platters, signature rolls, ramen, and sizzling Japanese BBQ.",
      jp: "グエンチャイ通りに構える『Miya Nguyễn Trãi』。新鮮な刺身盛り、創作ロール、ラーメン、本格BBQまで幅広いメニューを温かな空間でお楽しみいただけます。",
    },
    story: {
      vi: "Miya Nguyễn Trãi là nơi khởi nguồn tình yêu của hàng ngàn thực khách Sài Gòn dành cho thương hiệu Miya Sushi & BBQ. Giữa nhịp sống sôi động của Quận 1, Miya Nguyễn Trãi mang lại cảm giác gần gũi với cửa gỗ trượt kiểu Nhật, quầy sushi rực rỡ sắc màu và mức giá hợp lý cho mọi buổi tụ họp bạn bè, gia đình.",
      en: "Miya Nguyễn Trãi is where thousands of Saigon diners first fell in love with Miya Sushi & BBQ. Tucked just off the vibrant heart of District 1, it welcomes friends, families, and office teams with sliding Japanese wooden doors, generous sashimi bowls, and approachable luxury.",
      jp: "長年サイゴンのお客様に愛され続けてきたMiyaの原点『Miya Nguyễn Trãi』。1区の賑わいから一歩入ると、和の引き戸と温かな照明が迎える居心地の良い空間が広がります。ご家族やご友人との団らんに最適です。",
    },
    address: "150/43A Nguyễn Trãi, Phường Bến Thành, Quận 1, TP.HCM",
    phone: "(028) 3925 9908",
    phoneHref: "tel:+842839259908",
    email: "dongtrang209@gmail.com",
    hours: {
      vi: "10:00 – 14:00 | 17:00 – 22:00",
      en: "10:00 – 14:00 | 17:00 – 22:00",
      jp: "10:00 – 14:00 | 17:00 – 22:00",
    },
    priceRange: "$$",
    seatingCapacity: {
      vi: "Bàn gia đình, Quầy Sushi & Khu vực nhóm (60 khách)",
      en: "Family Booths, Sushi Counter & Group Tables (60 seats)",
      jp: "ファミリー席・寿司カウンター・グループ席（約60席）",
    },
    vibe: {
      vi: "Ấm cúng • Gần gũi • Quây quần gia đình",
      en: "Warm • Welcoming • Friends & Family",
      jp: "アットホーム・団らん・普段使いにも最適",
    },
    signatureExperience: {
      vi: "Thuyền Sashimi tươi mọng cùng Giờ Vàng Thứ 4 ưu đãi 25% sau 20:00 ngay trung tâm Quận 1.",
      en: "Generous fresh Sashimi boats paired with our beloved Wednesday Golden Hour 25% off after 20:00.",
      jp: "新鮮な刺身盛り合わせと、毎週水曜20時以降のゴールデンアワー25%OFF。",
    },
    specialOffers: [
      {
        vi: "Giờ Vàng Thứ 4 (Wednesday Golden Hour): Giảm 25% sau 20:00",
        en: "Wednesday Golden Hour: Enjoy 25% off after 20:00",
        jp: "毎週水曜ゴールデンアワー：20時以降 25%OFF",
      },
      {
        vi: "Hơn 120 món Sushi, Sashimi, Ramen & BBQ với 98% đánh giá hài lòng",
        en: "Over 120 Sushi, Sashimi, Ramen & BBQ dishes with 98% guest satisfaction",
        jp: "寿司・刺身・ラーメン・BBQなど120品以上（満足度98%）",
      },
    ],
    mapEmbedQuery: "150/43A Nguyen Trai, Ben Thanh, District 1, Ho Chi Minh City",
    facebookUrl: "https://www.facebook.com/MIYASUSHIBBQ",
    mapsUrl: "https://maps.app.goo.gl/TphJ5s4uvYqTJhRn6",
    logo: "/images/restaurants/miya/logo.jpg",
    banner: "/images/banners/banner-5.png",
    cover: "/images/restaurants/miya/cover.jpg",
    gallery: [
      "/images/banners/banner-5.png",
      "/images/restaurants/miya/cover.jpg",
      "/images/gallery/food-sushi-1.jpg",
      "/images/gallery/food-ramen-1.jpg",
    ],
    highlights: [
      { vi: "98% đánh giá hài lòng từ gần 600 thực khách", en: "98% recommended across nearly 600 reviews", jp: "約600件のレビューで98%の高評価" },
      { vi: "Giờ Vàng Thứ 4: Ưu đãi 25% sau 20:00", en: "Wednesday Golden Hour: 25% off after 20:00", jp: "毎週水曜20時以降 ゴールデンアワー25%OFF" },
      { vi: "Thực đơn hơn 120 món Sushi, Sashimi, Ramen & BBQ", en: "Over 120 dishes of Sushi, Sashimi, Ramen & BBQ", jp: "寿司・刺身・ラーメン・BBQなど120品以上" },
    ],
    accentBadge: { vi: "MIYA NGUYỄN TRÃI • QUẬN 1", en: "MIYA NGUYỄN TRÃI • DISTRICT 1", jp: "MIYA NGUYỄN TRÃI・1区" },
    signatureMenu: [
      {
        id: "m1-1",
        name: { vi: "Sashimi Tổng Hợp A (7 Loại)", en: "Assorted Sashimi Set A (7 Kinds)", jp: "刺身盛り合わせ A（7種）" },
        description: { vi: "Cá hồi, cá ngừ, sò điệp, bạch tuộc, cá trích ép trứng tươi rói bày trí trên đá bào.", en: "Fresh salmon, tuna, scallop, octopus & kazunoko herring served over crushed ice.", jp: "サーモン、マグロ、帆立、タコ、子持ち昆布の豪華盛り。" },
        price: "495K",
        category: "sashimi",
        tag: { vi: "Best Seller", en: "Best Seller", jp: "一番人気" },
      },
      {
        id: "m1-2",
        name: { vi: "Cơm Cuộn Cá Hồi & Bơ Phủ Trứng Tôm", en: "Salmon Avocado Crunchy Maki Roll", jp: "サーモンアボカド特製ロール" },
        description: { vi: "Cuốn sushi béo ngậy với cá hồi tươi, bơ chín, lớp tempura giòn và sốt đặc chế Miya.", en: "Creamy avocado and fresh salmon rolled with crispy tempura flakes and Miya signature sauce.", jp: "新鮮なサーモンとアボカドに特製ソースが絶妙にマッチ。" },
        price: "165K",
        category: "sashimi",
      },
      {
        id: "m1-3",
        name: { vi: "Set Nướng BBQ Bò Mỹ & Ba Chỉ Nhật", en: "Japanese Tabletop BBQ Platter", jp: "特製焼肉BBQ盛り合わせ" },
        description: { vi: "Thăn bò, ba chỉ bò Mỹ ướp sốt Yakiniku truyền thống nướng thơm lừng tại bàn.", en: "Prime beef cuts marinated in house Yakiniku tare, grilled sizzling right at your table.", jp: "自家製焼肉ダレに漬け込んだ厳選牛肉をテーブルで香ばしく。" },
        price: "340K",
        category: "bbq",
      },
      {
        id: "m1-4",
        name: { vi: "Ramen Tonkotsu Xá Xíu Trứng Lòng Đào", en: "Rich Tonkotsu Chashu Ramen", jp: "濃厚豚骨チャーシューラーメン" },
        description: { vi: "Nước dùng xương heo hầm 12 giờ béo thanh, thịt xá xíu mềm tan và trứng ngâm tương.", en: "12-hour simmered pork bone broth with melt-in-your-mouth chashu and ajitsuke egg.", jp: "12時間炊き上げた濃厚豚骨スープと自家製チャーシュー。" },
        price: "155K",
        category: "noodles",
      },
    ],
  },
  {
    slug: "miya-2-huynh-man-dat",
    id: "miya-2-huynh-man-dat",
    name: "Miya Huỳnh Mẫn Đạt",
    kanji: "宮寿司 フインマンダット",
    shortName: "MIYA HUỲNH MẪN ĐẠT",
    brandGroup: "miya",
    district: "binh-thanh",
    districtLabel: { vi: "Bình Thạnh", en: "Binh Thanh", jp: "ビンタイン区" },
    tagline: {
      vi: "Không gian Sushi & BBQ hiện đại, ấm cúng tại khu phố Nhật Bình Thạnh",
      en: "Modern Sushi, Soba & Japanese BBQ in Binh Thanh's Dining Quarter",
      jp: "ビンタイン区のモダンで温かな寿司＆BBQダイニング",
    },
    cuisineLabel: {
      vi: "Sushi • Sashimi • Soba & BBQ Nhật",
      en: "Sushi • Sashimi • Soba & Japanese BBQ",
      jp: "寿司・刺身・蕎麦・焼肉BBQ",
    },
    summary: {
      vi: "Tọa lạc tại 48A Huỳnh Mẫn Đạt (gần khu Phạm Viết Chánh), Miya Huỳnh Mẫn Đạt sở hữu không gian rộng thoáng, tinh tế — lý tưởng cho tiệc gia đình, gặp gỡ đồng nghiệp và những buổi tối thư thả.",
      en: "Situated at 48A Huynh Man Dat near Pham Viet Chanh, Miya Huỳnh Mẫn Đạt offers a spacious, contemporary Japanese dining room ideal for family feasts, group gatherings, and relaxed dinners.",
      jp: "ファンヴィエットチャン至近の48Aフインマンダット通りに位置する『Miya Huỳnh Mẫn Đạt』。広々としたモダンな和空間で、ご家族連れからグループ宴会までゆったりとお過ごしいただけます。",
    },
    story: {
      vi: "Kế thừa toàn bộ tinh hoa thực đơn từ Miya Nguyễn Trãi cùng diện mạo hiện đại, sang trọng hơn với tông đen – vàng ấm áp, Miya Huỳnh Mẫn Đạt là điểm đến hàng đầu cho thực khách khu vực Bình Thạnh và Thảo Điền. Từ mâm sushi gỗ truyền thống, mì trà xanh Cha-Soba thanh mát đến các set lẩu – nướng thịnh soạn, mọi chi tiết đều được chăm chút trọn vẹn.",
      en: "Carrying forward the beloved flavors of Miya Nguyễn Trãi in a sleeker contemporary setting, Miya Huỳnh Mẫn Đạt is the go-to Japanese destination for Binh Thanh and Thao Dien diners. From wooden sushi tubs and chilled green-tea Cha-Soba to sizzling BBQ sets, every meal feels celebratory.",
      jp: "Miya Nguyễn Trãiの味を受け継ぎつつ、洗練された空間へ進化した『Miya Huỳnh Mẫn Đạt』。桶盛り寿司や爽やかな茶そば、豪華BBQセットまで、ビンタイン区・タオディエンエリアの皆様に愛される一軒です。",
    },
    address: "48A Huỳnh Mẫn Đạt, P. 19 (P. Thạnh Mỹ Tây), Q. Bình Thạnh, TP.HCM",
    phone: "0777 200 985",
    phoneHref: "tel:+84777200985",
    email: "dongtrang209@gmail.com",
    hours: {
      vi: "10:00 – 14:00 | 17:00 – 22:00",
      en: "10:00 – 14:00 | 17:00 – 22:00",
      jp: "10:00 – 14:00 | 17:00 – 22:00",
    },
    priceRange: "$$",
    seatingCapacity: {
      vi: "Không gian 2 tầng rộng thoáng (80 khách)",
      en: "Spacious Two-Floor Dining Room (80 seats)",
      jp: "広々とした2フロア空間（約80席）",
    },
    vibe: {
      vi: "Hiện đại • Rộng rãi • Tiệc nhóm & gia đình",
      en: "Contemporary • Spacious • Group Dining",
      jp: "モダン・広々・ご家族や大人数宴会に最適",
    },
    signatureExperience: {
      vi: "Mâm Sushi gỗ truyền thống, mì lạnh Cha-Soba & lẩu giấy Sukiyaki trong không gian hiện đại gần Phạm Viết Chánh.",
      en: "Traditional cedar-tub sushi, chilled Cha-Soba & Sukiyaki hot pot steps from Pham Viet Chanh.",
      jp: "桶盛り寿司と冷やし茶そば、本格すき焼きをモダンな空間で。",
    },
    specialOffers: [
      {
        vi: "Giờ Vàng Thứ 4 (Wednesday Golden Hour): Giảm 25% sau 20:00",
        en: "Wednesday Golden Hour: Enjoy 25% off after 20:00",
        jp: "毎週水曜ゴールデンアワー：20時以降 25%OFF",
      },
      {
        vi: "Nhận đặt tiệc nhóm, sinh nhật & liên hoan công ty đến 30 khách",
        en: "Group dining, birthdays & corporate gatherings up to 30 guests",
        jp: "最大30名様までのグループ宴会・お誕生日会に対応",
      },
    ],
    mapEmbedQuery: "48A Huynh Man Dat, Ward 19, Binh Thanh, Ho Chi Minh City",
    facebookUrl: "https://www.facebook.com/MIYASUSHIBBQ",
    mapsUrl: "https://maps.app.goo.gl/o9aG3q9kfgreBtK6A",
    logo: "/images/restaurants/miya/logo.jpg",
    banner: "/images/banners/banner-1.png",
    cover: "/images/banners/banner-1.png",
    gallery: [
      "/images/banners/banner-1.png",
      "/images/restaurants/miya/cover.jpg",
      "/images/gallery/food-sushi-1.jpg",
      "/images/gallery/food-wagyu-1.jpg",
    ],
    highlights: [
      { vi: "Không gian rộng rãi phù hợp tiệc nhóm & gia đình", en: "Spacious seating ideal for groups & families", jp: "グループ宴会・ご家族連れに最適な広々空間" },
      { vi: "Vị trí thuận tiện gần khu Phạm Viết Chánh & Quận 1", en: "Steps from Pham Viet Chanh & District 1 bridge", jp: "ファンヴィエットチャン・1区からの好アクセス" },
      { vi: "Đầy đủ Sushi, Sashimi, Mì Cha-Soba, Lẩu & BBQ", en: "Complete Sushi, Sashimi, Cha-Soba, Hot Pot & BBQ", jp: "寿司・刺身・茶そば・鍋・BBQまで充実" },
    ],
    accentBadge: { vi: "MIYA HUỲNH MẪN ĐẠT • BÌNH THẠNH", en: "MIYA HUỲNH MẪN ĐẠT • BINH THANH", jp: "MIYA HUỲNH MẪN ĐẠT・ビンタイン" },
    signatureMenu: [
      {
        id: "m2-1",
        name: { vi: "Mâm Sushi Gỗ Truyền Thống 20 Miếng", en: "Traditional Wooden Tub Sushi (20 pcs)", jp: "特選桶盛り寿司（20貫）" },
        description: { vi: "Tuyển tập Nigiri cá hồi, cá ngừ, tôm, bạch tuộc, trứng cuộn & trứng cá hồi Ikura.", en: "Generous cedar tub assortment of salmon, tuna, ebi, tamago, and ikura nigiri.", jp: "マグロ、サーモン、海老、玉子、いくらを彩り豊かに盛り込んだ桶寿司。" },
        price: "520K",
        category: "sashimi",
        tag: { vi: "Tiệc Nhóm", en: "For Sharing", jp: "シェアにおすすめ" },
      },
      {
        id: "m2-2",
        name: { vi: "Mì Lạnh Trà Xanh Cha-Soba", en: "Chilled Matcha Cha-Soba Noodles", jp: "特製 冷やし茶そば" },
        description: { vi: "Sợi mì kiều mạch vị trà xanh thanh mát trên mẹt tre, dùng kèm sốt Tsuyu & hành lá.", en: "Refreshing green-tea buckwheat noodles served chilled on bamboo with savory Tsuyu dip.", jp: "香り高い抹茶を練り込んだ喉越し爽やかな冷やし茶そば。" },
        price: "135K",
        category: "noodles",
      },
      {
        id: "m2-3",
        name: { vi: "Maki Tôm Tempura Phủ Sốt Đặc Biệt", en: "Crispy Ebi Tempura Dragon Roll", jp: "海老天特製ロール" },
        description: { vi: "Tôm chiên giòn cuộn chặt cùng bơ, phủ vụn giòn và trứng cá cam bắt mắt.", en: "Golden prawn tempura roll topped with crunchy tempura bits, tobiko & savory glaze.", jp: "揚げたての海老天を巻き込み、とびこを添えた人気ロール。" },
        price: "175K",
        category: "sashimi",
      },
      {
        id: "m2-4",
        name: { vi: "Lẩu Giấy Sukiyaki Bò Mỹ", en: "Wagyu & US Beef Sukiyaki Hot Pot", jp: "特製すき焼き鍋" },
        description: { vi: "Nước lẩu ngọt thanh kiểu Nhật ăn kèm thịt bò thái lát mỏng, đậu hũ non, nấm & rau tươi.", en: "Sweet-savory soy dashi hot pot simmered with thinly sliced beef, tofu & seasonal greens.", jp: "旨味たっぷりの割下で楽しむ本格すき焼き鍋。" },
        price: "390K",
        category: "bbq",
      },
    ],
  },
  {
    slug: "rikyu-hcm",
    id: "rikyu-hcm",
    name: "RIKYU Restaurant",
    kanji: "裏宮",
    shortName: "RIKYU 15A",
    brandGroup: "rikyu",
    district: "district-1",
    districtLabel: { vi: "Quận 1", en: "District 1", jp: "ホーチミン1区" },
    tagline: {
      vi: "Tinh hoa Sushi, Sashimi & Ẩm thực Nhật Bản giữa lòng Phố Nhật",
      en: "Authentic Sushi, Sashimi & Japanese Dining in Little Tokyo",
      jp: "日本人街で味わう、本格寿司・刺身と伝統和食",
    },
    cuisineLabel: {
      vi: "Omakase Sashimi • Izakaya • Teishoku",
      en: "Omakase Sashimi • Izakaya • Teishoku",
      jp: "おまかせ刺身・居酒屋・本格定食",
    },
    summary: {
      vi: "Ẩn mình tại con hẻm 15A/12B Lê Thánh Tôn, RIKYU là điểm hẹn tinh tế dành cho những tín đồ Omakase Sashimi tươi sống, Izakaya chuẩn vị, 24 set Teishoku trứ danh cùng không gian phòng riêng ấm cúng.",
      en: "Tucked away in 15A/12B Le Thanh Ton, RIKYU is an intimate haven for lovers of fresh Omakase sashimi, authentic Izakaya plates, 24 signature Teishoku sets, and discreet private dining rooms.",
      jp: "レタントン通りの隠れ家『裏宮 RIKYU』。厳選鮮魚のおまかせ刺身や居酒屋料理、本格定食まで、大切なご会食やデートに最適な落ち着いた空間です。",
    },
    story: {
      vi: "Nhà hàng RIKYU mang trọn tinh thần thanh lịch của nghệ thuật ẩm thực Nhật Bản đến trung tâm Quận 1. Với không gian gỗ ấm áp, phòng riêng tiếp khách kín đáo và nguồn hải sản tươi tuyển chọn mỗi ngày, RIKYU là lựa chọn lý tưởng cho buổi hẹn hò riêng tư, gặp gỡ đối tác hay những bữa tiệc thân mật.",
      en: "RIKYU brings the quiet elegance of traditional Japanese dining to the heart of District 1. Featuring warm timber interiors, discreet private dining rooms, and seafood selected daily, RIKYU is crafted for memorable dates, executive dinners, and private celebrations.",
      jp: "ホーチミン1区の中心に佇む『裏宮 RIKYU』は、木の温もりあふれる上質な空間と毎日届く新鮮な海の幸が自慢。接待や記念日、親しい方との語らいにふさわしい本格和食をご提供します。",
    },
    address: "15A/12B Lê Thánh Tôn, P. Bến Nghé (P. Sài Gòn), Quận 1, TP.HCM",
    phone: "090 239 15 44",
    phoneHref: "tel:+84902391544",
    email: "hiruberocorp@gmail.com",
    hours: {
      vi: "11:00 – 14:00 | 17:00 – 22:30",
      en: "11:00 – 14:00 | 17:00 – 22:30",
      jp: "11:00 – 14:00 | 17:00 – 22:30",
    },
    priceRange: "$$ – $$$",
    seatingCapacity: {
      vi: "Quầy Counter & Phòng Riêng VIP (2 – 16 khách)",
      en: "Counter Seating & Private VIP Rooms (2 – 16 guests)",
      jp: "カウンター席＆完全個室（2〜16名様）",
    },
    vibe: {
      vi: "Trang trọng • Kín đáo • Chuẩn mực Phố Nhật",
      en: "Refined • Intimate • Authentic Little Tokyo",
      jp: "上質・隠れ家・本格和空間",
    },
    signatureExperience: {
      vi: "Phòng riêng tatami ấm cúng kết hợp Omakase Sashimi 5–7 loại theo mùa & Sake tuyển chọn.",
      en: "Discreet private rooms paired with seasonal 5-to-7-kind Omakase Sashimi and curated Sake.",
      jp: "落ち着いた個室で楽しむ季節のおまかせ刺身と厳選日本酒。",
    },
    specialOffers: [
      {
        vi: "24 Set Cơm Trưa Teishoku chuẩn Nhật phục vụ từ 11:00 – 14:00 (từ 140K)",
        en: "24 Authentic Japanese Teishoku Lunch Sets served 11:00 – 14:00 (from 140K)",
        jp: "本格和食ランチ定食24種 11:00〜14:00（140K〜）",
      },
      {
        vi: "Miễn phí đặt phòng riêng cho nhóm tiếp khách & tiệc thân mật",
        en: "Complimentary private room reservation for business dinners & gatherings",
        jp: "ご接待・会食向けの個室予約承ります",
      },
    ],
    mapEmbedQuery: "15A/12B Le Thanh Ton, Ben Nghe, District 1, Ho Chi Minh City",
    facebookUrl: "https://www.facebook.com/rikyu.hcm",
    mapsUrl: "https://maps.app.goo.gl/k4CYoPjxvXar9R3Y9",
    tiktokUrl: "https://www.tiktok.com/rikyuhcm",
    logo: "/images/restaurants/rikyu/logo.jpg",
    banner: "/images/banners/banner-rikyu.png",
    cover: "/images/restaurants/rikyu/cover.jpg",
    gallery: [
      "/images/banners/banner-rikyu.png",
      "/images/restaurants/rikyu/cover.jpg",
      "/images/gallery/food-sushi-1.jpg",
      "/images/gallery/food-sake-1.jpg",
    ],
    highlights: [
      { vi: "Omakase Sashimi cá tươi nhập khẩu theo ngày", en: "Daily fresh imported Omakase sashimi selection", jp: "毎日厳選の新鮮なおまかせ刺身盛り合わせ" },
      { vi: "Phòng riêng ấm cúng cho tiếp khách & sự kiện", en: "Private dining rooms for business & events", jp: "接待・会食に最適な個室完備" },
      { vi: "Bộ sưu tập Sake, Shochu & 24 set Teishoku chuẩn vị", en: "Curated Sake, Shochu & 24 authentic Teishoku sets", jp: "厳選日本酒・焼酎と24種の本格定食" },
    ],
    accentBadge: { vi: "PHỐ NHẬT Q1", en: "LITTLE TOKYO D1", jp: "1区・日本人街" },
    signatureMenu: [
      {
        id: "rk-1",
        name: { vi: "Omakase Sashimi 7 Loại Thượng Hạng", en: "Omakase 7-Kind Sashimi Platter", jp: "おまかせ刺身 七点盛り" },
        description: { vi: "Cá ngừ đại dương, cá hồi Na Uy, sò điệp Nhật, bạch tuộc & hải sản theo mùa.", en: "Bluefin tuna, Norwegian salmon, Hokkaido scallop, octopus & seasonal catch.", jp: "本マグロ、サーモン、帆立など季節の鮮魚七点盛り。" },
        price: "590K",
        category: "sashimi",
        tag: { vi: "Đề xuất", en: "Chef's Pick", jp: "おすすめ" },
      },
      {
        id: "rk-2",
        name: { vi: "Sashimi Bò Wagyu Tái (Tataki)", en: "Seared Wagyu Beef Tataki", jp: "和牛のたたき" },
        description: { vi: "Bò Wagyu vân mỡ đều áp chảo tái vừa, thơm mùi tỏi phi và sốt ponzu thanh dịu.", en: "Marbled Wagyu seared medium-rare, finished with aromatic citrus ponzu.", jp: "とろける和牛を香ばしく炙り、爽やかなポン酢で。" },
        price: "290K",
        category: "bbq",
      },
      {
        id: "rk-3",
        name: { vi: "Cơm Lươn Nhật Nướng (Unaju)", en: "Grilled Eel over Rice (Unaju)", jp: "特製うな重" },
        description: { vi: "Lươn Nhật nướng sốt Kabayaki đậm đà trên nền cơm dẻo thơm.", en: "Glazed grilled Japanese eel over warm steamed Koshihikari rice.", jp: "ふっくら焼き上げた鰻を特製タレで味わう贅沢重。" },
        price: "280K",
        category: "obanzai",
      },
      {
        id: "rk-4",
        name: { vi: "Set Cơm Trưa Sashimi Teishoku", en: "Sashimi Teishoku Lunch Set", jp: "お刺身定食" },
        description: { vi: "Sashimi tươi theo ngày ăn kèm cơm Nhật, súp Miso và các món ăn kèm truyền thống.", en: "Daily fresh sashimi served with Japanese rice, miso soup & seasonal pickles.", jp: "旬のお刺身に白米・味噌汁・小鉢が付いた定番定食。" },
        price: "220K",
        category: "sashimi",
      },
    ],
  },
  {
    slug: "rikyu-obanzai",
    id: "rikyu-obanzai",
    name: "RIKYU Obanzai & OSAKE",
    kanji: "離宮 おばんざい",
    shortName: "RIKYU Obanzai",
    brandGroup: "obanzai",
    district: "district-1",
    districtLabel: { vi: "Quận 1", en: "District 1", jp: "ホーチミン1区" },
    tagline: {
      vi: "Hương vị Obanzai truyền thống Kyoto & Văn hóa thưởng rượu Sake",
      en: "Traditional Kyoto Obanzai Small Plates & Curated Sake Bar",
      jp: "京都のおばんざいと厳選日本酒を楽しむ隠れ家",
    },
    cuisineLabel: {
      vi: "Obanzai Kyoto • Tacos Sushi • Sake Bar",
      en: "Kyoto Obanzai • Tacos Sushi • Sake Bar",
      jp: "京都おばんざい・タコス寿司・銘酒",
    },
    summary: {
      vi: "Tọa lạc tại 17/24 Lê Thánh Tôn, RIKYU Obanzai & OSAKE nổi bật với hộp gỗ Obanzai 9 món theo mùa chuẩn cố đô Kyoto, Tacos Sushi sáng tạo cùng danh mục rượu Sake tinh tuyển.",
      en: "Located at 17/24 Le Thanh Ton, RIKYU Obanzai & OSAKE celebrates Kyoto-style home-cooked small plates, playful Tacos Sushi, and chilled or warmed artisan sake.",
      jp: "レタントン通り17/24に佇む『離宮お酒とおばんざい』。季節の素材を活かした京都のおばんざいと、厳選された日本酒を心ゆくまでご堪能いただけます。",
    },
    story: {
      vi: "Lấy cảm hứng từ ẩm thực Obanzai trứ danh của cố đô Kyoto — nơi mỗi đĩa món nhỏ là sự chăm chút tỉ mỉ về hương vị thanh tao và cân bằng dinh dưỡng. Tại RIKYU Obanzai & OSAKE, thực khách vừa thưởng thức hộp Obanzai 9 món thay đổi mỗi ngày, sashimi, cơm Nhật, vừa nhâm nhi ly Sake chuẩn vị trong không gian gỗ ấm áp đặc trưng với biểu tượng đèn lồng cá nóc Fugu.",
      en: "Inspired by Kyoto's beloved Obanzai culinary heritage — where seasonal small plates balance delicate umami and comforting warmth. Enjoy our signature 9-compartment Obanzai wooden box that changes daily, fresh sashimi, Tacos Sushi, and rare sake pours inside a warm wooden sanctuary marked by our signature Fugu lantern.",
      jp: "古都・京都の家庭料理『おばんざい』の心を受け継ぎ、旬の食材を丁寧に仕立てた小鉢料理をご用意。名物の九枡おばんざい御膳や新鮮な刺身とともに、ふぐ提灯が灯る温かな空間で銘酒をお楽しみください。",
    },
    address: "17/24 Lê Thánh Tôn, Phường Sài Gòn, Quận 1, TP.HCM",
    phone: "088 814 04 79",
    phoneHref: "tel:+84888140479",
    email: "rikyuobanzai1724@gmail.com",
    hours: {
      vi: "11:00 – 14:00 | 17:00 – 23:00",
      en: "11:00 – 14:00 | 17:00 – 23:00",
      jp: "11:00 – 14:00 | 17:00 – 23:00",
    },
    priceRange: "$$",
    seatingCapacity: {
      vi: "Quầy Bar Sake gỗ ấm & Bàn ngoài trời (40 khách)",
      en: "Warm Wood Sake Counter & Outdoor Tables (40 seats)",
      jp: "温かなカウンター＆テラス席（約40席）",
    },
    vibe: {
      vi: "Cố đô Kyoto • Ấm áp • Thưởng Sake tinh tế",
      en: "Kyoto Heritage • Cozy • Artisan Sake Bar",
      jp: "京都情緒・寛ぎ・大人の日本酒バー",
    },
    signatureExperience: {
      vi: "Hộp gỗ Obanzai 9 món thay đổi mỗi ngày theo mùa, kết hợp bộ 3 ly Sake Kikizake.",
      en: "Daily-changing 9-item Kyoto Obanzai wooden box paired with a 3-pour Kikizake Sake flight.",
      jp: "日替わり九枡おばんざい御膳と厳選日本酒三種利き酒セット。",
    },
    specialOffers: [
      {
        vi: "Hộp Gỗ Obanzai 9 Món chuẩn Kyoto — Thay đổi nguyên liệu tươi mới mỗi ngày (345K)",
        en: "Chef's 9-Item Kyoto Obanzai Box — Rotating daily with seasonal ingredients (345K)",
        jp: "日替わり九枡おばんざい盛り合わせ（345K）",
      },
      {
        vi: "Set Thưởng Rượu Sake 3 Vị (Kikizake) tuyển chọn trực tiếp từ các nhà ủ rượu Nhật",
        en: "Curated 3-Pour Sake Tasting Flight (Kikizake) from artisanal Japanese breweries",
        jp: "蔵元厳選・日本酒三種利き酒セット",
      },
    ],
    mapEmbedQuery: "17/24 Le Thanh Ton, Ben Nghe, District 1, Ho Chi Minh City",
    facebookUrl: "https://www.facebook.com/RIKYUOBANZAI",
    mapsUrl: "https://maps.google.com/?q=17/24+Le+Thanh+Ton+Quan+1+HCM",
    logo: "/images/restaurants/obanzai/logo.jpg",
    banner: "/images/banners/banner-obanzai.png",
    cover: "/images/restaurants/obanzai/cover.png",
    gallery: [
      "/images/restaurants/obanzai/cover.png",
      "/images/banners/banner-obanzai.png",
      "/images/restaurants/obanzai/food-1.jpg",
      "/images/gallery/food-sake-1.jpg",
    ],
    highlights: [
      { vi: "Khay gỗ Obanzai 9 món thay đổi theo mùa", en: "Seasonal 9-plate Kyoto Obanzai wooden box", jp: "季節ごとに替わる名物・九枡おばんざい" },
      { vi: "Rượu Sake Junmai Daiginjo & bộ sưu tập Osake", en: "Junmai Daiginjo Sake & artisan Osake flight", jp: "純米大吟醸をはじめ豊富な日本酒" },
      { vi: "Tacos Sushi rong biển giòn & quầy bar gỗ ấm cúng", en: "Crispy nori Tacos Sushi & cozy timber counter", jp: "創作タコス寿司＆温かな木製カウンター" },
    ],
    accentBadge: { vi: "OBANZAI & SAKE", en: "KYOTO OBANZAI", jp: "京都おばんざい" },
    signatureMenu: [
      {
        id: "ob-1",
        name: { vi: "Hộp Gỗ Obanzai 9 Món Chuẩn Kyoto", en: "Kyoto 9-Compartment Obanzai Box", jp: "離宮名物 九枡おばんざい盛り" },
        description: { vi: "Tuyển chọn 9 món nhỏ truyền thống thay đổi mỗi ngày theo mùa.", en: "Nine seasonal Kyoto small plates crafted fresh daily by our chef.", jp: "季節の素材を丁寧に仕立てた日替わり九種の小鉢。" },
        price: "345K",
        category: "obanzai",
        tag: { vi: "Signature", en: "Signature", jp: "看板メニュー" },
      },
      {
        id: "ob-2",
        name: { vi: "Tacos Sushi Cá Ngừ & Bơ", en: "Tuna & Avocado Nori Tacos Sushi", jp: "マグロとアボカドのタコス寿司" },
        description: { vi: "Lớp rong biển chiên giòn ôm trọn cơm sushi, cá ngừ tươi và bơ béo mịn.", en: "Crisp nori taco shell cradling seasoned rice, fresh tuna, and creamy avocado.", jp: "サクサク海苔タコスに新鮮なマグロとアボカドをたっぷりと。" },
        price: "115K",
        category: "sashimi",
      },
      {
        id: "ob-3",
        name: { vi: "Cơm Trứng Cá Hồi Ikura Tươi", en: "Fresh Ikura Salmon Roe Donburi", jp: "特製いくら小丼" },
        description: { vi: "Trứng cá hồi Hokkaido mọng giòn ngâm nước tương dashi trên nền cơm Nhật dẻo thơm.", en: "Glistening dashi-marinated Hokkaido salmon roe over warm steamed Koshihikari rice.", jp: "プチプチ食感のいくらを特製出汁醤油で漬け込んだ贅沢な一杯。" },
        price: "285K",
        category: "sashimi",
      },
      {
        id: "ob-4",
        name: { vi: "Set Thưởng Rượu Sake 3 Vị (Kikizake)", en: "Artisan Sake Tasting Flight (3 Pours)", jp: "厳選日本酒 利き酒三種セット" },
        description: { vi: "Trải nghiệm 3 dòng Sake chọn lọc từ khô thanh đến hương trái cây dịu ngọt.", en: "A curated tasting of three distinct Japanese sakes from crisp dry to floral fruity.", jp: "辛口から芳醇な大吟醸まで、おばんざいに合う三種を飲み比べ。" },
        price: "320K",
        category: "drinks",
      },
    ],
  },
  {
    slug: "barrio-wine-dine",
    id: "barrio-wine-dine",
    name: "Barrio Wine & Dine",
    kanji: "バリオ",
    shortName: "BARRIO",
    brandGroup: "barrio",
    district: "binh-thanh",
    districtLabel: { vi: "Bình Thạnh", en: "Binh Thanh", jp: "ビンタイン区" },
    tagline: {
      vi: "Món Âu vị Nhật đậm đà & Rượu vang tinh tế dưới ánh nến",
      en: "A Little Taste of Europe, A Touch of Japan",
      jp: "和の繊細さが光る洋食とワインの隠れ家ビストロ",
    },
    cuisineLabel: {
      vi: "Yoshoku (Âu – Nhật) • Tapas • Pasta & Wine",
      en: "Yoshoku (Euro-Japanese) • Tapas • Pasta & Wine",
      jp: "洋食・タパス・パスタ・ワイン",
    },
    summary: {
      vi: "Tại 20 Mê Linh (Bình Thạnh), Barrio Wine & Dine mang đến trải nghiệm ẩm thực Âu – Nhật (Yoshoku) lãng mạn với Tapas, Wagyu Pasta, Steak, Pizza và Happy Hour mỗi tối.",
      en: "At 20 Me Linh in Binh Thanh, Barrio Wine & Dine pairs refined Japanese-accented European cuisine with tapas, Wagyu pasta, tender steaks, and cozy candlelit ambiance until midnight.",
      jp: "ビンタイン区メーリン通り20番地。タパスや和牛パスタ、ステーキと厳選ワインをキャンドルの灯りとともに深夜まで楽しめる大人の洋食ビストロです。",
    },
    story: {
      vi: "Ra đời từ năm 2014, Barrio Wine & Dine là nốt trầm lãng mạn và đầy cá tính trong hệ thống Miya Group. Kết hợp kỹ thuật nấu món Âu cổ điển với độ tinh tế, chuẩn xác trong gia vị Nhật Bản (Yoshoku), Barrio chinh phục thực khách bằng Tapas sáng tạo, bít tết mềm mọng, mì Ý bò Wagyu cùng danh mục rượu vang đỏ – trắng được tuyển chọn kỹ lưỡng.",
      en: "Established in 2014, Barrio Wine & Dine is the candlelit, European-inspired soul of Miya Group. Marrying classic European bistro comfort with the precision and umami depth of Japanese Yoshoku cooking, Barrio invites you to linger over creative tapas, marbled steaks, Wagyu pasta, and carefully selected wines until midnight.",
      jp: "2014年創業、Miya Groupの中で異彩を放つキャンドルが揺らめく洋食ワインビストロ『Barrio』。ヨーロッパ料理の豊かな味わいに日本の繊細な旨味を掛け合わせた一皿と、ソムリエ厳選のワインで特別な夜を演出します。",
    },
    address: "20 Mê Linh, P. 19 (P. Thạnh Mỹ Tây), Q. Bình Thạnh, TP.HCM",
    phone: "076 567 1122",
    phoneHref: "tel:+84765671122",
    email: "barrio0210@gmail.com",
    hours: {
      vi: "Thứ 3 – CN: 17:00 – 00:00 (L.O. 22:30)",
      en: "Tue – Sun: 17:00 – 00:00 (L.O. 22:30)",
      jp: "火〜日: 17:00 – 00:00 (L.O. 22:30)",
    },
    priceRange: "$$",
    seatingCapacity: {
      vi: "Quầy Bar Rượu Vang & Bàn Ánh Nến (45 khách)",
      en: "Wine Bar Counter & Candlelit Bistro Tables (45 seats)",
      jp: "ワインカウンター＆キャンドルテーブル（約45席）",
    },
    vibe: {
      vi: "Lãng mạn • Ánh nến • Wine Bistro đến nửa đêm",
      en: "Candlelit • Romantic • Late-Night Wine Bistro",
      jp: "ロマンチック・大人の隠れ家・深夜ワインビストロ",
    },
    signatureExperience: {
      vi: "Khay Tapas Set 1 (Jamon Iberico, phô mai, cá đục chiên) dùng kèm vang đỏ & Gà chiên BFC trứ danh.",
      en: "Tapas Set 1 (Jamon Iberico, artisan cheeses, fried whiting) with house red wine & signature BFC.",
      jp: "イベリコ生ハム＆チーズのタパスセットと厳選赤ワイン、名物BFCのマリアージュ。",
    },
    specialOffers: [
      {
        vi: "Happy Hour mỗi tối 17:00 – 19:00: Ưu đãi rượu vang theo ly, bia tươi & Tapas mở màn",
        en: "Daily Happy Hour 17:00 – 19:00: Special pricing on house wines by the glass, draft beer & tapas",
        jp: "毎日17:00〜19:00 ハッピーアワー：グラスワイン・生ビール特別価格",
      },
      {
        vi: "Mở cửa đến 00:00 (L.O. 22:30) — Lý tưởng cho hẹn hò muộn & tiệc vang cùng bạn bè",
        en: "Open until midnight (L.O. 22:30) — Ideal for late-night wine & small plates",
        jp: "深夜0時まで営業（L.O. 22:30）・二軒目利用やワイン会にも最適",
      },
    ],
    mapEmbedQuery: "20 Me Linh, Ward 19, Binh Thanh, Ho Chi Minh City",
    facebookUrl: "https://www.facebook.com/BarrioWine.Dine",
    mapsUrl: "https://maps.app.goo.gl/HtQqK3VF9EnLxupi9",
    logo: "/images/restaurants/barrio/logo.jpg",
    banner: "/images/banners/banner-4.png",
    cover: "/images/restaurants/barrio/cover.jpg",
    gallery: [
      "/images/banners/banner-4.png",
      "/images/restaurants/barrio/cover.jpg",
      "/images/restaurants/barrio/food-1.jpg",
      "/images/restaurants/barrio/food-2.jpg",
    ],
    highlights: [
      { vi: "Không gian ánh nến lãng mạn mở cửa đến 00:00", en: "Candlelit bistro ambiance open until midnight", jp: "深夜0時まで寛げるキャンドル空間" },
      { vi: "Happy Hour Rượu vang & Bia mỗi tối 17:00 – 19:00", en: "Evening Wine & Beer Happy Hour 17:00 – 19:00", jp: "毎日17:00〜19:00 ハッピーアワー開催" },
      { vi: "Thực đơn Tapas ~78K–148K, Pasta, Pizza & Steak vị Nhật", en: "Tapas from 78K, Yoshoku Pasta, Pizza & Steaks", jp: "78K〜のタパス、和洋パスタ、ピッツァ＆肉料理" },
    ],
    accentBadge: { vi: "WINE & DINE", en: "YOSHOKU BISTRO", jp: "ワイン＆洋食" },
    signatureMenu: [
      {
        id: "br-1",
        name: { vi: "Tủy Xương Bò Nướng Bơ Tỏi", en: "Garlic Butter Roasted Bone Marrow", jp: "骨髄のガーリックバターロースト" },
        description: { vi: "Tủy xương bò nướng thơm lừng bơ tỏi, ăn kèm bánh mì giòn và rượu vang đỏ.", en: "Rich roasted bone marrow finished with aromatic garlic herb butter.", jp: "濃厚な骨髄をガーリックバターで香ばしく焼き上げた逸品。" },
        price: "148K",
        category: "yoshoku",
        tag: { vi: "Chef's Pick", en: "Chef's Pick", jp: "シェフおすすめ" },
      },
      {
        id: "br-2",
        name: { vi: "Gà Chiên Barrio (BFC)", en: "Barrio Fried Chicken (BFC)", jp: "BFC / バリオフライドチキン" },
        description: { vi: "Món gà chiên giòn trứ danh theo công thức độc quyền của Barrio từ năm 2014.", en: "Crispy golden signature fried chicken crafted with Barrio's 2014 house recipe.", jp: "2014年創業以来愛されるバリオ名物フライドチキン。" },
        price: "98K",
        category: "yoshoku",
        tag: { vi: "Signature", en: "Signature", jp: "名物" },
      },
      {
        id: "br-3",
        name: { vi: "Bò Xiên Nướng BBQ", en: "BBQ Beef Skewers", jp: "牛串BBQ" },
        description: { vi: "Thịt bò mềm mọng nướng than thơm nồng, hoàn hảo cho bàn tiệc cùng bạn bè.", en: "Char-grilled tender beef skewers glazed in savory house BBQ sauce.", jp: "ジューシーな牛肉を香ばしく焼き上げた人気の一品。" },
        price: "148K",
        category: "bbq",
      },
      {
        id: "br-4",
        name: { vi: "TAPAS SET 1 (Khay Dùng Chung)", en: "TAPAS SET 1 (Sharing Board)", jp: "タパスセット 1" },
        description: { vi: "Jamon Iberico, Salami, Phô mai, Hạt, Đồ chua & Cá đục chiên giòn.", en: "Iberico ham, salami, artisan cheese, nuts, pickles & crispy whiting.", jp: "イベリコ生ハム、サラミ、チーズ、キスのフリットの豪華盛り合わせ。" },
        price: "250K",
        category: "drinks",
      },
    ],
  },
];

export const CULINARY_HIGHLIGHTS = [
  {
    id: "sashimi-sushi",
    title: { vi: "SASHIMI & SUSHI", en: "SASHIMI & SUSHI", jp: "刺身・寿司" },
    subtitle: { vi: "Rikyu • Miya Nguyễn Trãi • Miya Huỳnh Mẫn Đạt", en: "Rikyu • Miya Nguyễn Trãi • Miya Huỳnh Mẫn Đạt", jp: "RIKYU・Miya Nguyễn Trãi・Miya Huỳnh Mẫn Đạt" },
    image: "/images/gallery/food-sushi-1.jpg",
    category: "sashimi",
  },
  {
    id: "obanzai-sake",
    title: { vi: "OBANZAI & SAKE", en: "OBANZAI & SAKE", jp: "おばんざい・日本酒" },
    subtitle: { vi: "Rikyu Obanzai & OSAKE", en: "Rikyu Obanzai & OSAKE", jp: "離宮お酒とおばんざい" },
    image: "/images/restaurants/obanzai/cover.png",
    category: "obanzai",
  },
  {
    id: "yoshoku-wine",
    title: { vi: "YOSHOKU & WINE", en: "YOSHOKU & WINE", jp: "洋食・ワイン" },
    subtitle: { vi: "Barrio Wine & Dine", en: "Barrio Wine & Dine", jp: "Barrio Wine & Dine" },
    image: "/images/restaurants/barrio/cover.jpg",
    category: "yoshoku",
  },
  {
    id: "japanese-bbq",
    title: { vi: "JAPANESE BBQ", en: "JAPANESE BBQ", jp: "本格焼肉 BBQ" },
    subtitle: { vi: "Miya Nguyễn Trãi • Miya Huỳnh Mẫn Đạt • Rikyu", en: "Miya Nguyễn Trãi • Miya Huỳnh Mẫn Đạt • Rikyu", jp: "Miya Nguyễn Trãi・Miya Huỳnh Mẫn Đạt・RIKYU" },
    image: "/images/gallery/food-wagyu-1.jpg",
    category: "bbq",
  },
  {
    id: "ramen-soba",
    title: { vi: "RAMEN & SOBA", en: "RAMEN & SOBA", jp: "ラーメン・蕎麦" },
    subtitle: { vi: "Miya Nguyễn Trãi • Miya Huỳnh Mẫn Đạt • Rikyu", en: "Miya Nguyễn Trãi • Miya Huỳnh Mẫn Đạt • Rikyu", jp: "Miya Nguyễn Trãi・Miya Huỳnh Mẫn Đạt・RIKYU" },
    image: "/images/gallery/food-ramen-1.jpg",
    category: "noodles",
  },
  {
    id: "sake-cocktail",
    title: { vi: "DRINK & SAKE", en: "DRINK & SAKE", jp: "日本酒・ワイン" },
    subtitle: { vi: "Barrio • Rikyu Obanzai", en: "Barrio • Rikyu Obanzai", jp: "Barrio・離宮おばんざい" },
    image: "/images/gallery/food-sake-1.jpg",
    category: "drinks",
  },
];

export const JOURNAL_STORIES = [
  {
    id: "obanzai-kyoto",
    title: {
      vi: "Nghệ Thuật Obanzai Kyoto: Vẻ Đẹp Của Sự Thanh Tao Trong Từng Đĩa Nhỏ",
      en: "The Art of Kyoto Obanzai: Finding Quiet Beauty in Seasonal Small Plates",
      jp: "京都おばんざいの美学：旬の小鉢に宿る四季と優しさ",
    },
    excerpt: {
      vi: "Khám phá triết lý ẩm thực gia đình cố đô Kyoto — nơi nguyên liệu theo mùa và nước dùng Dashi thanh khiết tạo nên linh hồn của RIKYU Obanzai & OSAKE.",
      en: "Discover Kyoto's cherished home-style culinary philosophy — where seasonal produce and delicate Dashi broth form the heart of RIKYU Obanzai & OSAKE.",
      jp: "旬の食材と繊細な出汁が織りなす京都の家庭料理。離宮お酒とおばんざいが大切にする、心安らぐ味わいの秘密をご紹介します。",
    },
    image: "/images/restaurants/obanzai/cover.png",
    tag: { vi: "RIKYU OBANZAI", en: "RIKYU OBANZAI", jp: "離宮おばんざい" },
    href: "/restaurants/rikyu-obanzai",
  },
  {
    id: "yoshoku-barrio",
    title: {
      vi: "Yoshoku Là Gì? Hành Trình Giao Thoa Giữa Ẩm Thực Âu & Tinh Thần Nhật Tại Barrio",
      en: "What Is Yoshoku? Where Classic European Bistro Meets Japanese Precision",
      jp: "洋食の魅力とは？ヨーロッパ料理と日本の繊細さが出会うBarrioの夜",
    },
    excerpt: {
      vi: "Từ đĩa Tapas đậm vị umami đến miếng bít tết chấm sốt kem wasabi tinh tế, Barrio Wine & Dine kể câu chuyện ẩm thực Âu – Nhật đầy mê hoặc dưới ánh nến.",
      en: "From umami-rich tapas to steak accented with creamy wasabi, Barrio Wine & Dine brings candlelit Euro-Japanese elegance to Binh Thanh.",
      jp: "タパスや和牛パスタからステーキまで、和の心で仕上げる洋食と厳選ワインのマリアージュをお届けします。",
    },
    image: "/images/restaurants/barrio/cover.jpg",
    tag: { vi: "BARRIO WINE & DINE", en: "BARRIO WINE & DINE", jp: "Barrio" },
    href: "/restaurants/barrio-wine-dine",
  },
  {
    id: "sushi-craft-miya",
    title: {
      vi: "Bí Quyết Chọn Cá Tươi & Nhiệt Độ Cơm Shari Chuẩn Vị Tại Rikyu & Miya",
      en: "The Craft Behind Fresh Sashimi & Perfectly Seasoned Shari Rice at Rikyu & Miya",
      jp: "鮮魚の見極めとシャリの温度：RIKYU・Miyaが守る寿司の流儀",
    },
    excerpt: {
      vi: "Một miếng sushi hoàn hảo bắt đầu từ nhát cắt sắc bén, lát cá tươi mọng trong ngày và hạt cơm trộn giấm ấm vừa tay người đầu bếp.",
      en: "A memorable piece of sushi begins with a razor-sharp slice, daily selected seafood, and warm seasoned rice shaped gently by hand.",
      jp: "一貫の寿司に込められた職人の技。毎日届く新鮮な魚介と、人肌の温もりを保つシャリの調和をぜひご体感ください。",
    },
    image: "/images/restaurants/miya/cover.jpg",
    tag: { vi: "RIKYU & MIYA", en: "RIKYU & MIYA", jp: "RIKYU & Miya" },
    href: "/restaurants/miya-1-nguyen-trai",
  },
];

export function getRestaurantBySlug(slug: string): Restaurant | undefined {
  return RESTAURANTS.find((r) => r.slug === slug);
}
