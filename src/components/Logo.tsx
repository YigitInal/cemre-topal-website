type Props = {
  tone?: "dark" | "light";
  subtitle?: string;
  size?: "md" | "sm";
};

/** Variation 4 logosu: CEMRE TOPAL / şampanya çizgi / AVUKAT */
export function Logo({ tone = "dark", subtitle = "AVUKAT", size = "md" }: Props) {
  const color = tone === "dark" ? "text-navy" : "text-[#F7F5F0]";
  return (
    <span className={`inline-flex flex-col items-center gap-[7px] ${color}`}>
      <span className={`font-logo leading-none ${size === "md" ? "text-[28px]" : "text-[22px]"} whitespace-nowrap`}>
        CEMRE TOPAL
      </span>
      <span aria-hidden="true" className="h-px w-[56%] bg-champagne" />
      <span className="text-[10px] font-semibold tracking-[0.3em]">{subtitle}</span>
    </span>
  );
}
