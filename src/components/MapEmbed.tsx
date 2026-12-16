"use client";

import { useState } from "react";
import { site } from "@/content/site";

/**
 * Harita, ziyaretçi "Haritayı göster" deyince yüklenir.
 * Böylece Google'a ve çerezlerine onay olmadan istek gitmez (KVKK / çerez politikası).
 */
export function MapEmbed() {
  const [show, setShow] = useState(false);

  return (
    <div className="relative min-h-[440px] min-w-0 flex-[1_1_420px] overflow-hidden bg-[#E6DFD2] text-navy">
      {show ? (
        <iframe
          title="Ofis konumu — Google Haritalar"
          src={site.map.embedUrl}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(#D9D0C1 1px, transparent 1px), linear-gradient(90deg, #D9D0C1 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 32"
            className="absolute left-1/2 top-[30%] md:top-[38%] h-12 w-9 -translate-x-1/2 -translate-y-full"
          >
            <path d="M12 1C6 1 1.5 5.6 1.5 11.4 1.5 19 12 31 12 31s10.5-12 10.5-19.6C22.5 5.6 18 1 12 1z" fill="#14243A" />
            <circle cx="12" cy="11.5" r="4" fill="#C5AE86" />
          </svg>
          <button
            type="button"
            onClick={() => setShow(true)}
            className="absolute left-1/2 top-[34%] md:top-[44%] -translate-x-1/2 border border-navy bg-paper/90 px-4 py-2 text-[13px] font-semibold hover:bg-navy hover:text-white"
          >
            Haritayı göster
          </button>
        </>
      )}

      <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-4 bg-paper px-7 py-6">
        <span className="flex flex-col gap-1.5">
          <span className="font-serif text-[22px] font-medium">{site.address.building}</span>
          <span className="text-sm leading-normal text-muted">
            {site.address.line1}, Ofis No:42
            <br />
            {site.address.city}
          </span>
        </span>
        <a href={site.map.openUrl} target="_blank" rel="noopener noreferrer" className="ulink">
          Google Haritalar&apos;da aç ↗
        </a>
      </div>
    </div>
  );
}
