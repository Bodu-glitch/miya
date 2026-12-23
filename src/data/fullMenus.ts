import type { LocalizedText } from "@/lib/i18n";

export interface FlipbookDish {
  code?: string;
  name: LocalizedText;
  price: string;
  note?: string;
  tag?: "Best Seller" | "Signature" | "Chef's Pick" | "Must Try" | "Sold Out";
}

export interface FlipbookSection {
  title: LocalizedText;
  subtitle?: LocalizedText;
  items: FlipbookDish[];
}

export interface FlipbookPage {
  id: string;
  pageLabel: string;
  chapter: LocalizedText;
  kanji?: string;
  accent?: "washi" | "sumi" | "crimson" | "gold" | "sage" | "indigo";
  featureImage?: string;
  note?: LocalizedText;
  sections: FlipbookSection[];
}

export interface RestaurantFlipbookMenu {
  restaurantSlug: string;
  bookTitle: LocalizedText;
  bookSubtitle: LocalizedText;
  sinceLabel?: string;
  vatNote: LocalizedText;
  externalMenuUrl: string;
  pages: FlipbookPage[];
}

const d = (
  vi: string,
  en: string,
  jp: string,
  price: string,
  opts?: { code?: string; note?: string; tag?: FlipbookDish["tag"] }
): FlipbookDish => ({
  name: { vi, en, jp },
  price,
  ...opts,
});

/* ============================================================================
   1. BARRIO WINE & DINE — 22-page Flipbook condensed into rich thematic spreads
   ============================================================================ */
