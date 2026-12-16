// Çalışma alanları. Metinler taslaktır; Av. Cemre Topal'ın onayından geçmelidir.
// Not: Hakkımda metninde Borçlar ve Gayrimenkul Hukuku geçiyor; liste netleşince güncellenecek.

export type Area = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  topics: string[];
  image: string;
  imagePosition?: string;
};

export const areas: Area[] = [
  {
    slug: "aile",
    title: "Aile Hukuku",
    short: "Boşanma, velayet, nafaka ve mal rejimine ilişkin süreçler.",
    intro:
      "Evlilik birliğinin kurulması, sürdürülmesi ve sona ermesiyle ortaya çıkan hukuki ilişkiler; özellikle çocukların ve ekonomik açıdan zayıf tarafın korunmasına ilişkin süreçler.",
    topics: [
      "Anlaşmalı ve çekişmeli boşanma",
      "Velayet ve çocukla kişisel ilişki",
      "Tedbir, yoksulluk ve iştirak nafakası",
      "Mal rejiminin tasfiyesi",
      "Soybağına ilişkin davalar",
      "6284 sayılı Kanun kapsamında koruma tedbirleri",
    ],
    image: "/images/aile.jpg",
    imagePosition: "80% center",
  },
  {
    slug: "is",
    title: "İş Hukuku",
    short: "İşçi alacakları, işe iade ve zorunlu arabuluculuk süreçleri.",
    intro:
      "İşçi ile işveren arasındaki iş ilişkisinden doğan haklar ve yükümlülükler; iş sözleşmesinin kurulmasından sona ermesine kadar ortaya çıkan uyuşmazlıklar.",
    topics: [
      "Kıdem ve ihbar tazminatı",
      "Fazla mesai, izin ve ücret alacakları",
      "İşe iade davaları",
      "Zorunlu arabuluculuk süreci",
      "İş kazası ve meslek hastalığı tazminatı",
      "İş sözleşmelerinin hazırlanması",
    ],
    image: "/images/is.jpg",
    imagePosition: "80% center",
  },
  {
    slug: "ceza",
    title: "Ceza Hukuku",
    short: "Soruşturma ve kovuşturma aşamalarında hukuki destek.",
    intro:
      "Soruşturma ve kovuşturma aşamalarında şüpheli, sanık, mağdur ve katılan sıfatıyla yürütülen süreçlerde hukuki destek.",
    topics: [
      "İfade ve sorgu aşamasında müdafilik",
      "Şikâyet ve suç duyurusu",
      "Duruşma takibi ve savunma",
      "Uzlaştırma süreci",
      "İstinaf ve temyiz başvuruları",
      "Mağdur ve katılan vekilliği",
    ],
    image: "/images/ceza.jpg",
    imagePosition: "80% center",
  },
  {
    slug: "icra",
    title: "İcra ve İflas Hukuku",
    short: "İcra takipleri, ödeme emrine itiraz ve alacak süreçleri.",
    intro:
      "Alacakların devlet gücüyle tahsiline ve borçlunun haklarının korunmasına yönelik takip ve dava süreçleri.",
    topics: [
      "İlamlı ve ilamsız icra takipleri",
      "Kambiyo senetlerine dayalı takipler",
      "Ödeme emrine itiraz ve itirazın iptali",
      "Menfi tespit ve istirdat davaları",
      "Haciz işlemleri ve hacze itiraz",
      "Konkordato ve iflas süreçleri",
    ],
    image: "/images/icra.jpg",
    imagePosition: "85% center",
  },
  {
    slug: "tuketici",
    title: "Tüketici Hukuku",
    short: "Ayıplı mal ve hizmet, tüketici hakem heyeti başvuruları.",
    intro:
      "Mal ve hizmet alımlarında tüketicinin haklarının korunması; satıcı, sağlayıcı ve bankalarla yaşanan uyuşmazlıklar.",
    topics: [
      "Ayıplı mal ve hizmet",
      "Tüketici hakem heyeti başvuruları",
      "Mesafeli satış ve cayma hakkı",
      "Abonelik sözleşmeleri",
      "Banka ve kredi kaynaklı uyuşmazlıklar",
      "Tüketici mahkemesindeki davalar",
    ],
    image: "/images/tuketici.jpg",
    imagePosition: "80% center",
  },
  {
    slug: "saglik",
    title: "Sağlık Hukuku",
    short: "Hasta hakları ve tıbbi uygulamalardan doğan uyuşmazlıklar.",
    intro:
      "Hasta, sağlık kuruluşu ve sağlık çalışanı arasındaki ilişkilerden doğan haklar ve sorumluluklar.",
    topics: [
      "Hasta hakları",
      "Tıbbi uygulama hatasından doğan tazminat",
      "Aydınlatılmış onam",
      "Özel sağlık kuruluşlarıyla uyuşmazlıklar",
      "Sağlık verilerinin korunması",
      "Sağlık çalışanlarının hukuki sorumluluğu",
    ],
    image: "/images/saglik.jpg",
    imagePosition: "20% center",
  },
  {
    slug: "danismanlik",
    title: "Hukuki Danışmanlık",
    short: "Sözleşmeler ve dava öncesi hukuki değerlendirme.",
    intro:
      "Bir uyuşmazlık doğmadan önce hakların ve risklerin değerlendirilmesi; sözleşme ve yazışmaların hukuka uygun şekilde hazırlanması.",
    topics: [
      "Sözleşme hazırlama ve inceleme",
      "İhtarname hazırlanması",
      "Dava öncesi risk değerlendirmesi",
      "Arabuluculuk görüşmelerinde destek",
      "Hukuki görüş ve yazışmalar",
    ],
    image: "/images/danismanlik.jpg",
    imagePosition: "80% center",
  },
];
