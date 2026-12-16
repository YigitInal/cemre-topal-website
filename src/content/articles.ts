// ÖRNEK VERİ — Supabase bağlanınca makaleler yönetim panelinden gelecek.
// Başlıklar ve metinler yer tutucudur; gerçek içerik değildir.

export type Block =
  | { type: "lead"; text: string }
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readingMinutes: number;
  cover: string;
  body: Block[];
};

const sampleBody: Block[] = [
  {
    type: "lead",
    text: "Makalenin giriş paragrafı burada, biraz daha büyük ve serif harflerle yer alır. Okuru konuya hazırlayan iki üç cümlelik bir özet olarak düşünülmüştür.",
  },
  {
    type: "p",
    text: "Gövde metni rahat okunması için yaklaşık 70 karakterlik satırlarla sınırlandırıldı. Yazı panelde kalın, italik, ara başlık, liste ve alıntı olarak biçimlendirilebilecek.",
  },
  { type: "h2", text: "Ara başlık örneği" },
  {
    type: "p",
    text: "Ara başlıklar uzun yazıları bölümlere ayırır ve okurun aradığı kısmı hızla bulmasını sağlar.",
  },
  { type: "ul", items: ["Madde işaretli liste öğesi", "İkinci liste öğesi", "Üçüncü liste öğesi"] },
  { type: "quote", text: "Kanun maddesi veya önemli bir vurgu bu şekilde alıntı olarak gösterilir." },
  {
    type: "p",
    text: "Yazının kapanış paragrafı. Sayfanın sonunda her makalede otomatik olarak bilgilendirme notu yer alır.",
  },
];

export const articles: Article[] = [
  {
    slug: "anlasmali-bosanma-sureci-nasil-isler",
    title: "Anlaşmalı boşanma süreci nasıl işler?",
    excerpt: "Protokolün hazırlanmasından duruşmaya kadar sürecin temel adımları.",
    date: "2026-12-12",
    readingMinutes: 6,
    cover: "/images/makale-kapak.jpg",
    body: sampleBody,
  },
  {
    slug: "kidem-tazminatina-hak-kazanma-kosullari",
    title: "Kıdem tazminatına hak kazanma koşulları",
    excerpt: "Çalışma süresi, fesih türü ve hesaplamada dikkate alınan unsurlar.",
    date: "2026-12-05",
    readingMinutes: 4,
    cover: "/images/is.jpg",
    body: sampleBody,
  },
  {
    slug: "ayipli-urun-aldiginizda-haklariniz",
    title: "Ayıplı ürün aldığınızda hangi haklarınız var?",
    excerpt: "Tüketicinin seçimlik hakları ve başvuru yolları üzerine kısa bir rehber.",
    date: "2026-11-28",
    readingMinutes: 5,
    cover: "/images/tuketici.jpg",
    body: sampleBody,
  },
  {
    slug: "icra-takibine-itiraz",
    title: "İcra takibine itiraz: süreler ve sonuçları",
    excerpt: "Ödeme emrine itiraz süresi ve itirazın takibe etkisi.",
    date: "2026-11-21",
    readingMinutes: 7,
    cover: "/images/icra.jpg",
    body: sampleBody,
  },
  {
    slug: "hasta-haklari-ve-aydinlatilmis-onam",
    title: "Hasta hakları ve aydınlatılmış onam",
    excerpt: "Hastanın bilgilendirilme hakkı ve onamın hukuki önemi.",
    date: "2026-11-14",
    readingMinutes: 5,
    cover: "/images/saglik.jpg",
    body: sampleBody,
  },
  {
    slug: "sorusturma-asamasinda-suphelinin-haklari",
    title: "Soruşturma aşamasında şüphelinin hakları",
    excerpt: "İfade sürecinde bilinmesi gereken temel haklar.",
    date: "2026-11-07",
    readingMinutes: 6,
    cover: "/images/ceza.jpg",
    body: sampleBody,
  },
];

export function getArticles(): Article[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}