const BARRIO_PAGES: FlipbookPage[] = [
  {
    id: "barrio-tapas-1",
    pageLabel: "01",
    chapter: { vi: "Tapas Khai Vị (~78K & ~98K)", en: "Tapas Starters (~78K & ~98K)", jp: "タパス 〜78K・98K" },
    kanji: "前菜",
    accent: "sage",
    featureImage: "/images/restaurants/barrio/cover.jpg",
    sections: [
      {
        title: { vi: "Tapas ~78K", en: "Tapas ~78K", jp: "タパス 〜78K" },
        items: [
          d("Ô-liu tổng hợp", "Assorted Olives", "オリーブの盛り合わせ", "65K"),
          d("Đồ chua tự làm Barrio", "Homemade Pickles", "自家製ピクルス", "69K"),
          d("Sò Akoya sốt Mayo thảo mộc", "Akoya Clam with Herb Mayo", "アコヤ貝のハーブマヨ", "78K"),
          d("Pâté thịt heo Iberico Rillettes", "Iberico Pork Rillettes", "イベリコ豚のリエット", "78K"),
          d("Cá đục chiên giòn kiểu Nhật", "Whiting Fritters", "キスのフリット", "78K"),
          d("Bánh mì nướng bơ tỏi", "Garlic Toast", "ガーリックトースト", "65K"),
          d("Rau củ chấm sốt cá cơm tỏi Bagna Cauda", "Warm Anchovy-Garlic Dip with Vegetables", "バーニャ・カウダ", "78K"),
          d("Khoai tây bơ cá cơm Anchovy", "Butter Potatoes with Anchovies", "じゃがバターとアンチョビ", "78K"),
          d("Khoai tây chiên tỏi & thảo mộc", "Garlic and Herb French Fries", "ニンニクとハーブのフライドポテト", "65K"),
        ],
      },
      {
        title: { vi: "Tapas ~98K", en: "Tapas ~98K", jp: "タパス 〜98K" },
        items: [
          d("Hàu sữa ngâm dầu ô-liu", "Oil-Marinated Baby Oysters", "小粒牡蠣のオイル漬け", "79K"),
          d("Vịt xông khói tự làm", "Homemade Smoked Duck", "鴨の自家製スモーク", "98K"),
          d("Ba chỉ xông khói cắt dày nướng", "Grilled Thick-Cut Bacon", "厚切りベーコンのグリル", "89K"),
          d("Mề gà & khoai tây áp chảo thảo mộc", "Herb Sautéed Gizzards and Potatoes", "砂肝とポテトのハーブソテー", "85K"),
          d("Xúc xích 2 loại nướng", "Grilled Duo of Sausages", "2種のソーセージグリル", "98K"),
          d("Nghêu hấp rượu vang trắng", "Steamed Clams in White Wine", "アサリの白ワイン蒸し", "98K"),
          d("Gà chiên Barrio (BFC)", "Barrio Fried Chicken (BFC)", "BFC / バリオフライドチキン", "98K", { tag: "Signature" }),
          d("Bánh croquette kem cua & hạt dẻ", "Crab and Chestnut Cream Croquette", "かに栗いむコロッケ", "98K"),
          d("Rau xanh xào tỏi", "Stir-Fried Greens with Garlic", "ニンニクと青菜炒め", "79K"),
        ],
      },
    ],
  },
  {
    id: "barrio-tapas-2",
    pageLabel: "02",
    chapter: { vi: "Tapas Đặc Biệt & Tapas Set", en: "Special Tapas & Sharing Sets", jp: "特選タパス・セット" },
    kanji: "盛り",
    accent: "washi",
    featureImage: "/images/restaurants/barrio/food-1.jpg",
    sections: [
      {
        title: { vi: "Tapas ~148K", en: "Tapas ~148K", jp: "タパス 〜148K" },
        items: [
          d("Gỏi cuốn hải sản & lá tía tô Nhật", "Fresh Spring Rolls with Seafood and Shiso", "海鮮と大葉の生春巻き", "135K"),
          d("Ớt chuông giòn sốt thịt bằm Miso", "Crispy Bell Peppers with Miso Meat Sauce", "パリパリピーマンと肉味噌", "119K"),
          d("Tôm hấp thảo mộc", "Herb-Steamed Shrimp", "エビの香草蒸し", "148K"),
          d("Mực hấp thảo mộc", "Herb-Steamed Squid", "イカの香草蒸し", "148K"),
          d("Tôm áp chảo bơ tỏi", "Garlic Shrimp", "ガーリックシュリンプ", "148K"),
          d("Mực & nấm xào bơ", "Butter Sautéed Squid and Mushrooms", "イカとキノコのバターソテー", "148K"),
          d("Cá mú & rau củ theo mùa chiên giòn", "Deep-Fried Grouper and Seasonal Veggies", "クエと旬菜のフリット", "148K"),
          d("Bò xiên nướng BBQ", "BBQ Beef Skewers", "牛串BBQ", "148K", { tag: "Best Seller" }),
          d("Tủy xương bò nướng bơ tỏi", "Garlic Butter Roasted Bone Marrow", "骨髄のガーリックバターロースト", "148K", { tag: "Chef's Pick" }),
        ],
      },
      {
        title: { vi: "Tapas Set (Khay Dùng Chung)", en: "Tapas Sharing Sets", jp: "タパスセット" },
        items: [
          d("TAPAS SET 1 (Jamon Iberico, Salami, Phô mai, Hạt, Đồ chua, Cá đục chiên)", "TAPAS SET 1 (Iberico Ham, Salami, Cheese, Nuts, Pickles & Fried Whiting)", "TAPAS SET 1", "250K", { tag: "Signature" }),
          d("TAPAS SET 2 (Gà chiên BFC & Bò xiên nướng BBQ)", "TAPAS SET 2 (Barrio Fried Chicken & BBQ Beef Skewers)", "TAPAS SET 2", "199K"),
          d("TAPAS SET 3 (Cá đục chiên, Bò xiên BBQ, Mề gà áp chảo khoai tây)", "TAPAS SET 3 (Fried Whiting, BBQ Beef Skewers & Herb Gizzards)", "TAPAS SET 3", "250K"),
        ],
      },
    ],
  },
  {
    id: "barrio-pasta",
    pageLabel: "03",
    chapter: { vi: "Pasta (Dầu Ô-liu • Cà Chua • Kem • Mực Đen)", en: "Artisan Pasta Collection", jp: "パスタ各種" },
    kanji: "麺",
    accent: "washi",
    featureImage: "/images/restaurants/barrio/food-2.jpg",
    sections: [
      {
        title: { vi: "Sốt Dầu Ô-liu & Genovese", en: "Oil-Based & Genovese", jp: "オイルベース・ジェノベーゼ" },
        items: [
          d("Mì Ý tỏi ớt Aglio Olio Peperoncino", "Spaghetti Aglio, Olio e Peperoncino", "アーリオ・オーリオ・ペペロンチーノ", "109K"),
          d("Mì Ý ba chỉ xông khói & cải bó xôi", "Spaghetti Bacon & Spinach Olive Oil", "ベーコンとほうれん草のオイルソース", "148K"),
          d("Mì Ý bạch tuộc sữa & cà chua tươi", "Spaghetti Baby Octopus & Fresh Tomato", "イイダコとフレッシュトマトのオイルソース", "178K"),
          d("Mì Ý nghêu sốt vang trắng Vongole Bianco", "Spaghetti alle Vongole Bianco", "ボンゴレ・ビアンコ", "148K"),
          d("Mì Ý cá mòi & thì là kiểu Sicily", "Sicilian-Style Sardines & Fennel", "イワシとフェンネルのシチリア風", "158K"),
          d("Mì nui Penne gà & cá cơm sốt húng quế", "Penne Genovese with Chicken & Anchovy", "鶏肉とアンチョビのジェノベーゼペンネ", "145K"),
        ],
      },
      {
        title: { vi: "Sốt Cà Chua • Ragù • Kem • Mực Đen", en: "Tomato, Ragù, Cream & Squid Ink", jp: "トマト・ラグー・クリーム・イカ墨" },
        items: [
          d("Mì Ý hải sản sốt cà chua", "Spaghetti Seafood Tomato Sauce", "魚介のトマトソース", "199K"),
          d("Mì Ý mực & ô-liu Puttanesca", "Spaghetti alla Puttanesca Squid & Olives", "イカとオリーブのプッタネスカ", "229K"),
          d("Mì Ý cá ngừ & nấm Boscaiola", "Spaghetti Boscaiola Tuna & Mushrooms", "ツナとキノコのボスカイオーラ", "148K"),
          d("Mì Ý cua sốt súp hải sản Bouillabaisse", "Spaghetti Crab Bouillabaisse Sauce", "カニのブイヤベースソース", "248K", { tag: "Chef's Pick" }),
          d("Mì nui Penne ba chỉ sốt cà chua", "Penne Bacon & Tomato Sauce", "ベーコンのトマトペンネ", "158K"),
          d("Mì Ý bò bằm Ragù Bolognese", "Spaghetti Ragù alla Bolognese", "ラグー・ボロネーゼ", "198K"),
          d("Mì Ý gà & nấm sốt kem", "Spaghetti Chicken & Mushroom Cream", "鶏肉とキノコのクリームソース", "168K"),
          d("Mì Ý Carbonara kem béo đậm đà", "Rich Creamy Spaghetti Carbonara", "濃厚クリーミィ・カルボナーラ", "179K", { tag: "Best Seller" }),
          d("Mì Ý thịt bò & nấm sốt kem", "Spaghetti Beef & Mushroom Cream", "牛肉とマッシュルームのクリームソース", "248K"),
          d("Mì nui Penne cá hồi xông khói & phô mai", "Penne Smoked Salmon & Cheese Cream", "スモークサーモンとチーズのクリームペンネ", "225K"),
          d("Mì Ý sốt mực đen đậm vị", "Spaghetti Rich Squid Ink Sauce", "イカ墨の濃厚ブラックソース", "259K", { tag: "Signature" }),
        ],
      },
    ],
  },
  {
    id: "barrio-pizza-rice",
    pageLabel: "04",
    chapter: { vi: "Pizza Thủ Công & Các Món Cơm (Risotto • Paella)", en: "Artisan Pizza & Rice Dishes", jp: "ピッツァ・リゾット・パエリア" },
    kanji: "窯",
    accent: "gold",
    sections: [
      {
        title: { vi: "Pizza Nướng Lò", en: "Stone-Baked Pizza", jp: "ピッツァ" },
        items: [
          d("Pizza Margherita", "Pizza Margherita", "ピッツァ・マルゲリータ", "178K"),
          d("Pizza Ba chỉ xông khói & Ô-liu", "Pizza Bacon & Olives", "ベーコンとオリーブ", "185K"),
          d("Pizza Jamon Iberico & Rau Rocket", "Pizza Iberico Ham & Rocket", "イベリコ豚生ハムとロケット", "289K", { tag: "Best Seller" }),
          d("Pizza Xúc xích Ý Salsiccia & Nấm", "Pizza Salsiccia & Mushroom", "サルシッチャとキノコ", "199K"),
          d("Pizza 4 Loại Phô Mai Quattro Formaggi", "Pizza Quattro Formaggi", "クワトロ・フォルマッジ", "199K"),
          d("Pizza Marinara", "Pizza Marinara", "ピッツァ・マリナーラ", "125K"),
          d("Pizza Mực & Sò điệp sốt Genovese", "Pizza Squid & Scallop Genovese", "イカとホタテのジェノベーゼソース", "299K"),
          d("Pizza Hải sản Pescatore", "Pizza Pescatore", "ピッツァ・ペスカトーレ", "289K"),
          d("Pizza Thịt bằm sốt Miso kiểu Nhật", "Pizza Japanese-Style Miso Meat", "日本式肉味噌", "218K", { tag: "Signature" }),
          d("Pizza Bông bí & Cá cơm Anchovy", "Pizza Zucchini Flower & Anchovy", "かぼちゃの花とアンチョビ", "215K"),
          d("Pizza Xoài & Phô mai Burrata", "Pizza Mango & Burrata", "マンゴーとブッラータ", "279K", { tag: "Chef's Pick" }),
          d("Pizza Hạt dẻ & Hồng sấy Nhật", "Pizza Chestnut & Dried Persimmon", "栗と干し柿", "249K"),
        ],
      },
      {
        title: { vi: "Risotto • Cơm Đút Lò Doria • Paella", en: "Risotto, Doria & Paella", jp: "リゾット・ドリア・パエリア" },
        items: [
          d("Cơm Risotto ba chỉ xông khói & phô mai", "Risotto Bacon & Cheese", "ベーコンとチーズのリゾット", "168K"),
          d("Cơm Risotto thịt nai & cà chua tươi", "Risotto Venison Belly & Tomato", "鹿ばら肉とフレッシュトマトのリゾット", "189K"),
          d("Cơm Risotto cua sốt kem cà chua", "Risotto Crab & Tomato Cream", "カニのトマトクリームリゾット", "218K"),
          d("Cơm Risotto hàu sữa & sò Akoya kiểu Nhật", "Japanese Risotto Baby Oyster & Akoya Clam", "小粒牡蠣とアコヤ貝の和風リゾット", "179K"),
          d("Cơm đút lò gân bò sốt Demi-glace (Doria)", "Doria Beef Tendon & Demi-Glace", "牛すじ肉のデミグラスドリア", "229K"),
          d("Cơm chảo hải sản Paella", "Seafood Paella", "魚介のパエリア", "298K", { tag: "Best Seller" }),
          d("Cơm chảo mực đen Black Paella", "Squid Ink Black Paella", "イカ墨のブラックパエリア", "298K"),
        ],
      },
    ],
  },
  {
    id: "barrio-meat-seafood",
    pageLabel: "05",
    chapter: { vi: "Món Thịt Thượng Hạng & Hải Sản", en: "Prime Meat & Seafood", jp: "肉料理・魚介料理" },
    kanji: "肉",
    accent: "sumi",
    featureImage: "/images/gallery/food-wagyu-1.jpg",
    sections: [
      {
        title: { vi: "Steak & Các Món Thịt Hầm", en: "Steaks & Slow-Braised Meats", jp: "肉料理" },
        items: [
          d("Bò bằm nướng sốt Demi-Glace đặc biệt", "Special Demi-Glace Hamburg Steak", "特製デミグラスハンバーグ", "149K"),
          d("Bít tết thăn mông bò Úc (150g / 250g / 400g)", "Australian Rump Steak (150g / 250g / 400g)", "AUS産牛ランプ肉ステーキ", "269K / 369K / 569K", { tag: "Best Seller" }),
          d("Bít tết T-Bone kiểu Florence", "Florentine-Style T-Bone Steak", "フィレンツェ風Tボーンステーキ", "790K", { tag: "Signature" }),
          d("Lưỡi bò hầm mềm sốt rượu", "Slow-Braised Tender Beef Tongue Stew", "じっくり煮込んだ牛タンシチュー", "338K", { tag: "Chef's Pick" }),
          d("Bắp bò hầm vang trắng kiểu Ossobuco", "White Wine-Braised Beef Shank", "牛すね肉の白ワイン煮込み", "345K"),
          d("Lòng bò hầm cà chua đút lò phô mai", "Baked Beef Tripe in Tomato & Cheese", "牛もつのトマト煮込み", "135K"),
          d("Má bò hầm bia đen mềm tan", "Dark Beer-Braised Beef Cheek", "とろける牛ほほ肉の黒ビール煮込み", "269K"),
          d("Thịt heo đen Tây Ban Nha nướng thảo mộc", "Herb-Roasted Spanish Black Pork", "スペイン産黒豚とハーブのオーブン焼き", "178K"),
          d("Gà nướng da giòn sốt cà chua nhà làm", "Grilled Crispy Chicken with Tomato Sauce", "パリパリチキングリル", "135K"),
          d("Ức vịt nướng nhiệt thấp sốt vang đỏ Nhật", "Slow-Roasted Duck Breast Red Wine Soy Sauce", "鴨むね肉の低温ロースト", "278K"),
          d("Đùi vịt nấu chậm Confit nguyên xương", "Bone-In Duck Leg Confit", "骨付き鴨もも肉のコンフィ", "299K"),
        ],
      },
      {
        title: { vi: "Hải Sản Nướng & Súp", en: "Seafood Specialties", jp: "魚介料理" },
        items: [
          d("Hàu Nhật chiên giòn", "Japanese Fried Oysters", "日本産牡蠣フライ", "215K"),
          d("Cá mòi nướng vụn bánh mì thảo mộc", "Herb-Crusted Sardines with Tartar Sauce", "イワシの香草パン粉焼き", "99K"),
          d("Cá thu Nhật áp chảo sốt Genovese", "Seared Spanish Mackerel Genovese", "サワラのポワレ", "148K"),
          d("Súp hải sản Bouillabaisse đậm đà", "Seafood Bouillabaisse", "魚介の旨味たっぷりブイヤベース", "355K", { tag: "Signature" }),
          d("Vẹm xanh nướng phô mai Gratin", "Baked Mussels au Gratin", "ムール貝のグラタン", "169K"),
          d("Cá hồi áp chảo bơ sả", "Lemongrass Butter Sautéed Salmon", "サーモンのレモングラスバターソテー", "165K"),
          d("Vẹm & hàu om kem bơ", "Cream-Braised Mussels and Oysters", "ムール貝と牡蠣のバタークリーム煮込み", "159K"),
        ],
      },
    ],
  },
  {
    id: "barrio-charcuterie-ajillo",
    pageLabel: "06",
    chapter: { vi: "Ham & Cheese • Ajillo • Carpaccio • Salad", en: "Charcuterie, Ajillo, Carpaccio & Salad", jp: "生ハム・アヒージョ・カルパッチョ" },
    kanji: "酒",
    accent: "indigo",
    sections: [
      {
        title: { vi: "Ham, Salami, Phô Mai & Bruschetta", en: "Ham, Salami, Cheese & Bruschetta", jp: "生ハム・チーズ・ブルスケッタ" },
        items: [
          d("Đùi heo muối Iberico", "Cured Iberico Pork Ham", "イベリコ豚の生ハム", "179K"),
          d("Jamon Iberico × Trái cây × Phô mai Burrata", "Iberico Ham × Fruits × Burrata", "生ハム×フルーツ×ブッラータ", "258K", { tag: "Best Seller" }),
          d("Khay 4 loại Salami tuyển chọn", "4-Selection Salami Platter", "厳選サラミ4種の盛り合わせ", "148K"),
          d("Đĩa 4 loại Phô mai trong ngày", "4 Kinds of Today's Cheese", "本日のチーズ4種プレート", "245K"),
          d("Bruschetta cá hồi xông khói & Mascarpone", "Smoked Salmon & Mascarpone Bruschetta", "スモークサーモンとマスカルポーネのブルスケッタ", "115K"),
          d("Bruschetta cà chua Tây Ban Nha & Burrata", "Spanish Tomato & Burrata Bruschetta", "スペイン風トマトとブッラータのブルスケッタ", "148K"),
          d("Bruschetta Jamon Iberico, hồng sấy & phô mai", "Iberico Ham, Dried Persimmon & Cheese Bruschetta", "生ハムと干し柿とチーズのブルスケッタ", "148K"),
        ],
      },
      {
        title: { vi: "Chảo Dầu Tỏi Nóng Ajillo", en: "Sizzling Garlic Oil Ajillo", jp: "アヒージョ" },
        items: [
          d("Ajillo Hải sản tổng hợp", "Seafood Ajillo", "海鮮アヒージョ", "245K", { tag: "Signature" }),
          d("Ajillo Tôm / Bạch tuộc sữa / Mực", "Shrimp / Baby Octopus / Squid Ajillo", "海老・飯蛸・烏賊アヒージョ", "125K – 135K"),
          d("Ajillo Sò điệp Nhật", "Scallop Ajillo", "帆立アヒージョ", "215K"),
          d("Ajillo Cá mòi / Nấm / Mề gà", "Sardine / Mushroom / Gizzard Ajillo", "鰯・マッシュルーム・砂肝アヒージョ", "98K – 119K"),
        ],
      },
      {
        title: { vi: "Carpaccio • Salad & Soup", en: "Carpaccio, Salad & Soup", jp: "カルパッチョ・サラダ・スープ" },
        items: [
          d("Hàu sống Nhật sốt Ponzu (2 con)", "Fresh Japanese Oysters with Ponzu (2 pcs)", "日本産生牡蠣 ポン酢添え", "148K"),
          d("Carpaccio bò Wagyu sốt dầu giấm Nhật", "Wagyu Beef Carpaccio Japanese Vinaigrette", "和牛カルパッチョ", "269K", { tag: "Chef's Pick" }),
          d("Carpaccio cá mú / cá hồi / cá ngừ khò", "Grouper / Salmon / Seared Bonito Carpaccio", "クエ・サーモン・炙りカツオのカルパッチョ", "148K – 178K"),
          d("Bò Wagyu nướng tái cải xoong sốt tiêu Sansho", "Wagyu Roast Beef with Watercress & Ponzu", "和牛ローストビーフとクレソン", "249K"),
          d("Salad rau củ sắc màu / Tôm bơ / Sò & Burrata / Caesar", "Colorful Veggie / Shrimp Avocado / Burrata / Caesar Salad", "各種サラダ", "99K – 169K"),
          d("Salad thăn bò sốt giấm Sherry", "Sherry Vinegar-Marinated Beef Rump Salad", "牛ランプ肉のシェリーヴィネガーサラダ", "248K"),
          d("Súp xúc xích Pot-au-Feu / Minestrone / Súp gà trứng", "Pot-au-Feu / Minestrone / Chicken Egg Soup", "各種スープ", "78K – 98K"),
        ],
      },
    ],
  },
];

