# Av. Cemre Topal — Kişisel Web Sitesi

İstanbul Barosu'na kayıtlı Av. Cemre Topal için kişisel web sitesi ve makale platformu.

## Teknoloji

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS 4**
- Yazı tipleri projeye gömülü (Newsreader, Schibsted Grotesk, Libre Caslon Display) — Google'a istek atılmaz
- Planlanan: **Supabase** (makaleler + yönetim paneli girişi)

## Sayfalar

| Yol | İçerik |
| --- | --- |
| `/` | Çalışma alanları slaytı, alan listesi, son yazılar, hakkımda, iletişim ve harita |
| `/hakkimda` | Hakkımda metni, özgeçmiş, faaliyet alanları |
| `/calisma-alanlari` | 7 alan, açıklamaları ve başlıca konular |
| `/makaleler` | Makale listesi |
| `/makaleler/[slug]` | Makale detayı |
| `/kvkk`, `/cerez-politikasi` | Yasal metinler (hazırlanacak) |

## Geliştirme

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # üretim derlemesi
```

## İçerik

- `src/content/site.ts` — iletişim bilgileri, menü
- `src/content/areas.ts` — çalışma alanları
- `src/content/about.ts` — hakkımda metni ve özgeçmiş
- `src/content/articles.ts` — **örnek** makaleler (Supabase bağlanınca kaldırılacak)

## Reklam Yasağı notları

TBB Reklam Yasağı Yönetmeliği md. 7 gereği:

- Sitede yalnızca izin verilen bilgiler yer alır (ad, unvan, baro, mesleğe başlama, üniversite, iletişim).
- Arama motoru için anahtar kelime doldurma, yönlendirme kodu ve reklam **kullanılmaz**.
- Çalışma alanlarının yanında "uzmanlık anlamı taşımaz" notu bulunur.
- Her makalenin sonunda "hukuki görüş niteliği taşımaz" notu otomatik eklenir.

## Yapılacaklar

- [ ] Supabase: makaleler tablosu, görsel depolama, yönetim paneli (`/panel`)
- [ ] Yabancı dil bilgisi (Cemre Hanım'dan)
- [ ] Çalışma alanı listesinin netleşmesi (Borçlar / Gayrimenkul Hukuku?)
- [ ] KVKK ve çerez metinleri
- [ ] Domain ve hosting
