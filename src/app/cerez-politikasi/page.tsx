import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = { title: "Çerez Politikası", robots: { index: false } };

// TODO: Metin Av. Cemre Topal tarafından hazırlanacak. Site şu an çerez kullanmıyor;
// harita yalnızca ziyaretçi "Haritayı göster" dediğinde Google'dan yüklenir.
export default function CookiePage() {
  return (
    <>
      <PageIntro label="Yasal" title="Çerez Politikası" text="Bu sitede kullanılan çerezlere ilişkin bilgilendirme." />
      <div className="wrap max-w-[760px] pb-28 text-[17px] leading-[1.8] text-body">
        <p>Bu sayfanın metni hazırlanmaktadır.</p>
      </div>
    </>
  );
}