/* ============================================================================
   2. MIYA SUSHI (Shared by Miya Nguyễn Trãi & Miya Huỳnh Mẫn Đạt)
   ============================================================================ */
const MIYA_PAGES: FlipbookPage[] = [
  {
    id: "miya-sashimi",
    pageLabel: "01",
    chapter: { vi: "Sashimi Tươi Sống & Thập Cẩm", en: "Fresh Sashimi & Platters", jp: "刺身・盛り合わせ" },
    kanji: "刺身",
    accent: "sumi",
    featureImage: "/images/gallery/food-sushi-1.jpg",
    sections: [
      {
        title: { vi: "Sashimi Thập Cẩm (Moriawase)", en: "Mixed Sashimi Platters", jp: "刺し身盛り合わせ" },
        items: [
          d("Sashimi Thập Cẩm C", "Mixed Sashimi C", "刺し身盛り合わせ C", "515K", { code: "SS11", tag: "Best Seller" }),
          d("Sashimi Thập Cẩm F", "Mixed Sashimi F", "刺し身盛り合わせ F", "685K", { code: "SS18", tag: "Best Seller" }),
          d("Sashimi Thập Cẩm A / B / D", "Mixed Sashimi A / B / D", "刺し身盛り合わせ A・B・D", "545K – 575K", { code: "SS9/10/13" }),
          d("Sashimi Thập Cẩm E (Thượng hạng)", "Mixed Sashimi E (Grand)", "刺し身盛り合わせ E", "785K", { code: "SS14", tag: "Signature" }),
          d("Sashimi Thập Cẩm N1 / N2", "Mixed Sashimi N1 / N2", "刺し身盛り合わせ N1・N2", "365K / 385K", { code: "SSN1/2" }),
        ],
      },
      {
        title: { vi: "Sashimi Từng Loại (Cá Hồi • Cá Ngừ Nhật • Hải Sản)", en: "A La Carte Sashimi", jp: "単品刺身" },
        items: [
          d("Cá hồi sống / Lườn cá hồi / Bụng cá hồi cay", "Salmon / Salmon Belly / Spicy Belly", "サーモン・ハラス刺身", "185K / 225K / 240K", { code: "SS1/5/19" }),
          d("Cá ngừ sống / Cá ngừ tái kiểu Nhật", "Tuna / Broiled Tuna Sashimi", "マグロ・炙りマグロ刺身", "155K / 175K", { code: "SS2/15" }),
          d("Cá ngừ vây xanh Nhật (Akami / Ootoro / Chuutoro)", "Japanese Bluefin Tuna (Akami / Ootoro / Chuutoro)", "黒マグロ（赤身・大トロ・中トロ）", "475K / 355K / 585K", { code: "SS29/33/30", tag: "Chef's Pick" }),
          d("Cá Tai (Cá Hạnh Phúc) / Cá Cam / Cá Bóng Mú", "Sea Bream / Yellowtail / Grouper", "タイ・ブリ・ハタ刺身", "225K / 180K / 150K", { code: "SS3/31/32" }),
          d("Cá trích ép trứng / Trứng cá hồi Ikura / Trứng cá chuồn", "Herring Roe / Salmon Roe / Tobiko", "子持ちニシン・いくら・とびこ", "125K / 225K / 60K", { code: "SS4/12/25" }),
          d("Sò điệp Nhật / Sò đỏ Hokki / Sò lông / Bạch tuộc / Mực", "Scallop / Surf Clam / Red Clam / Octopus / Squid", "ホタテ・ホッキ貝・赤貝・タコ・イカ", "95K – 150K"),
          d("Hàu Nhật sống / Hàu Pháp sốt Ponzu", "Japanese Oyster / French Oyster Ponzu", "生牡蠣・ポン酢ソース", "150K / 175K", { code: "SS24/34" }),
          d("Tôm ngọt Nhật Bản Amaebi", "Japanese Sweet Shrimp (Amaebi)", "甘エビ刺身", "475K", { code: "SS35" }),
          d("Sò điệp Carpaccio Yuzu / Cá hồi & Cá mú Carpaccio", "Scallop Yuzu / Salmon & Grouper Carpaccio", "ホタテゆず・サーモンハタ カルパッチョ", "115K / 240K", { code: "SS21/20" }),
        ],
      },
    ],
  },
  {
    id: "miya-sushi-nigiri",
    pageLabel: "02",
    chapter: { vi: "Sushi Nigiri • Gunkan • Thập Cẩm", en: "Nigiri, Gunkan & Sushi Sets", jp: "にぎり・軍艦・盛り合わせ" },
    kanji: "寿司",
    accent: "washi",
    sections: [
      {
        title: { vi: "Sushi Thập Cẩm (Moriawase)", en: "Mixed Sushi Sets", jp: "寿司盛り合わせ" },
        items: [
          d("Sushi Thập Cẩm A", "Mixed Sushi A", "寿司セット A", "745K", { code: "S60", tag: "Best Seller" }),
          d("Sushi Thập Cẩm B / E", "Mixed Sushi B / E", "寿司セット B・E", "495K / 490K", { code: "S61/64", tag: "Best Seller" }),
          d("Sushi Thập Cẩm F / D / C", "Mixed Sushi F / D / C", "寿司盛り合わせ F・D・C", "365K / 345K / 265K", { code: "S65/63/62" }),
        ],
      },
      {
        title: { vi: "Nigiri Đặc Biệt & 1 Viên (Tùy chọn Khè tái / Mentaiko / Phô mai)", en: "Signature & Single Nigiri", jp: "にぎり" },
        items: [
          d("3 Loại Cá Ngừ Nhật (Ootoro / Chuutoro / Akami)", "Bluefin Tuna 3 Kinds", "本マグロ3種にぎり", "105K / 90K / 80K", { code: "S103", tag: "Best Seller" }),
          d("Cá ngừ Nhật thập cẩm / Cá bơn Nigiri 4 vị", "Mixed Japanese Tuna / Flounder 4 Sauces", "マグロ盛・ヒラメ四種", "225K / 189K", { code: "S100/68" }),
          d("Tôm ngọt Nhật / Nhím biển Uni / Lươn Nhật", "Sweet Shrimp / Sea Urchin / Eel", "甘エビ・ウニ・ウナギ", "240K / 115K / 65K", { code: "S108/84/49" }),
          d("Nigiri 1 viên: Cá hồi / Bụng cá hồi / Sò điệp / Cá Tai", "1pc: Salmon / Belly / Scallop / Sea Bream", "サーモン・ホタテ・タイ（1貫）", "32K – 37K"),
          d("Nigiri 1 viên: Tôm / Cá ngừ / Cá mú / Cá cam / Cá kiếm", "1pc: Shrimp / Tuna / Grouper / Yellowtail / Swordfish", "エビ・マグロ・ハタ・ハマチ（1貫）", "25K – 28K"),
          d("Nigiri Sò lông / Sò đỏ / Bạch tuộc / Cá trích ép trứng / Bò nướng", "Red Clam / Surf Clam / Octopus / Herring Roe / Beef", "赤貝・ホッキ・タコ・牛肉にぎり", "45K – 55K"),
        ],
      },
      {
        title: { vi: "Sushi Gunkan (Quân Hạm)", en: "Gunkan Sushi", jp: "軍艦" },
        items: [
          d("Gunkan Trứng cá hồi Ikura / Hải sản", "Salmon Roe / Seafood Gunkan", "いくら・海鮮軍艦", "105K / 65K", { code: "S42/77" }),
          d("Gunkan Cá hồi bơ / Cá ngừ bơ / Cá cam / Bụng cá ngừ củ cải", "Salmon Avocado / Tuna Avocado / Yellowtail / Torotaku", "アボカドサーモン・ブリ・マグロたくあん", "50K – 60K"),
          d("Gunkan Cá hồi cay / Cá ngừ cay / Trứng cá chuồn / Trứng tôm", "Spicy Salmon / Spicy Tuna / Tobiko / Ebiko", "ピリ辛サーモン・とびこ・えびこ", "50K – 55K"),
        ],
      },
    ],
  },
  {
    id: "miya-maki",
    pageLabel: "03",
    chapter: { vi: "Sushi Cuộn Maki & Cơm Cuộn Đặc Chế", en: "Signature Maki & Sushi Rolls", jp: "巻物・創作ロール" },
    kanji: "巻物",
    accent: "crimson",
    sections: [
      {
        title: { vi: "Best Seller & Signature Rolls", en: "Best Seller & Signature Rolls", jp: "人気創作ロール" },
        items: [
          d("Cơm cuộn Cá hồi & Lươn Nhật", "Salmon & Eel Roll", "サーモン＆ウナギロール", "280K", { code: "S13", tag: "Best Seller" }),
          d("Cá hồi tái sốt Mentaiko & Cá bào", "Seared Salmon Mentaiko & Bonito", "炙りサーモンめんたい", "210K", { code: "S69", tag: "Best Seller" }),
          d("Sò điệp cuộn cá hồi bơ tái Mentaiko", "Aburi Scallop & Salmon Avocado Roll", "ホタテとサーモンのめんたいロール", "180K", { code: "S95", tag: "Best Seller" }),
          d("Cơm cá hồi cuộn tôm chiên & trứng cá hồi", "Fried Shrimp with Salmon & Ikura Roll", "いくらサーモン＆エビフライロール", "180K", { code: "S70", tag: "Best Seller" }),
          d("Cơm cuộn Miya đặc biệt", "Miya Signature Roll", "宮寿し巻き", "170K", { code: "S66", tag: "Signature" }),
          d("Sushi cuộn kiểu Philadelphia", "Philadelphia Roll", "フィラデルフィアロール", "165K", { code: "S4", tag: "Best Seller" }),
          d("Sushi bò nướng phô mai cuộn thập cẩm", "Mixed Grilled Beef Cheese Roll", "焼肉チーズロール", "150K", { code: "S96", tag: "Best Seller" }),
          d("Sushi cua lột chiên giòn", "Fried Soft-Shell Crab Roll", "揚げカニロール", "145K", { code: "S88", tag: "Best Seller" }),
          d("Cơm cuộn Hải sản", "Seafood Roll", "海鮮巻き", "105K", { code: "S9", tag: "Best Seller" }),
          d("Cơm cuộn Gà nướng sốt Teriyaki / Da cá hồi chiên giòn", "Teriyaki Chicken / Crispy Salmon Skin Roll", "照り焼きチキン・サーモン皮ロール", "75K / 70K", { code: "S75/31", tag: "Best Seller" }),
        ],
      },
      {
        title: { vi: "Maki Truyền Thống & Phô Mai", en: "Classic & Cheese Maki", jp: "定番巻物" },
        items: [
          d("Lươn nướng cuộn thập cẩm / Bơ cuộn lươn nướng", "Grilled Eel / Avocado Eel Roll", "焼きウナギ・アボカドウナギ巻き", "235K / 175K", { code: "S78/73" }),
          d("Cá hồi cuộn phô mai / Cá cam thập cẩm / Cá hồi xoài", "Salmon Cream Cheese / Yellowtail / Salmon Mango", "サーモンチーズ・ブリ・マンゴーロール", "165K – 180K"),
          d("Cơm cuộn cá hồi bơ / Cá hồi phô mai / Tôm Tempura", "Salmon Avocado / Salmon Cheese / Ebi Tempura", "サーモンアボカド・エビ天ロール", "90K – 115K"),
          d("Cơm cuộn cá hồi / Cá ngừ / Bụng cá ngừ hành lá / Lươn", "Salmon / Tuna / Negitoro / Eel Maki", "サーモン・鉄火・ネギトロ・ウナギ巻き", "65K – 95K"),
          d("Cơm cuộn bơ / Rau củ / Trứng (Món Chay)", "Avocado / Vegetable / Tamago Roll (Vegetarian)", "アボカド・野菜・タマゴ巻き", "35K – 45K"),
        ],
      },
    ],
  },
  {
    id: "miya-bbq-noodles",
    pageLabel: "04",
    chapter: { vi: "BBQ Nướng • Ramen • Udon • Soba • Bánh Xèo", en: "Japanese BBQ, Noodles & Okonomiyaki", jp: "焼肉BBQ・麺類・お好み焼き" },
    kanji: "焼麺",
    accent: "sumi",
    featureImage: "/images/gallery/food-ramen-1.jpg",
    sections: [
      {
        title: { vi: "BBQ Nướng Kiểu Nhật", en: "Japanese BBQ & Gratin", jp: "バーベキュー" },
        items: [
          d("Mai cua sốt kem đút lò (1 con)", "Crab Shell Gratin (1 pc)", "カニグラタン", "175K", { code: "B5", tag: "Best Seller" }),
          d("Lươn Nhật nướng sốt Kabayaki", "Grilled Eel (Unagi Kabayaki)", "うなぎのかば焼き", "235K", { code: "B2" }),
          d("Cá hồi nướng sốt / Đầu cá hồi nướng", "Grilled Salmon / Salmon Head", "焼きサーモン・カマ焼き", "175K / 140K", { code: "B9/B8" }),
          d("Hàu Nhật nướng phô mai / Sò điệp sốt kem / Mentaiko", "Cheese Oyster / Scallop Gratin / Mentaiko Scallop", "カキチーズ・ホタテグラタン", "145K / 105K", { code: "B17/B6/B14" }),
          d("Ba rọi bò nướng sốt / Ba rọi heo nướng sốt", "Short Plate Beef / Pork Belly BBQ", "牛焼肉・豚焼肉", "90K / 80K", { code: "B4/B7" }),
          d("Cá Saba nướng / Cá Sanma nướng muối / Tôm nướng phô mai", "Grilled Mackerel / Sanma / Cheese Shrimp", "サバ塩焼き・サンマ・エビチーズ", "80K – 105K"),
        ],
      },
      {
        title: { vi: "Ramen • Udon • Soba & Bánh Xèo Okonomiyaki", en: "Ramen, Udon, Soba & Okonomiyaki", jp: "ラーメン・うどん・そば・お好み焼き" },
        items: [
          d("Mì Ramen Tonkotsu Collagen / Shoyu / Miso", "Tonkotsu / Shoyu / Miso Ramen", "豚骨・醤油・味噌ラーメン", "150K", { code: "R2/R1/R3", tag: "Signature" }),
          d("Mì Udon gân bò / Udon hải sản cay / Udon lạnh Tempura", "Beef Tendon / Spicy Seafood / Cold Tempura Udon", "牛すじ・ピリ辛海鮮・天ざるうどん", "135K / 165K / 195K", { code: "U2/U11/U1", tag: "Best Seller" }),
          d("Mì Udon Nabeyaki (Gà / Hải sản) / Udon xào nấm", "Nabeyaki Udon / Stir-Fried Mushroom Udon", "鍋焼き・きのこ焼きうどん", "105K – 155K"),
          d("Mì Soba trà xanh lạnh / Soba lạnh Tempura / Soba xào lườn ngỗng", "Cold Cha-Soba / Cold Tempura Soba / Duck Soba", "茶そば・天ざる・鴨焼きそば", "95K / 195K / 140K", { code: "N2/N1/N4" }),
          d("Bánh xèo Nhật Okonomiyaki (Heo / Hải sản / Thập cẩm)", "Japanese Okonomiyaki (+Cheese 20K)", "お好み焼き（豚・海鮮・ミックス）", "115K – 125K", { code: "JP1-3" }),
        ],
      },
    ],
  },
  {
    id: "miya-donburi-sets",
    pageLabel: "05",
    chapter: { vi: "Cơm Tô Donburi • Cơm Phần Teishoku • Salad • Món Kèm", en: "Donburi, Set Meals, Salads & Sides", jp: "丼物・定食・サラダ・一品" },
    kanji: "定食",
    accent: "washi",
    sections: [
      {
        title: { vi: "Cơm Tô Donburi (Kèm Salad & Súp)", en: "Donburi Bowls (with Salad & Soup)", jp: "丼（サラダ・スープ付き）" },
        items: [
          d("Cơm 3 sắc hải sản (3-Color Donburi)", "Three-Color Donburi", "3色丼", "385K", { tag: "Chef's Pick" }),
          d("Cơm Nhím biển Uni / Cơm 2 sắc / Cơm Lươn trứng", "Sea Urchin / 2-Color / Unatama Donburi", "ウニ丼・2色丼・ウナ玉丼", "345K"),
          d("Cơm Tôm chiên cuộn thịt heo / Cơm Tempura hải sản", "Pork-Wrapped Ebi Fry / Seafood Tempura Don", "肉巻きエビフライ丼・海鮮天丼", "245K / 185K", { tag: "Signature" }),
          d("Cơm Lưỡi bò hành muối / Cơm Sườn heo hành muối / Oyakodon", "Beef Tongue / Pork Rib / Chicken & Egg Don", "ネギ塩牛タン・豚カルビ・親子丼", "165K / 125K / 110K"),
          d("Cơm Bò Nhật Gyudon / Katsudon / Cơm Cà ri Nhật", "Gyudon / Katsudon / Japanese Curry Rice", "牛丼・カツ丼・カレーライス", "105K – 180K"),
        ],
      },
      {
        title: { vi: "Cơm Phần Teishoku & Món Kèm / Salad", en: "Teishoku Set Meals, Salads & Sides", jp: "定食・サラダ・サイドメニュー" },
        items: [
          d("Cơm phần Tonkatsu / Gà Karaage / Bò nướng BBQ / Cá Saba", "Tonkatsu / Karaage / Beef BBQ / Saba Set Meal", "とんかつ・唐揚げ・焼肉・サバ定食", "120K – 145K"),
          d("Trứng hấp hải sản Chawanmushi / Trứng cá hồi Ikura", "Seafood / Ikura Chawanmushi", "海鮮・いくら茶碗蒸し", "45K / 95K", { code: "O15", tag: "Best Seller" }),
          d("Tempura thập cẩm / Hàu chiên giòn / Cua lột Tempura / Gà Karaage", "Mixed Tempura / Fried Oysters / Soft-Shell Crab / Karaage", "天ぷら・カキフライ・からあげ", "60K – 225K"),
          d("Salad Cá hồi sống / Hải sản / Lươn Nhật / Lườn ngỗng / Rong nho", "Salmon / Seafood / Eel / Smoked Goose / Sea Grape Salad", "サーモン・海鮮・海ぶどうサラダ", "50K – 150K"),
        ],
      },
    ],
  },
  {
    id: "miya-drinks",
    pageLabel: "06",
    chapter: { vi: "Sake • Shochu • Tráng Miệng & Thức Uống", en: "Sake, Shochu, Desserts & Drinks", jp: "日本酒・焼酎・甘味・飲み物" },
    kanji: "銘酒",
    accent: "gold",
    featureImage: "/images/gallery/food-sake-1.jpg",
    sections: [
      {
        title: { vi: "Sake • Shochu • Whisky • Bia", en: "Sake, Shochu, Whisky & Beer", jp: "アルコール" },
        items: [
          d("Kubota Senju Ginjo (300ml)", "Kubota Senju Ginjo Sake (300ml)", "久保田千寿 吟醸酒", "575K", { tag: "Chef's Pick" }),
          d("Houjun Junmaishu (300ml) / Hokkan Kacho Fugetsu", "Houjun Junmaishu / Hokkan Sake", "瑞鷹芳醇 純米酒・北冠", "495K / 275K"),
          d("Shochu Kuro Kirishima / Iichiko Mugi (Ly / Chai)", "Kuro Kirishima / Iichiko Shochu", "黒霧島・いいちこ焼酎", "60K–85K / 840K–1.050K"),
          d("Rượu mơ Choya Umeshu / Umeshu Vảy Vàng", "Choya Umeshu / Gold Flake Umeshu", "梅酒チョーヤ・金箔梅酒", "65K–75K / 850K–890K"),
          d("Sapporo Tươi / Highball / Lemon Sour / Oolong Hai", "Draft Sapporo / Highball / Lemon Sour", "生ビール・ハイボール・レモンサワー", "65K – 95K"),
        ],
      },
      {
        title: { vi: "Trà Nhật • Nước Ép • Kem & Mochi", en: "Japanese Tea, Juices, Ice Cream & Mochi", jp: "お茶・ジュース・アイス・もち" },
        items: [
          d("Matcha Latte / Houjicha Latte / Trà Genmai", "Matcha Latte / Houjicha Latte / Genmai Tea", "抹茶・ほうじ茶ラテ・玄米茶", "55K"),
          d("Trà Oolong Đào Dâu / Trà Tắc Nho / Soda Biển Xanh", "Peach Oolong / Grape Tea / Blue Sea Soda", "ピーチウーロン・ブルーソーダ", "45K"),
          d("Kem Matcha / Kem Chanh Yuzu / Kem Trà Nướng / Mochi", "Matcha / Yuzu / Houjicha Ice Cream & Mochi", "抹茶・ゆずアイス・もち", "35K – 45K"),
        ],
      },
    ],
  },
];

