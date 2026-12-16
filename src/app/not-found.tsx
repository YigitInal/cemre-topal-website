import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex flex-col items-start gap-6 py-32">
      <span className="label">404</span>
      <h1 className="heading text-[44px] leading-tight md:text-[56px]">Aradığınız sayfa bulunamadı</h1>
      <Link href="/" className="ulink text-navy">
        Ana sayfaya dönün
      </Link>
    </section>
  );
}
