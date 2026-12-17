import Image from "next/image";
import Link from "next/link";
import { AreaSlider } from "@/components/AreaSlider";
import { ContactForm } from "@/components/ContactForm";
import { MapEmbed } from "@/components/MapEmbed";
import { areas } from "@/content/areas";
import { aboutParagraphs } from "@/content/about";
import { formatDate, getArticles } from "@/lib/articles";
import { site } from "@/content/site";

export default async function HomePage() {
  const [featured, ...rest] = await getArticles();
  const others = rest.slice(0, 3);

  return (
    <>
      <AreaSlider areas={areas} />

      {/* Çalışma alanları */}
      <section className="wrap flex flex-wrap gap-x-20 gap-y-12 py-20 md:py-28">
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-[18px] md:max-w-[320px]">
          <span className="label">Çalışma alanları</span>
          <h2 className="heading text-[34px] leading-[1.15] md:text-[40px]">
            Faaliyet gösterilen alanlar
          </h2>
          <p className="text-sm leading-[1.65] text-subtle">
            Bu bilgiler hangi konularda hukuki destek verildiğini açıklamak
            içindir; uzmanlık anlamı taşımaz.
          </p>
          <Link
            href="/calisma-alanlari"
            className="ulink mt-2 self-start text-navy"
          >
            Tüm alanların ayrıntıları
          </Link>
          <div className="relative mt-8 hidden aspect-[4/5] w-full md:block">
            <Image
              src="/images/alanlar-kitaplik.jpg"
              alt=""
              fill
              sizes="320px"
              className="object-cover"
            />
          </div>
        </div>
        <div className="min-w-0 flex-[999_1_600px] border-t border-navy">
          {areas.map((a, i) => (
            <Link
              key={a.slug}
              href={`/calisma-alanlari#${a.slug}`}
              className="group grid grid-cols-[40px_minmax(0,1fr)_24px] items-baseline gap-x-4 gap-y-1 border-b border-line py-[26px] md:grid-cols-[56px_minmax(0,1fr)_minmax(0,1fr)_24px] md:gap-x-6"
            >
              <span className="text-[13px] tabular-nums text-bronze">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="heading text-[24px] leading-[1.2] group-hover:text-bronze md:text-[26px]">
                {a.title}
              </span>
              <span className="col-start-2 text-[15px] leading-[1.55] text-muted md:col-start-auto">
                {a.short}
              </span>
              <span
                aria-hidden="true"
                className="col-start-3 row-start-1 text-navy md:col-start-4"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Son yazılar */}
      {featured && (
        <section className="border-y border-line-soft bg-white">
          <div className="wrap flex flex-col gap-12 py-20 md:py-[104px]">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="flex flex-col gap-3.5">
                <span className="label">Makaleler</span>
                <h2 className="heading text-[34px] md:text-[40px]">
                  Son yazılar
                </h2>
              </div>
              <Link href="/makaleler" className="ulink text-navy">
                Bütün makaleler
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-[72px] gap-y-12">
              <Link
                href={`/makaleler/${featured.slug}`}
                className="group flex min-w-0 flex-[3_1_520px] flex-col gap-[18px] border-t border-navy pt-6"
              >
                <div className="relative mb-2 aspect-video w-full overflow-hidden">
                  <Image
                    src={featured.cover}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="object-cover"
                  />
                </div>
                <span className="text-[13px] text-subtle">
                  {formatDate(featured.date)} · {featured.readingMinutes}{" "}
                  dakikalık okuma
                </span>
                <h3 className="heading text-[30px] leading-[1.2] group-hover:text-bronze md:text-[38px]">
                  {featured.title}
                </h3>
                <p className="max-w-[560px] text-[17px] leading-[1.7] text-muted">
                  {featured.excerpt}
                </p>
                <span className="text-sm font-semibold text-navy">
                  Yazıyı okuyun →
                </span>
              </Link>
              <div className="flex min-w-0 flex-[2_1_320px] flex-col">
                {others.map((a, i) => (
                  <Link
                    key={a.slug}
                    href={`/makaleler/${a.slug}`}
                    className={`group flex flex-col gap-2.5 py-6 ${i === 0 ? "border-t border-navy" : "border-t border-line"} ${
                      i === others.length - 1 ? "border-b border-line" : ""
                    }`}
                  >
                    <span className="text-[13px] text-subtle">
                      {formatDate(a.date)}
                    </span>
                    <h3 className="heading text-[22px] leading-[1.3] group-hover:text-bronze">
                      {a.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Hakkımda */}
      <section className="wrap flex flex-wrap items-center gap-x-20 gap-y-12 py-20 md:py-28">
        <div className="relative aspect-[5/4] min-w-0 flex-[1_1_420px]">
          <Image
            src="/images/hakkimda-masa.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 540px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
          <span className="label">Hakkımda</span>
          <p className="heading text-[26px] leading-[1.4] md:text-[32px]">
            {aboutParagraphs[0]}
          </p>
          <Link href="/hakkimda" className="ulink self-start text-navy">
            Hakkımda daha fazlası
          </Link>
        </div>
      </section>

      {/* İletişim */}
      <section id="iletisim" className="scroll-mt-6 bg-sand">
        <div className="wrap flex flex-wrap gap-14 py-20 md:py-[104px]">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-8">
            <div className="flex flex-col gap-3.5">
              <span className="label">İletişim</span>
              <h2 className="heading text-[34px] md:text-[40px]">
                Ofis ve iletişim bilgileri
              </h2>
            </div>
            <dl className="flex flex-col border-t border-navy">
              <ContactRow label="Telefon">
                <a
                  href={site.phoneHref}
                  className="font-semibold hover:text-bronze"
                >
                  {site.phoneDisplay}
                </a>
              </ContactRow>
              <ContactRow label="WhatsApp">
                <a
                  href={site.whatsappHref}
                  className="font-semibold hover:text-bronze"
                >
                  Mesaj gönderin
                </a>
              </ContactRow>
              <ContactRow label="E-posta">
                <a
                  href={`mailto:${site.email}`}
                  className="break-all hover:text-bronze"
                >
                  {site.email}
                </a>
              </ContactRow>
              <ContactRow label="Adres">
                <span className="leading-relaxed">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city}
                </span>
              </ContactRow>
            </dl>
            <a href={site.whatsappHref} className="btn self-start">
              WhatsApp ile yazın
            </a>
          </div>
          <MapEmbed />
        </div>
        <div
          id="mesaj"
          className="wrap flex scroll-mt-6 flex-wrap gap-x-20 gap-y-10 pb-20 md:pb-[104px]"
        >
          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3.5 md:max-w-[320px]">
            <span className="label">Mesaj</span>
            <h2 className="heading text-[34px] md:text-[40px]">Bize yazın</h2>
            <p className="text-[15px] leading-relaxed text-body">
              Formdan gönderdiğiniz mesaj doğrudan e-posta ile iletilir.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

function ContactRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 border-b border-sand-line py-[18px] md:grid-cols-[140px_minmax(0,1fr)]">
      <dt className="text-[13px] text-subtle">{label}</dt>
      <dd className="text-base text-navy">{children}</dd>
    </div>
  );
}
