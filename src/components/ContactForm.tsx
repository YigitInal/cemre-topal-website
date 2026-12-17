"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";

/**
 * İletişim formu — gönderilen mesaj Web3Forms üzerinden Cemre Hanım'ın e-postasına düşer.
 * Anahtar: Vercel'de NEXT_PUBLIC_WEB3FORMS_KEY ortam değişkeni (web3forms.com'dan,
 * av.cemrekahya@gmail.com adına alınır). Anahtar yoksa form e-posta adresine yönlendirir.
 */
// Web3Forms anahtarı herkese açık bir anahtardır (tarayıcı kodunda kullanılması için tasarlanmıştır).
// Mesajlar, anahtarın oluşturulduğu e-posta adresine gider.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "6d07fc06-942e-4dd5-b648-9dcd971b5909";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border border-sand-line bg-paper px-4 py-3 text-base text-navy outline-none transition-colors placeholder:text-subtle/70 focus:border-navy";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // spam botu

    if (!ACCESS_KEY) {
      setStatus("error");
      setError(`Form şu an kullanılamıyor. Lütfen ${site.email} adresine e-posta gönderin.`);
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Web sitesinden yeni mesaj — ${data.get("name")}`,
          from_name: "cemretopal web sitesi",
          name: data.get("name"),
          email: data.get("email"),
          telefon: data.get("phone") || "—",
          konu: data.get("topic") || "—",
          message: data.get("message"),
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError(`Mesajınız gönderilemedi. Lütfen tekrar deneyin veya ${site.email} adresine yazın.`);
    }
  }

  if (status === "sent") {
    return (
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3 border-t border-navy pt-8" role="status">
        <p className="heading text-[26px]">Mesajınız iletildi.</p>
        <p className="text-base leading-relaxed text-body">En kısa sürede e-posta veya telefon ile dönüş yapılacaktır.</p>
        <button type="button" onClick={() => setStatus("idle")} className="ulink mt-2 self-start text-sm">
          Yeni mesaj yazın
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex min-w-0 flex-[999_1_560px] flex-col gap-5 border-t border-navy pt-8" noValidate={false}>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Ad Soyad" htmlFor="cf-name">
          <input id="cf-name" name="name" required autoComplete="name" className={field} />
        </Field>
        <Field label="E-posta" htmlFor="cf-email">
          <input id="cf-email" name="email" type="email" required autoComplete="email" className={field} />
        </Field>
        <Field label="Telefon" optional htmlFor="cf-phone">
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </Field>
        <Field label="Konu" optional htmlFor="cf-topic">
          <input id="cf-topic" name="topic" className={field} />
        </Field>
      </div>
      <Field label="Mesajınız" htmlFor="cf-message">
        <textarea id="cf-message" name="message" required rows={6} className={`${field} resize-y`} />
      </Field>

      {/* bal küpü: insanlar görmez, botlar doldurur */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <label className="flex items-start gap-3 text-sm leading-relaxed text-body">
        <input type="checkbox" name="kvkk" required className="mt-1 size-4 shrink-0 accent-navy" />
        <span>
          <Link href="/kvkk" className="ulink" target="_blank">KVKK Aydınlatma Metni</Link>’ni okudum; iletişim
          talebimin yanıtlanması için bilgilerimin işlenmesini anlıyorum.
        </span>
      </label>

      <p className="text-[13px] leading-relaxed text-subtle">
        Lütfen bu formda dava dosyası, kimlik bilgisi gibi gizli ya da ayrıntılı bilgiler paylaşmayın. Form üzerinden
        gönderilen mesajlar avukat–müvekkil ilişkisi kurmaz.
      </p>

      {status === "error" && (
        <p className="text-sm text-[#9b2c2c]" role="alert">{error}</p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn self-start disabled:opacity-60">
        {status === "sending" ? "Gönderiliyor…" : "Mesajı gönder"}
      </button>
    </form>
  );
}

function Field({ label, optional, htmlFor, children }: { label: string; optional?: boolean; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-[13px] text-subtle">
        {label}
        {optional && <span className="text-subtle/70"> (isteğe bağlı)</span>}
      </label>
      {children}
    </div>
  );
}