/* ============================================================================
   3. RIKYU OBANZAI & OSAKE (裏宮 つまみや) — 14 Slides
   ============================================================================ */
const OBANZAI_PAGES: FlipbookPage[] = [
  {
    id: "obanzai-chef-obanzai",
    pageLabel: "01",
    chapter: { vi: "Tuyển Chọn Đầu Bếp & Obanzai Kyoto", en: "Chef's Selection & Kyoto Obanzai", jp: "シェフのおすすめ・おばんざい" },
    kanji: "惣菜",
    accent: "washi",
    featureImage: "/images/restaurants/obanzai/cover.png",
    sections: [
      {
        title: { vi: "Bộ Cơm Mini 9 Món (Chef's Selection — Thay đổi theo ngày)", en: "Nine Mini Donburi Sets (Curated Daily)", jp: "裏宮 九種丼セット" },
        items: [
          d("Bộ 9 Món RIKYU Premium", "RIKYU Premium Nine - Mini Donburi Set", "裏宮プレミアム九種丼セット", "865K", { tag: "Signature" }),
          d("Bộ 9 Món RIKYU Special", "RIKYU Special Nine - Mini Donburi Set", "裏宮スペシャル九種丼セット", "565K", { tag: "Chef's Pick" }),
          d("Bộ 9 Món RIKYU Signature", "RIKYU Signature Nine - Mini Donburi Set", "裏宮シグネチャー九種丼セット", "495K", { tag: "Best Seller" }),
        ],
      },
      {
        title: { vi: "Obanzai & Món Nhắm Truyền Thống", en: "Obanzai & Kyoto Small Plates", jp: "おばんざい・前菜" },
        items: [
          d("Khay Obanzai 3 Món", "Obanzai Trio", "おばんざい 三種盛り", "169K", { tag: "Signature" }),
          d("Khay Obanzai 5 Món", "Obanzai Platter (5 Kinds)", "おばんざい 五種盛り", "269K", { tag: "Signature" }),
          d("Trứng cuộn Dashi trứng cá hồi Ikura", "Japanese Rolled Omelette with Ikura", "いくら入りだし巻き玉子", "225K"),
          d("Tempura 5 loại / Cá hồi ngâm tương / Cá Saba kho Miso", "5-Kind Tempura / Soy-Marinated Salmon / Mackerel in Miso", "天ぷら五種・サーモン漬け・さば味噌煮", "135K – 280K"),
          d("Ốc xoắn Wasabi / Bạch tuộc Wasabi / Sò đỏ Ponzu / Nghêu hấp Miso", "Whelk Wasabi / Tako Wasabi / Hokki Ponzu / Miso Clams", "つぶ貝・たこわさび・ホッキ貝ポン酢", "58K – 75K"),
          d("Đậu nành tỏi phô mai / Cánh gà Teriyaki / Tôm nhỏ chiên giòn / Cá trứng nướng", "Garlic Cheese Edamame / Teriyaki Wings / Crispy Baby Shrimp", "ガーリック枝豆・手羽照り焼き・小海老唐揚げ", "69K – 95K"),
          d("Thạch cà chua Collagen / Dưa leo ngâm chua ngọt lạnh", "Tomato Collagen Jelly / Chilled Sweet-Sour Cucumber", "トマトコラーゲンゼリー・冷製きゅうり", "35K / 45K"),
        ],
      },
    ],
  },
  {
    id: "obanzai-alacarte-sashimi",
    pageLabel: "02",
    chapter: { vi: "Cơm Đá Nóng • A La Carte & Sashimi", en: "Stone Pot Rice, A La Carte & Sashimi", jp: "石焼飯・アラカルト・刺身" },
    kanji: "石焼",
    accent: "sumi",
    featureImage: "/images/restaurants/obanzai/food-1.jpg",
    sections: [
      {
        title: { vi: "Cơm Đá Nóng & Món Nóng Đặc Sắc", en: "Stone Pot Rice & Hot Specialties", jp: "石焼飯・アラカルト" },
        items: [
          d("Cơm đá nóng Cá Tai Nhật / Cơm đá nóng Gà", "Hot Stone Sea Bream Rice / Chicken Rice", "鯛飯石焼き・鳥飯石焼き", "250K", { tag: "Signature" }),
          d("Lưỡi bò hầm sốt Demi-glace", "Beef Tongue Stew with Demi Sauce", "牛タンのデミグラスソース煮込み", "345K"),
          d("Ajillo Sò điệp / Ajillo Hải sản", "Scallop Ajillo / Seafood Ajillo", "ホタテ・シーフードのアヒージョ", "350K / 325K"),
          d("Mực & tôm nướng lửa thảo mộc Việt", "Fire-Seared Squid & Shrimp with Vietnamese Herbs", "イカとエビのベトナムハーブ炎焼き", "275K", { tag: "Chef's Pick" }),
          d("Xúc xích thịt nai áp chảo", "Pan-Seared Venison Sausage", "鹿肉ソーセージのソテー", "250K"),
          d("Lòng bò 3 loại nướng chảo gang Teppan", "Teppan Grilled Beef Offal Trio / with Onion", "牛ホルモン鉄板焼き", "185K"),
        ],
      },
      {
        title: { vi: "Set Sashimi Tuyển Chọn", en: "Sashimi Sets", jp: "刺身セット" },
        items: [
          d("Sashimi Thập Cẩm Thượng Hạng", "Premium Assorted Sashimi", "特選刺身盛り合わせ", "980K", { tag: "Signature" }),
          d("Sashimi Thập Cẩm Rikyu", "Assorted Sashimi", "刺身盛り合わせ", "568K"),
          d("Sashimi Mực nguyên con & Râu mực Tempura", "Squid Sashimi & Tempura Tentacles", "イカ刺しとゲソ天ぷら", "395K"),
          d("Sashimi Tôm ngọt Nhật Bản Amaebi", "Sweet Shrimp Sashimi", "甘海老", "285K"),
        ],
      },
    ],
  },
  {
    id: "obanzai-sushi-tacos",
    pageLabel: "03",
    chapter: { vi: "Nigiri • Tacos Sushi Độc Đáo & Sushi Roll", en: "Nigiri, Tacos Sushi & Rolls", jp: "寿司・タコス寿司・巻物" },
    kanji: "握り",
    accent: "crimson",
    sections: [
      {
        title: { vi: "Tacos Sushi (Độc quyền Rikyu Obanzai)", en: "Signature Tacos Sushi", jp: "タコス寿司" },
        items: [
          d("Taco Nhím biển Uni & Cá ngừ thượng hạng", "Premium Uni & Tuna Taco", "ウニとマグロの贅沢タコス", "105K", { tag: "Signature" }),
          d("Taco Lươn Nhật sáng tạo bởi bếp trưởng", "Eel Taco Chef's Creation", "うなぎのタコス・本日仕立て", "75K", { tag: "Chef's Pick" }),
          d("Taco Cá hồi cay / Taco Bạch tuộc", "Spicy Salmon / Octopus Sushi Tacos", "スパイシーサーモン・タコのタコス寿司", "45K"),
          d("Taco Cá thịt trắng muối ớt xanh Việt Nam", "White Fish Taco & Green Chili Salt", "白身魚タコス青唐辛子塩添え", "35K"),
        ],
      },
      {
        title: { vi: "Nigiri Cá Ngừ Nhật • Bò Wagyu • Gunkan", en: "Bluefin Tuna, Wagyu Nigiri & Gunkan", jp: "本マグロ・和牛・軍艦" },
        items: [
          d("Set 3 loại Cá ngừ Nhật (Ootoro • Chuutoro • Akami)", "Bluefin Tuna 3 Kinds Set", "本マグロ三種盛り", "195K", { tag: "Best Seller" }),
          d("Wagyu Oban Sushi / Wagyu & Nhím biển Uni / Wagyu xông khói", "Wagyu Oban / Wagyu & Uni / Smoked Beef Sushi", "和牛大判・和牛とウニ・和牛にぎり", "235K / 95K / 55K"),
          d("Cá thịt trắng theo ngày (Chẽm, Mú, Đục, Nục, Chim, Saba)", "Daily White Fish Nigiri", "白身各種（スズキ・クエ・真鯛・ハマチ）", "20K – 55K"),
          d("Gunkan: Nhím biển Uni / Trứng cá hồi Ikura / Negitoro", "Uni / Ikura / Negitoro Gunkan", "ウニ・いくら・ネギトロ軍艦", "120K / 70K / 45K"),
        ],
      },
      {
        title: { vi: "Sushi Cuộn & Set Sushi", en: "Sushi Rolls & Assorted Sets", jp: "巻物・寿司セット" },
        items: [
          d("Cuộn Sò điệp & Cá hồi bơ tái / Cá hồi Ikura tôm chiên", "Seared Scallop Salmon / Salmon Ikura Ebi Roll", "炙りホタテサーモン・サーモンいくら海老ロール", "315K / 295K"),
          d("Cuộn Cá hồi tái Mentaiko / Bụng cá ngừ củ cải / Bò phô mai", "Seared Salmon Mentai / Torotaku / Beef Cheese Roll", "炙りサーモン明太・トロタク・炙り牛肉チーズ", "165K – 225K"),
          d("Set Sushi A / Set Sushi B", "Assorted Sushi A / B", "寿司盛り合わせ A・B", "395K / 215K"),
        ],
      },
    ],
  },
  {
    id: "obanzai-sets-sake",
    pageLabel: "04",
    chapter: { vi: "Set Cơm Trưa/Tối • Bộ Sưu Tập Sake & Whisky", en: "Set Meals, Sake & Japanese Whisky", jp: "定食・厳選日本酒・ウイスキー" },
    kanji: "銘酒",
    accent: "gold",
    featureImage: "/images/gallery/food-sake-1.jpg",
    sections: [
      {
        title: { vi: "Set Ăn & Cơm Mini", en: "Set Meals & Mini Donburi", jp: "定食・ミニ丼" },
        items: [
          d("Set Cơm Lươn Nhật Unadon", "Eel Rice Bowl Set", "うなぎ丼セット", "395K", { tag: "Must Try" }),
          d("Set Cơm Hải sản / Set 10 miếng Sushi / Set 6 miếng Sushi", "Seafood Bowl / 10-pc Sushi / 6-pc Sushi Set", "海鮮丼・10貫・6貫寿司セット", "435K / 345K / 225K"),
          d("Set Obanzai Gia Đình A / B", "Japanese Home-Style Obanzai Set A / B", "おばんざい定食 A・B", "228K / 198K", { tag: "Signature" }),
          d("Cơm Mini (Lươn cá hồi / Chirashi / Bò / Katsudon / Oyakodon)", "Mini Bowls (Eel Salmon / Chirashi / Beef / Katsu / Oyako)", "ミニ丼各種", "45K – 145K"),
        ],
      },
      {
        title: { vi: "Sake Thượng Hạng • Whisky Nhật • Matcha", en: "Artisan Sake, Whisky & Matcha Bar", jp: "日本酒・ウイスキー・抹茶" },
        items: [
          d("Dassai 23 (Chai) / Dassai 45 (60ml / 180ml)", "Dassai 23 / Dassai 45 Sake", "獺祭23・獺祭45", "4.200K / 98K–295K", { tag: "Signature" }),
          d("Kokuryu Ginjo / Kubota / Kid / Jokigen / Mizutoriki", "Kokuryu / Kubota / Kid / Jokigen Junmai Daiginjo", "黒龍・久保田・紀土・上喜元・水鳥記", "750K – 2.450K"),
          d("Whisky Nhật: Hibiki / Yamazaki / Hakushu / Suntory Kaku", "Hibiki / Yamazaki / Hakushu / Suntory Whisky", "響・山崎・白州・角ウイスキー", "85K–285K / Ly"),
          d("Rượu mơ Hyakunen / Aragoshi Yuzu / Aragoshi Momo", "Hyakunen Umeshu / Aragoshi Yuzu & Peach", "百年梅酒・あらごしゆず・桃", "65K – 98K / Ly"),
          d("Matcha Bar (Matcha Dừa / Kem Muối / Dâu / Xoài / Latte)", "Matcha Bar (Coconut / Salted Cream / Strawberry / Mango)", "特製抹茶ドリンク各種", "55K"),
        ],
      },
    ],
  },
];

