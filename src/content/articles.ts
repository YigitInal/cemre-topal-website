// ÖRNEK VERİ — yalnızca Supabase bağlı değilken gösterilir (src/lib/articles.ts).
// Başlıklar ve metinler yer tutucudur; gerçek içerik değildir.

import type { Article } from "@/lib/articles";

const sampleBody = [
  "<p>Gövde metni rahat okunması için yaklaşık 70 karakterlik satırlarla sınırlandırıldı. Yazı panelde <strong>kalın</strong>, <em>italik</em>, ara başlık, liste ve alıntı olarak biçimlendirilebilir.</p>",
  "<h2>Ara başlık örneği</h2>",
  "<p>Ara başlıklar uzun yazıları bölümlere ayırır ve okurun aradığı kısmı hızla bulmasını sağlar.</p>",
  "<ul><li><p>Madde işaretli liste öğesi</p></li><li><p>İkinci liste öğesi</p></li><li><p>Üçüncü liste öğesi</p></li></ul>",
  "<blockquote><p>Kanun maddesi veya önemli bir vurgu bu şekilde alıntı olarak gösterilir.</p></blockquote>",
  "<p>Yazının kapanış paragrafı. Sayfanın sonunda her makalede otomatik olarak bilgilendirme notu yer alır.</p>",
].join("");

export const sampleArticles: Article[] = [
  {
    slug: "anlasmali-bosanma-sureci-nasil-isler",
    title: "Anlaşmalı boşanma süreci nasıl işler?",
    excerpt: "Protokolün hazırlanmasından duruşmaya kadar sürecin temel adımları.",
    date: "2026-12-12",
    readingMinutes: 6,
    cover: "/images/makale-kapak.jpg",
    bodyHtml: sampleBody,
  },
  {
    slug: "kidem-tazminatina-hak-kazanma-kosullari",
    title: "Kıdem tazminatına hak kazanma koşulları",
    excerpt: "Çalışma süresi, fesih türü ve hesaplamada dikkate alınan unsurlar.",
    date: "2026-12-05",
    readingMinutes: 4,
    cover: "/images/is.jpg",
    bodyHtml: sampleBody,
  },
  {
    slug: "ayipli-urun-aldiginizda-haklariniz",
    title: "Ayıplı ürün aldığınızda hangi haklarınız var?",
    excerpt: "Tüketicinin seçimlik hakları ve başvuru yolları üzerine kısa bir rehber.",
    date: "2026-11-28",
    readingMinutes: 5,
    cover: "/images/tuketici.jpg",
    bodyHtml: sampleBody,
  },
  {
    slug: "icra-takibine-itiraz",
    title: "İcra takibine itiraz: süreler ve sonuçları",
    excerpt: "Ödeme emrine itiraz süresi ve itirazın takibe etkisi.",
    date: "2026-11-21",
    readingMinutes: 7,
    cover: "/images/icra.jpg",
    bodyHtml: sampleBody,
  },
  {
    slug: "hasta-haklari-ve-aydinlatilmis-onam",
    title: "Hasta hakları ve aydınlatılmış onam",
    excerpt: "Hastanın bilgilendirilme hakkı ve onamın hukuki önemi.",
    date: "2026-11-14",
    readingMinutes: 5,
    cover: "/images/saglik.jpg",
    bodyHtml: sampleBody,
  },
  {
    slug: "sorusturma-asamasinda-suphelinin-haklari",
    title: "Soruşturma aşamasında şüphelinin hakları",
    excerpt: "İfade sürecinde bilinmesi gereken temel haklar.",
    date: "2026-11-07",
    readingMinutes: 6,
    cover: "/images/ceza.jpg",
    bodyHtml: sampleBody,
  },
];

