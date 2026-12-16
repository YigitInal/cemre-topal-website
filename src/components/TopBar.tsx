import { site } from "@/content/site";

export function TopBar() {
  return (
    <div className="bg-navy text-[13px] text-mist">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5">
        <span>{site.district}</span>
        <span className="flex flex-wrap gap-x-[22px] gap-y-1">
          <a href={site.phoneHref} className="text-white hover:text-champagne">
            {site.phoneDisplay}
          </a>
          <a href={site.whatsappHref} className="text-champagne hover:text-white">
            WhatsApp
          </a>
          <a href={`mailto:${site.email}`} className="hidden text-white hover:text-champagne sm:inline">
            {site.email}
          </a>
        </span>
      </div>
    </div>
  );
}