/* ============================================================================
   4. RIKYU HCM (15A Lê Thánh Tôn) — 35 Slides
   ============================================================================ */
const RIKYU_15A_PAGES: FlipbookPage[] = [
  {
    id: "rikyu-otsumami",
    pageLabel: "01",
    chapter: { vi: "Otsumami (Món Nhắm Izakaya Tuyển Chọn)", en: "Otsumami & Izakaya Small Plates", jp: "おつまみ" },
    kanji: "肴",
    accent: "sumi",
    featureImage: "/images/restaurants/rikyu/cover.jpg",
    sections: [
      {
        title: { vi: "Khai Vị Lạnh & Hải Sản Sống", en: "Chilled & Raw Delicacies", jp: "冷菜・珍味" },
        items: [
          d("Trứng cá tuyết cay muối khô Karasumi / Gan cá chày Ankimo", "Salted Spicy Cod Roe / Monkfish Liver", "明太カラスミ・あん肝", "125K / 79K", { tag: "Chef's Pick" }),
          d("Cá cam sốt mè Goma Kanpachi / Cá ngừ khò Ponzu / Cá Saba giấm", "Amberjack Sesame / Seared Bonito Ponzu / Shime Saba", "ごまカンパチ・カツオたたき・〆さば", "155K / 149K / 99K"),
          d("Cá nục bằm kiểu ngư dân Namero / Tartare cá ngừ củ cải tím", "Horse Mackerel Namero / Tuna Shiba-zuke Tartare", "漁師風アジなめろう・マグロタルタル", "95K / 75K"),
          d("Củ cải xông khói phô mai kem / Bạch tuộc Wasabi / Rong nho", "Smoked Daikon Cream Cheese / Tako Wasabi / Sea Grapes", "いぶりがっこクリームチーズ・タコわさび", "50K – 69K"),
        ],
      },
      {
        title: { vi: "Món Nóng Izakaya & Hầm", en: "Warm Izakaya Classics", jp: "温菜・煮物" },
        items: [
          d("Hàu nướng Miso tảo bẹ Kombu", "Grilled Oysters with Miso & Kombu", "牡蠣の味噌昆布焼き", "225K", { tag: "Signature" }),
          d("Bò Wagyu nướng tái Roast Beef", "Wagyu Roast Beef", "和牛ローストビーフ", "195K", { tag: "Best Seller" }),
          d("Sò điệp nướng bơ tương / Mentaiko / Sò điệp chiên Tartar", "Grilled Scallop Butter Soy / Fried Scallop Tartar", "焼きホタテ・ホタテフライ", "170K"),
          d("Mai cua Gratin / Sò điệp Gratin / Chả hải sản Tsukune", "Crab Gratin / Scallop Gratin / Seafood Tsukune", "カニグラタン・海鮮つくね", "85K – 145K"),
          d("Trứng cuộn Dashi / Trứng cuộn Mentaiko / Lưỡi bò hành muối", "Dashi Tamago / Mentaiko Tamago / Salted Beef Tongue", "だし巻き卵・明太だし巻き・ネギ塩牛タン", "65K – 120K"),
          d("Cá mú kho kiểu Nhật / Cá Saba kho / Gà Karaage / Há cảo hải sản", "Stewed Grouper / Stewed Saba / Karaage / Seafood Shumai", "クエ煮付け・サバ煮付け・唐揚げ・焼売", "45K – 120K"),
        ],
      },
    ],
  },
  {
    id: "rikyu-sashimi-sushi",
    pageLabel: "02",
    chapter: { vi: "Sashimi Omakase • Nigiri & Cuộn Rikyu", en: "Omakase Sashimi, Nigiri & Signature Rolls", jp: "刺身・にぎり・巻物" },
    kanji: "刺身",
    accent: "washi",
    featureImage: "/images/gallery/food-sushi-1.jpg",
    sections: [
      {
        title: { vi: "Sashimi Omakase & Từng Loại", en: "Omakase & Single Sashimi", jp: "刺身盛り合わせ・単品" },
        items: [
          d("Bộ 3 Cá Ngừ Vây Xanh Nhật Bản", "Assorted Japanese Bluefin Tuna Trio", "本鮪3種盛り", "695K", { tag: "Signature" }),
          d("Omakase 5 Loại (Có Cá Ngừ Nhật) / Omakase 9 Loại", "Omakase 5-Kind (incl. Bluefin) / 9-Kind Sashimi", "おまかせ5種・9種盛り", "495K", { tag: "Best Seller" }),
          d("Omakase 3 Loại / Sashimi 1 người", "Omakase Trio / Single Serving Sashimi", "おまかせ3種・一人用盛り", "295K / 285K"),
          d("Mực nguyên con trình bày đặc biệt / Tôm ngọt Amaebi", "Premium Whole Squid / Sweet Shrimp Sashimi", "特選イカの姿造り・甘エビ", "395K / 390K"),
          d("Cá hồi / Cá Tai / Cá Cam / Hàu Hyogo / Cá mú ủ tảo Kombu", "Salmon / Sea Bream / Yellowtail / Hyogo Oysters / Kombu Grouper", "サーモン・タイ・ハマチ・生牡蠣・クエ昆布締め", "125K – 185K"),
        ],
      },
      {
        title: { vi: "Sushi Thập Cẩm • Nigiri • Rikyu Gout Roll", en: "Assorted Sushi, Nigiri & Signature Rolls", jp: "すし・巻物" },
        items: [
          d("Cuộn Rikyu 'Thượng Hạng' (Ikura • Uni • Ootoro • Wagyu)", "Rikyu Gout Roll (Ikura, Uni, Ootoro, Wagyu)", "Rikyu痛風巻き", "399K", { tag: "Signature" }),
          d("Set Sushi & Gunkan B / A / Set Sushi-Sashimi-Otsumami", "Assorted Sushi B / A / Combo", "にぎり軍艦盛 B・A・おつまみ盛", "599K / 350K / 450K"),
          d("Nigiri Cá ngừ Nhật (Ootoro / Chuutoro / Akami)", "Bluefin Tuna Nigiri (Ootoro / Chuutoro / Akami)", "本鮪（大トロ・中トロ・赤身）", "85K / 75K / 65K"),
          d("Nigiri Bò Wagyu Yukke / Bò Wagyu Roast Beef", "Wagyu Yukke / Wagyu Roast Beef Nigiri", "和牛ユッケ・和牛ローストビーフ握り", "159K"),
          d("Cuộn Lươn cá hồi / Cá hồi bơ tái Mentaiko / Bò bơ phô mai", "Eel Salmon / Aburi Salmon Mentai / Beef Avocado Cheese Roll", "鰻サーモン・炙りサーモン明太・牛肉チーズロール", "174K – 234K"),
        ],
      },
    ],
  },
  {
    id: "rikyu-grill-tempura-hotpot",
    pageLabel: "03",
    chapter: { vi: "Cá Nướng • Tempura • Teppanyaki & Lẩu Shabu", en: "Grilled Fish, Tempura, Teppanyaki & Shabu-Shabu", jp: "焼き物・天ぷら・鉄板焼き・鍋" },
    kanji: "鉄板",
    accent: "crimson",
    sections: [
      {
        title: { vi: "Cá Nướng & Tempura Thủ Công", en: "Charcoal-Grilled Fish & Tempura", jp: "焼き魚・天ぷら" },
        items: [
          d("Cá hồi nướng sốt Mentaiko / Cổ cá Cam nướng muối / Lươn nướng", "Mentaiko Salmon / Yellowtail Collar / Glaze-Grilled Eel", "サーモン明太・ブリカマ・鰻蒲焼き", "165K – 175K"),
          d("Cổ cá hồi nướng / Cá thu đao phơi một nắng / Cá Saba nướng muối", "Salmon Collar / Dried Needlefish / Salt-Grilled Mackerel", "サーモンカマ・オキサヨリ・サバ塩焼き", "65K – 95K"),
          d("Tempura Omakase thập cẩm / Hàu Hyogo chiên giòn", "Omakase Tempura Assortment / Fried Hyogo Oysters", "おまかせ天ぷら・日本産カキフライ", "180K / 245K"),
          d("Tempura Tôm / Sò điệp / Mực / Cá đục / Rau củ theo mùa", "Shrimp / Scallop / Squid / Whiting / Veggie Tempura", "海鮮・野菜天ぷら各種", "25K – 125K"),
        ],
      },
      {
        title: { vi: "Teppanyaki & Lẩu Shabu-Shabu Heo Iberico", en: "Teppanyaki & Iberico Shabu-Shabu", jp: "鉄板焼き・しゃぶしゃぶ" },
        items: [
          d("Lẩu Shabu-Shabu Ba chỉ heo Iberico & Hành Baro", "Iberico Pork Belly & Baro Onion Shabu-Shabu", "イベリコ豚バラと葱しゃぶしゃぶ", "250K", { tag: "Signature" }),
          d("Bò bằm nướng sốt Demi-Glace / Ba chỉ bò BBQ / Heo xào bắp cải tỏi", "Demi-Glace Hamburg / Beef Rib BBQ / Garlic Pork Cabbage", "ハンバーグ・牛バラBBQ・にんにく豚キャベツ", "125K – 145K"),
          d("Gan xào hẹ Stamina / Gà Teriyaki / Tonpeiyaki", "Stamina Liver Chives / Chicken Teriyaki / Tonpeiyaki", "スタミナレバニラ・照り焼き・とん平焼き", "85K – 95K"),
          d("Súp đầu cá Tai / Súp heo Miso Tonjiru / Súp hải sản cay", "Sea Bream Head Soup / Tonjiru / Spicy Seafood Soup", "タイあら汁・豚汁・ピリ辛海鮮スープ", "95K – 120K"),
        ],
      },
    ],
  },
  {
    id: "rikyu-noodles-teishoku",
    pageLabel: "04",
    chapter: { vi: "Udon • Cơm Donburi • Cà Ri & 24 Set Teishoku", en: "Udon, Donburi, Curry & Teishoku Sets", jp: "うどん・丼・カレー・定食" },
    kanji: "定食",
    accent: "gold",
    sections: [
      {
        title: { vi: "Udon • Cơm Tô Donburi & Cà Ri Lưỡi Bò", en: "Udon, Rice Bowls & Beef Tongue Curry", jp: "うどん・丼もの・カレー" },
        items: [
          d("Udon Cà ri Rikyu / Udon Tôm Tempura / Udon Gân bò", "Rikyu Curry / Ebi Tempura / Beef Tendon Udon", "カレー・えび天・牛すじうどん", "125K – 165K"),
          d("Cà ri Lưỡi bò nướng phô mai / Cà ri Lưỡi bò / Cà ri Rikyu", "Grilled Cheese Beef Tongue / Beef Tongue / Rikyu Curry", "牛タン焼きカレー・牛タンカレー", "145K – 185K", { tag: "Chef's Pick" }),
          d("Cơm Hải sản / Cơm Cá hồi Ikura / Cơm Cá hồi / Cơm Tempura", "Seafood / Salmon Ikura / Salmon / Tempura Bowl", "海鮮丼・サーモンイクラ丼・天丼", "165K – 245K"),
          d("Cơm Bò trứng sống / Katsudon / Oyakodon / Cơm nắm Onigiri", "Beef Bowl / Katsudon / Oyakodon / Onigiri", "牛丼・カツ丼・親子丼・おにぎり", "25K – 145K"),
        ],
      },
      {
        title: { vi: "Set Cơm Teishoku (Phục vụ Trưa & Tối)", en: "Complete Japanese Teishoku Sets", jp: "定食メニュー" },
        items: [
          d("Set Rikyu Đặc Biệt / Set Sashimi Thập Cẩm", "Rikyu Signature Set / Assorted Sashimi Set", "Rikyu定食・刺身盛り合わせ定食", "265K", { tag: "Best Seller" }),
          d("Set Hải sản chiên tổng hợp / Set Bò Wagyu Katsu / Set Nigiri Sushi", "Mixed Fried Seafood / Wagyu Cutlet / Nigiri Sushi Set", "海鮮MIXフライ・和牛カツ・にぎり寿司定食", "225K – 245K", { tag: "Signature" }),
          d("Set Cá hồi nướng / Set Bò bằm Demi-Glace / Set Cá Tai trà Ochazuke", "Grilled Salmon / Hamburg / Sea Bream Ochazuke Set", "焼きサーモン・ハンバーグ・鯛出汁茶漬け定食", "165K – 185K"),
          d("Set Bò BBQ / Set Cá mú kho / Set Heo xào Miso / Set Thăn heo chiên", "Beef BBQ / Simmered Grouper / Miso Pork / Hire-Katsu Set", "牛焼肉・クエ煮付け・豚味噌・ヒレカツ定食", "145K – 165K"),
          d("Set Cá thu đao nướng muối / Cá Saba nướng / Gà Karaage / Gà Nanban", "Salted Saury / Saba / Karaage / Chicken Nanban Set", "塩サンマ・塩サバ・唐揚げ・チキン南蛮定食", "120K – 135K"),
        ],
      },
    ],
  },
];

