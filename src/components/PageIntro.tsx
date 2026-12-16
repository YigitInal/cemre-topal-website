type Props = { label: string; title: string; text: string };

export function PageIntro({ label, title, text }: Props) {
  return (
    <section className="wrap pb-14 pt-16 md:pt-[88px]">
      <div className="flex flex-wrap items-end justify-between gap-8 border-b border-navy pb-12">
        <div className="flex flex-col gap-[18px]">
          <span className="label">{label}</span>
          <h1 className="heading text-[44px] leading-[1.05] md:text-[64px]">{title}</h1>
        </div>
        <p className="max-w-[420px] text-[15px] leading-[1.7] text-muted">{text}</p>
      </div>
    </section>
  );
}
