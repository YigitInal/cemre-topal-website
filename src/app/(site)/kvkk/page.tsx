import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = { title: "KVKK Aydınlatma Metni", robots: { index: false } };

// TODO: Metin Av. Cemre Topal tarafından hazırlanacak; yayına almadan önce doldurulmalı.
export default function KvkkPage() {
  return (
    <>
      <PageIntro
        label="Yasal"
        title="KVKK Aydınlatma Metni"
        text="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında aydınlatma metni."
      />
      <div className="wrap max-w-[760px] pb-28 text-[17px] leading-[1.8] text-body">
        <p>Bu sayfanın metni hazırlanmaktadır.</p>
      </div>
    </>
  );
}
