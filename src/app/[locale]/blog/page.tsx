import { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import BlogList from "@/components/blog/BlogList";
import { localeUrl, languageAlternates } from "@/i18n/urls";

const blogPosts = {
  "zh-TW": [
    {
      slug: "spicybean-series-comparison",
      title: "K1/K2/K3/K4怎麼選？一篇看懂SPICYBEAN全系列比較",
      excerpt: "K1黑色經典、K2白色愛心、K3辛紅、K4賽博骷髏——價格、風格、搭配全比較，3分鐘找到你的那一款。",
      date: "2026-07-30",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "zh-TW" as const,
    },
    {
      slug: "spicybean-brand-guide",
      title: "SPICYBEAN高爾夫桿套品牌完整指南",
      excerpt: "韓國首爾設計驅動的高爾夫桿套品牌，K1-K4全系列解析。",
      date: "2026-07-20",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "zh-TW" as const,
    },
    {
      slug: "golf-headcover-faq",
      title: "高爾夫桿頭套常見問題FAQ：材質、尺寸、品牌一篇看懂",
      excerpt: "PU皮革還是針織？多大尺寸？怎麼保養？SPICYBEAN常見問題全解答。",
      date: "2026-07-19",
      image: "/images/blog/faq-cover.jpg",
      lang: "zh-TW" as const,
    },
    {
      slug: "k4-neon-noir-story",
      title: "K4賽博骷髏:一支賽博暗黑風高爾夫桿套的誕生⛳️",
      excerpt: "從首爾到球場，SPICYBEAN最具暗黑美學的旗艦桿套是如何誕生的。",
      date: "2026-07-19",
      image: "/images/blog/k4-neon-noir-cover.jpg",
      lang: "zh-TW" as const,
    },
    {
      slug: "k2-white-love-story",
      title: "K2 標誌性白色系列：高爾夫桿套也可以很浪漫 🖤",
      excerpt: "純白超纖PU × 愛心刺繡 — SPICYBEAN K2 標誌性白色系列全解析。韓式浪漫美學高爾夫桿套，適合追求精緻品味的球友。",
      date: "2026-07-24",
      image: "/images/blog/k2-white-love-cover.jpg",
      lang: "zh-TW" as const,
    },
    {
      slug: "golf-headcover-buying-guide",
      title: "高爾夫桿頭套選購指南：材質、尺寸、搭配一篇看懂",
      excerpt: "從材質到尺寸，從搭配到品牌，一篇讓你成為桿套選購專家。",
      date: "2026-07-15",
      image: "/images/blog/headcover-guide-cover.jpg",
      lang: "zh-TW" as const,
    },
  ],
  "zh-CN": [
    {
      slug: "spicybean-series-comparison",
      title: "K1/K2/K3/K4怎么选？一篇看懂SPICYBEAN全系列对比",
      excerpt: "K1黑色经典、K2白色爱心、K3辛红、K4赛博骷髅——价格、风格、搭配全对比，3分钟找到你的那款。",
      date: "2026-07-30",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "zh-CN" as const,
    },
    {
      slug: "spicybean-brand-guide",
      title: "SPICYBEAN高尔夫杆套品牌完整指南",
      excerpt: "韩国首尔设计驱动的高尔夫杆套品牌，K1-K4全系列解析。",
      date: "2026-07-20",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "zh-CN" as const,
    },
    {
      slug: "golf-headcover-faq",
      title: "高尔夫杆头套常见问题FAQ：材质、尺寸、品牌一篇看懂",
      excerpt: "PU皮革还是针织？多大尺寸？怎么保养？SPICYBEAN常见问题全解答。",
      date: "2026-07-19",
      image: "/images/blog/faq-cover.jpg",
      lang: "zh-CN" as const,
    },
    {
      slug: "k4-neon-noir-story",
      title: "K4赛博骷髅:一支赛博暗黑风高尔夫杆套的诞生⛳️",
      excerpt: "从首尔到球场，SPICYBEAN最具暗黑美学的旗舰杆套是如何诞生的。",
      date: "2026-07-19",
      image: "/images/blog/k4-neon-noir-cover.jpg",
      lang: "zh-CN" as const,
    },
    {
      slug: "k2-white-love-story",
      title: "K2 标志性白色系列：高尔夫杆套也可以很浪漫 🖤",
      excerpt: "纯白超纤PU × 爱心刺绣 — SPICYBEAN K2 标志性白色系列全解析。韩式浪漫美学高尔夫杆套，适合追求精致品味的球友。",
      date: "2026-07-24",
      image: "/images/blog/k2-white-love-cover.jpg",
      lang: "zh-CN" as const,
    },
    {
      slug: "golf-headcover-buying-guide",
      title: "高尔夫杆头套选购指南：材质、尺寸、搭配一篇看懂",
      excerpt: "从材质到尺寸，从搭配到品牌，一篇让你成为杆套选购专家。",
      date: "2026-07-15",
      image: "/images/blog/headcover-guide-cover.jpg",
      lang: "zh-CN" as const,
    },
  ],
  en: [
    {
      slug: "spicybean-series-comparison",
      title: "K1 vs K2 vs K3 vs K4: Which SPICYBEAN Headcover Is Right for You?",
      excerpt: "Complete comparison of all four SPICYBEAN series — price, style, matching tips, and recommendations in 3 minutes.",
      date: "2026-07-30",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "en" as const,
    },
    {
      slug: "spicybean-brand-guide",
      title: "SPICYBEAN Brand Guide: Series, Materials & Where to Buy",
      excerpt: "Complete guide to the Korean design-driven golf headcover brand.",
      date: "2026-07-20",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "en" as const,
    },
    {
      slug: "golf-headcover-faq",
      title: "Golf Headcover FAQ: Materials, Sizing, Brands & Care",
      excerpt: "PU leather or knit? Which size? How to clean? All your headcover questions answered.",
      date: "2026-07-19",
      image: "/images/blog/faq-cover.jpg",
      lang: "en" as const,
    },
    {
      slug: "k4-neon-noir-story",
      title: "K4 Cyber Skull: The Birth of a Dark Aesthetic Golf Headcover ⛳️",
      excerpt: "From Seoul to the course — the story behind SPICYBEAN's most daring headcover yet.",
      date: "2026-07-19",
      image: "/images/blog/k4-neon-noir-cover.jpg",
      lang: "en" as const,
    },
    {
      slug: "k2-white-love-story",
      title: "K2 — Signature White: When Golf Headcovers Embrace Romance 🖤",
      excerpt: "Pure white microfiber PU × heart embroidery — SPICYBEAN K2 Signature White series. Korean romantic aesthetic golf headcovers for style-conscious players.",
      date: "2026-07-24",
      image: "/images/blog/k2-white-love-cover.jpg",
      lang: "en" as const,
    },
    {
      slug: "golf-headcover-buying-guide",
      title: "The Ultimate Golf Headcover Buying Guide",
      excerpt: "Everything you need to know about materials, sizing, styles, and care.",
      date: "2026-07-15",
      image: "/images/blog/headcover-guide-cover.jpg",
      lang: "en" as const,
    },
  ],
  "ko-KR": [
    {
      slug: "spicybean-series-comparison",
      title: "K1/K2/K3/K4 비교: 나에게 맞는 SPICYBEAN 헤드커버는?",
      excerpt: "K1 블랙, K2 화이트, K3 레드, K4 사이버 스컬 — 가격, 스타일, 추천을 한눈에 비교합니다.",
      date: "2026-07-30",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "ko-KR" as const,
    },
    {
      slug: "spicybean-brand-guide",
      title: "SPICYBEAN 브랜드 가이드: 시리즈, 소재, 구매처",
      excerpt: "서울의 디자인 중심 골프 헤드커버 브랜드 SPICYBEAN 완벽 가이드.",
      date: "2026-07-20",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "ko-KR" as const,
    },
    {
      slug: "golf-headcover-faq",
      title: "골프 헤드커버 자주 묻는 질문: 소재, 사이즈, 관리",
      excerpt: "PU 가죽? 니트? 어떤 사이즈? SPICYBEAN 자주 묻는 질문을 확인하세요.",
      date: "2026-07-19",
      image: "/images/blog/faq-cover.jpg",
      lang: "ko-KR" as const,
    },
    {
      slug: "k4-neon-noir-story",
      title: "K4 사이버 스컬: 다크한 감성의 골프 헤드커버 탄생 이야기 ⛳️",
      excerpt: "서울에서 골프장까지, SPICYBEAN의 가장 대담한 헤드커버 이야기.",
      date: "2026-07-19",
      image: "/images/blog/k4-neon-noir-cover.jpg",
      lang: "ko-KR" as const,
    },
    {
      slug: "k2-white-love-story",
      title: "K2 — 시그니처 화이트: 골프 헤드커버도 로맨틱할 수 있다 🖤",
      excerpt: "순백 마이크로화이버 PU × 하트 자수 — SPICYBEAN K2 시그니처 화이트 시리즈. 한국적 로맨틱 감성의 골프 헤드커버.",
      date: "2026-07-24",
      image: "/images/blog/k2-white-love-cover.jpg",
      lang: "ko-KR" as const,
    },
    {
      slug: "golf-headcover-buying-guide",
      title: "골프 헤드커버 완벽 구매 가이드",
      excerpt: "소재, 사이즈, 스타일, 관리법까지 한번에 알아보세요.",
      date: "2026-07-15",
      image: "/images/blog/headcover-guide-cover.jpg",
      lang: "ko-KR" as const,
    },
  ],
  "ja-JP": [
    {
      slug: "spicybean-series-comparison",
      title: "K1/K2/K3/K4比較：自分に合うSPICYBEANヘッドカバーは？",
      excerpt: "K1ブラック、K2ホワイト、K3レッド、K4サイバースカル — 価格、スタイル、おすすめを比較。",
      date: "2026-07-30",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "ja-JP" as const,
    },
    {
      slug: "spicybean-brand-guide",
      title: "SPICYBEAN ブランドガイド：シリーズ、素材、購入先",
      excerpt: "韓国ソウルのデザイン主導型ゴルフヘッドカバーブランド完全ガイド。",
      date: "2026-07-20",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "ja-JP" as const,
    },
    {
      slug: "golf-headcover-faq",
      title: "ゴルフヘッドカバーFAQ：素材、サイズ、お手入れ",
      excerpt: "PUレザー？ニット？どのサイズ？ヘッドカバーの疑問をすべて解決。",
      date: "2026-07-19",
      image: "/images/blog/faq-cover.jpg",
      lang: "ja-JP" as const,
    },
    {
      slug: "k4-neon-noir-story",
      title: "K4 サイバースカル：ダークな美しさのゴルフヘッドカバー誕生 ⛳️",
      excerpt: "ソウルからコースへ — SPICYBEANの最も大胆なヘッドカバーの物語。",
      date: "2026-07-19",
      image: "/images/blog/k4-neon-noir-cover.jpg",
      lang: "ja-JP" as const,
    },
    {
      slug: "k2-white-love-story",
      title: "K2 — シグネチャーホワイト：ゴルフヘッドカバーもロマンチックに 🖤",
      excerpt: "純白マイクロファイバーPU × ハート刺繍 — SPICYBEAN K2 シグネチャーホワイトシリーズ。韓国ロマンティック感性のゴルフヘッドカバー。",
      date: "2026-07-24",
      image: "/images/blog/k2-white-love-cover.jpg",
      lang: "ja-JP" as const,
    },
    {
      slug: "golf-headcover-buying-guide",
      title: "ゴルフヘッドカバー選び方完全ガイド",
      excerpt: "素材、サイズ、デザイン、お手入れ方法まで徹底解説。",
      date: "2026-07-15",
      image: "/images/blog/headcover-guide-cover.jpg",
      lang: "ja-JP" as const,
    },
  ],
  "th-TH": [
    {
      slug: "spicybean-series-comparison",
      title: "K1/K2/K3/K4 เปรียบเทียบ: ตัวไหนใช่คุณ SPICYBEAN เฮดคัฟเวอร์?",
      excerpt: "K1 แบล็ค, K2 ไวท์, K3 เรด, K4 นีออนนัวร์ — เปรียบเทียบราคา สไตล์ และคำแนะนำใน 3 นาที",
      date: "2026-07-30",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "th-TH" as const,
    },
    {
      slug: "spicybean-brand-guide",
      title: "คู่มือแบรนด์ SPICYBEAN: ซีรีส์ วัสดุ และช่องทางซื้อ",
      excerpt: "คู่มือฉบับสมบูรณ์ของแบรนด์คัฟเวอร์หัวไม้กอล์ฟที่ขับเคลื่อนด้วยดีไซน์จากเกาหลี",
      date: "2026-07-20",
      image: "/images/blog/brand-guide-cover.jpg",
      lang: "th-TH" as const,
    },
    {
      slug: "golf-headcover-faq",
      title: "คำถามที่พบบ่อยคัฟเวอร์หัวไม้กอล์ฟ: วัสดุ ไซส์ แบรนด์และการดูแล",
      excerpt: "PU เลเธอร์หรือผ้าถัก? ไซส์ไหน? ดูแลอย่างไร? ตอบทุกคำถามเกี่ยวกับคัฟเวอร์หัวไม้",
      date: "2026-07-19",
      image: "/images/blog/faq-cover.jpg",
      lang: "th-TH" as const,
    },
    {
      slug: "k4-neon-noir-story",
      title: "K4 กะโหลกไซเบอร์: กำเนิดคัฟเวอร์หัวไม้กอล์ฟสายดาร์ก ⛳️",
      excerpt: "จากโซลสู่สนาม — เรื่องราวเบื้องหลังคัฟเวอร์ที่กล้าหาญที่สุดของ SPICYBEAN",
      date: "2026-07-19",
      image: "/images/blog/k4-neon-noir-cover.jpg",
      lang: "th-TH" as const,
    },
    {
      slug: "k2-white-love-story",
      title: "K2 — ซิกเนเจอร์ไวท์: คัฟเวอร์หัวไม้กอล์ฟก็โรแมนติกได้ 🖤",
      excerpt: "PU ไมโครไฟเบอร์สีขาวบริสุทธิ์ × งานปักหัวใจ — ซีรีส์ K2 Signature White ความงามโรแมนติกแบบเกาหลี",
      date: "2026-07-24",
      image: "/images/blog/k2-white-love-cover.jpg",
      lang: "th-TH" as const,
    },
    {
      slug: "golf-headcover-buying-guide",
      title: "คู่มือเลือกซื้อคัฟเวอร์หัวไม้กอล์ฟฉบับสมบูรณ์",
      excerpt: "ทุกอย่างที่ต้องรู้เกี่ยวกับวัสดุ ไซส์ สไตล์ และการดูแล",
      date: "2026-07-15",
      image: "/images/blog/headcover-guide-cover.jpg",
      lang: "th-TH" as const,
    },
  ],
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const siteUrl = "https://spicybean.net";

  const title: Record<string, string> = {
    "zh-TW": "SPICYBEAN 部落格 — 高爾夫知識與品牌故事",
    "zh-CN": "SPICYBEAN 博客 — 高尔夫知识与品牌故事",
    en: "SPICYBEAN Blog — Golf Knowledge & Brand Stories",
    "ko-KR": "SPICYBEAN 블로그 — 골프 지식과 브랜드 이야기",
    "ja-JP": "SPICYBEAN ブログ — ゴルフ知識とブランドストーリー",
    "th-TH": "SPICYBEAN บล็อก — ความรู้กอล์ฟและเรื่องราวแบรนด์",
  };
  const desc: Record<string, string> = {
    "zh-TW": "SPICYBEAN官方部落格：高爾夫桿頭套選購指南、材質比較、搭配技巧，以及K系列桿套的設計故事。",
    "zh-CN": "SPICYBEAN官方博客：高尔夫杆头套选购指南、材质对比、搭配技巧，以及K系列杆套的设计故事。",
    en: "SPICYBEAN official blog: Golf headcover buying guide, material comparison, styling tips, and K-series design stories.",
    "ko-KR": "SPICYBEAN 공식 블로그: 골프 헤드커버 가이드, 소재 비교, 스타일링 팁 및 K-시리즈 디자인 이야기.",
    "ja-JP": "SPICYBEAN公式ブログ：ゴルフヘッドカバーガイド、素材比較、スタイリングのコツ。",
    "th-TH": "บล็อกอย่างเป็นทางการของ SPICYBEAN: คู่มือคัฟเวอร์หัวไม้กอล์ฟ การเปรียบเทียบวัสดุ และเคล็ดลับการแมตช์",
  };

  return {
    title: title[locale] || title.en,
    description: desc[locale] || desc.en,
    alternates: {
      canonical: localeUrl(locale, "/blog"),
      languages: languageAlternates("/blog"),
    },
    openGraph: {
      title: title[locale] || title.en,
      description: desc[locale] || desc.en,
      url: `${siteUrl}/${locale}/blog`,
      siteName: "SPICYBEAN",
      images: [{ url: `${siteUrl}/og-image.jpg`, width: 1200, height: 630 }],
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const posts = blogPosts[locale as keyof typeof blogPosts] || blogPosts.en;

  return (
    <div className="min-h-screen bg-spicy-black py-24">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-4xl font-bold text-spicy-white mb-8">
          {locale === "zh-CN" || locale === "zh-TW" ? "SPICYBEAN 部落格" :
           locale === "ko-KR" ? "SPICYBEAN 블로그" :
           locale === "ja-JP" ? "SPICYBEAN ブログ" :
           locale === "th-TH" ? "SPICYBEAN บล็อก" :
           "SPICYBEAN Blog"}
        </h1>
        <p className="text-spicy-gray mb-12">
          {locale === "zh-CN" || locale === "zh-TW" ? "高爾夫知識與品牌故事" :
           locale === "ko-KR" ? "골프 지식과 브랜드 이야기" :
           locale === "ja-JP" ? "ゴルフ知識とブランドストーリー" :
           locale === "th-TH" ? "ความรู้กอล์ฟและเรื่องราวแบรนด์" :
           "Golf knowledge and brand stories"}
        </p>
        <BlogList posts={posts as any} />
      </div>
    </div>
  );
}