export const RESTAURANT_FLIPBOOK_MENUS: Record<string, RestaurantFlipbookMenu> = {
  "barrio-wine-dine": {
    restaurantSlug: "barrio-wine-dine",
    bookTitle: { vi: "Barrio Food Menu", en: "Barrio Food Menu", jp: "Barrio フードメニュー" },
    bookSubtitle: {
      vi: "Ẩm thực Âu vị Nhật • Tapas, Pasta, Pizza & Rượu Vang",
      en: "Japanese-Style European Wine & Dine • Tapas, Pasta, Pizza & Steak",
      jp: "和の繊細さが光る洋食とワイン • タパス・パスタ・ピッツァ・肉料理",
    },
    sinceLabel: "SINCE 2014",
    vatNote: {
      vi: "Giá tính theo VNĐ (VD: 148K = 148.000₫) • Chưa bao gồm VAT",
      en: "Prices in VND (e.g. 148K = 148,000 VND) • Excluding VAT",
      jp: "表示価格はVND（例：148K＝148,000VND）・税別",
    },
    externalMenuUrl: "https://heyzine.com/flip-book/0a5fca9cbf.html",
    pages: BARRIO_PAGES,
  },
  "miya-1-nguyen-trai": {
    restaurantSlug: "miya-1-nguyen-trai",
    bookTitle: { vi: "Miya Nguyễn Trãi — Thực Đơn", en: "Miya Nguyễn Trãi — Grand Menu", jp: "Miya Nguyễn Trãi お品書き" },
    bookSubtitle: {
      vi: "150/43A Nguyễn Trãi, Q.1 • Sushi, Sashimi, Ramen & BBQ",
      en: "150/43A Nguyen Trai, D.1 • Sushi, Sashimi, Ramen & Japanese BBQ",
      jp: "1区グエンチャイ通り • 寿司・刺身・ラーメン・焼肉BBQ",
    },
    sinceLabel: "DISTRICT 1",
    vatNote: {
      vi: "Giá tính theo nghìn VNĐ (VD: 185K = 185.000₫) • Chưa bao gồm thuế VAT",
      en: "Prices in thousands VND (e.g. 185K = 185,000 VND) • Excluding VAT",
      jp: "表示価格は千VND単位・税別",
    },
    externalMenuUrl: "https://orm.my.canva.site/miya-sushi",
    pages: MIYA_PAGES,
  },
  "miya-2-huynh-man-dat": {
    restaurantSlug: "miya-2-huynh-man-dat",
    bookTitle: { vi: "Miya Huỳnh Mẫn Đạt — Thực Đơn", en: "Miya Huỳnh Mẫn Đạt — Grand Menu", jp: "Miya Huỳnh Mẫn Đạt お品書き" },
    bookSubtitle: {
      vi: "48A Huỳnh Mẫn Đạt, Bình Thạnh • Sushi, Sashimi, Soba & BBQ",
      en: "48A Huynh Man Dat, Binh Thanh • Sushi, Sashimi, Soba & BBQ",
      jp: "ビンタイン区 • 寿司・刺身・蕎麦・焼肉BBQ",
    },
    sinceLabel: "BINH THANH",
    vatNote: {
      vi: "Giá tính theo nghìn VNĐ (VD: 185K = 185.000₫) • Chưa bao gồm thuế VAT",
      en: "Prices in thousands VND (e.g. 185K = 185,000 VND) • Excluding VAT",
      jp: "表示価格は千VND単位・税別",
    },
    externalMenuUrl: "https://orm.my.canva.site/miya-sushi",
    pages: MIYA_PAGES,
  },
  "rikyu-obanzai": {
    restaurantSlug: "rikyu-obanzai",
    bookTitle: { vi: "RIKYU Obanzai & OSAKE", en: "RIKYU Obanzai & OSAKE", jp: "離宮 おばんざい・お酒" },
    bookSubtitle: {
      vi: "17/24 Lê Thánh Tôn, Q.1 • Obanzai Kyoto, Tacos Sushi & Sake",
      en: "17/24 Le Thanh Ton, D.1 • Kyoto Obanzai, Tacos Sushi & Artisan Sake",
      jp: "レタントン通り17/24 • 京都おばんざい・タコス寿司・銘酒",
    },
    sinceLabel: "KYOTO STYLE",
    vatNote: {
      vi: "Khay Obanzai 9 món thay đổi mỗi ngày theo mùa • Giá chưa bao gồm VAT",
      en: "Chef's 9-item Obanzai varies daily by season • Prices exclude VAT",
      jp: "おばんざいは季節により日替わりとなります・税別",
    },
    externalMenuUrl: "https://orm.my.canva.site/menurikyu-obanzai",
    pages: OBANZAI_PAGES,
  },
  "rikyu-hcm": {
    restaurantSlug: "rikyu-hcm",
    bookTitle: { vi: "RIKYU 15A — Thực Đơn", en: "RIKYU 15A — Grand Menu", jp: "裏宮 RIKYU お品書き" },
    bookSubtitle: {
      vi: "15A/12B Lê Thánh Tôn, Q.1 • Omakase Sashimi, Izakaya & Teishoku",
      en: "15A/12B Le Thanh Ton, D.1 • Omakase Sashimi, Izakaya & 24 Teishoku Sets",
      jp: "レタントン通り15A/12B • おまかせ刺身・居酒屋・本格定食",
    },
    sinceLabel: "LITTLE TOKYO",
    vatNote: {
      vi: "Giá tính theo nghìn VNĐ (VD: 265K = 265.000₫) • Chưa bao gồm VAT",
      en: "Prices in thousands VND (e.g. 265K = 265,000 VND) • Excluding VAT",
      jp: "表示価格は千VND単位・税別",
    },
    externalMenuUrl: "https://orm.my.canva.site/menurikyu15a",
    pages: RIKYU_15A_PAGES,
  },
};

export function getFlipbookMenu(slug: string): RestaurantFlipbookMenu {
  return RESTAURANT_FLIPBOOK_MENUS[slug] || RESTAURANT_FLIPBOOK_MENUS["rikyu-hcm"];
}
