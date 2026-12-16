"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Area } from "@/content/areas";

const INTERVAL_MS = 6000;

/** Ana sayfadaki çalışma alanları slaytı. 6 sn'de bir döner; oka basınca otomatik geçiş durur. */
export function AreaSlider({ areas }: { areas: Area[] }) {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const count = areas.length;

  useEffect(() => {
    if (!auto) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearInterval(t);
  }, [auto, count]);

  const go = useCallback(
    (delta: number) => {
      setAuto(false);
      setIndex((i) => (i + delta + count) % count);
    },
    [count],
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Çalışma alanları"
      className="relative h-[560px] overflow-hidden bg-navy md:h-[620px]"
    >
      {areas.map((area, i) => {
        const active = i === index;
        return (
          <div
            key={area.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}: ${area.title}`}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-700 ${active ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <Image
              src={area.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: area.imagePosition }}
            />
            {/* Eğik lacivert elips */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[-30%] h-[160%] w-[min(720px,130vw)] -translate-x-1/2 rotate-[14deg] rounded-[50%] bg-navy/90"
            />
            <div className="absolute inset-0 flex items-center justify-center px-6">
              <div className="flex max-w-[440px] flex-col items-center gap-5 text-center text-white">
                <span className="text-xs font-semibold tracking-[0.26em] text-champagne">ÇALIŞMA ALANI</span>
                <h2 className="font-serif text-[40px] font-medium leading-[1.08] tracking-[-0.01em] md:text-[54px]">
                  {area.title}
                </h2>
                <span aria-hidden="true" className="h-px w-12 bg-champagne" />
                <p className="text-base leading-relaxed text-[#DDE2E8] md:text-[17px]">{area.short}</p>
                <Link
                  href={`/calisma-alanlari#${area.slug}`}
                  tabIndex={active ? 0 : -1}
                  className="border-b border-white/60 pb-[3px] text-sm font-semibold text-white hover:text-champagne"
                >
                  Ayrıntılar
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      <div className="absolute bottom-6 right-5 flex items-center gap-4 text-white md:bottom-8 md:right-10">
        <span className="text-sm tabular-nums tracking-[0.08em]" aria-live="polite">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <SliderButton label="Önceki alan" onClick={() => go(-1)}>←</SliderButton>
        <SliderButton label="Sonraki alan" onClick={() => go(1)}>→</SliderButton>
      </div>
    </section>
  );
}

function SliderButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-12 w-12 items-center justify-center rounded-[2px] border border-white/70 bg-navy/35 text-lg text-white transition-colors hover:bg-white hover:text-navy"
    >
      {children}
    </button>
  );
}
