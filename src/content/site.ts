// Sitenin her yerinde kullanılan iletişim ve kimlik bilgileri.
// Reklam Yasağı Yönetmeliği md. 7(d) kapsamında izin verilen bilgilerle sınırlıdır.

export const site = {
  name: "Av. Cemre Topal",
  title: "Avukat",
  bar: "İstanbul Barosu",
  since: "2021",
  education: "Altınbaş Üniversitesi Hukuk Fakültesi",
  phoneDisplay: "0552 542 00 34",
  phoneHref: "tel:+905525420034",
  whatsappHref: "https://wa.me/905525420034",
  email: "av.cemrekahya@gmail.com",
  address: {
    line1: "Kartaltepe Mah. Belediye Cad. No:3",
    line2: "Limanoğlu İş Merkezi, Ofis No:42",
    city: "Küçükçekmece / İstanbul",
    building: "Limanoğlu İş Merkezi",
  },
  district: "Küçükçekmece / İstanbul",
  map: {
    lat: 41.0012472,
    lng: 28.7997279,
    get openUrl() {
      return `https://www.google.com/maps/search/?api=1&query=${this.lat},${this.lng}`;
    },
    get embedUrl() {
      return `https://www.google.com/maps?q=${this.lat},${this.lng}&z=16&output=embed`;
    },
  },
} as const;

export const nav = [
  { href: "/hakkimda", label: "Hakkımda" },
  { href: "/calisma-alanlari", label: "Çalışma Alanları" },
  { href: "/makaleler", label: "Makaleler" },
  { href: "/#iletisim", label: "İletişim" },
] as const;

export const disclaimer =
  "Bu sitedeki içerikler genel bilgilendirme amaçlıdır ve hukuki danışmanlık niteliği taşımaz. Av. Cemre Topal, İstanbul Barosu'na kayıtlıdır.";
