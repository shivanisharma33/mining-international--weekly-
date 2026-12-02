import React from "react";
import Image from "next/image";

export type SponsorLogo = {
  name: string;
  src: string;
  href?: string;
  className: string;
  isLead?: boolean;
};

export const LEAD_SPONSOR: SponsorLogo = {
  name: "THE Mining Investment Event",
  src: "/MainPageLogo.webp",
  href: "https://www.themininginvestmentevent.com/",
  className: "h-14 sm:h-16 w-auto object-contain",
  isLead: true,
};

export const SPONSORS_LIST: SponsorLogo[] = [
  {
    name: "Mercury Group",
    src: "/assets/images/mg.webp",
    className: "max-h-8 sm:max-h-9 max-w-[140px] object-contain",
  },
  {
    name: "The Prospector News",
    src: "/assets/images/pro.png",
    className: "max-h-10 sm:max-h-11 max-w-[150px] scale-[2.7] object-contain",
  },
  {
    name: "QSL",
    src: "/assets/images/qsl-logo-transparent.png",
    className: "max-h-8 sm:max-h-9 max-w-[130px] object-contain",
  },
  {
    name: "Investissement Québec",
    src: "/assets/images/investissement-quebec-transparent.png",
    className: "max-h-7 sm:max-h-8 max-w-[160px] object-contain",
  },
  {
    name: "McMillan",
    src: "/assets/images/mcm.png",
    className: "max-h-8 sm:max-h-9 max-w-[140px] scale-[1.3] object-contain",
  },
  {
    name: "Air Borealis",
    src: "/assets/images/air-borealis-transparent.png",
    className: "max-h-7 sm:max-h-8 max-w-[170px] scale-[1.15] object-contain",
  },
  {
    name: "Apaton Finance",
    src: "/assets/images/apaton-finance-logo.svg",
    className: "max-h-7 sm:max-h-8 max-w-[145px] object-contain",
  },
  {
    name: "Canadian North",
    src: "/assets/images/Canadian-North-logo-main-rgb-1024x319.png",
    className: "max-h-7 sm:max-h-8 max-w-[150px] object-contain",
  },
  {
    name: "Cassels",
    src: "/assets/images/Cassels-logo-dark.svg",
    className: "max-h-7 sm:max-h-8 max-w-[145px] object-contain",
  },
  {
    name: "Government of Canada",
    src: "/assets/images/government-brand-22.02.svg",
    className: "max-h-12 sm:max-h-14 max-w-[140px] scale-[1.4] object-contain",
  },
  {
    name: "Marsh",
    src: "/assets/images/marsh-logo-transparent.png",
    className: "max-h-6 sm:max-h-7 max-w-[140px] object-contain",
  },
  {
    name: "Crux Investor",
    src: "/assets/images/642e8adf6f6728bf086ca90e_logo.svg",
    className: "max-h-7 sm:max-h-8 max-w-[150px] object-contain",
  },
];

export default function SponsorsShowcase({ bgClass = "bg-white" }: { bgClass?: string }) {
  const fadeFrom = bgClass === "bg-[#fcfdfe]" ? "from-[#fcfdfe]" : "from-white";

  return (
    <div>
      <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8">
        <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#005B82]/40"></div>
        <div className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-1.5 rounded-full bg-[#005B82]/8 border border-[#005B82]/20 shadow-xs backdrop-blur-xs">
          <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M12 2L2 12l10 10 10-10L12 2z" />
          </svg>
          <h3 className="text-[#005B82] text-xs sm:text-[13px] font-extrabold tracking-[0.22em] uppercase">
            SPONSORS
          </h3>
          <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M12 2L2 12l10 10 10-10L12 2z" />
          </svg>
        </div>
        <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#005B82]/40"></div>
      </div>

      {/* First Lead Sponsor: THE Mining Investment Event */}
      <div className="flex flex-col items-center justify-center mb-10">
        <span className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-neutral-500 mb-3">
          Lead Sponsor
        </span>
        <a
          href={LEAD_SPONSOR.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl bg-white border border-neutral-200/90 shadow-sm hover:shadow-lg hover:border-[#005B82]/40 transition-all duration-300 group"
        >
          <Image
            src={LEAD_SPONSOR.src}
            alt={LEAD_SPONSOR.name}
            width={72}
            height={72}
            className="h-14 w-14 sm:h-16 sm:w-16 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="text-left">
            <div className="text-sm sm:text-base font-extrabold text-neutral-900 group-hover:text-[#005B82] transition-colors">
              THE Mining Investment Event
            </div>
            <div className="text-xs font-semibold text-[#005B82] mt-0.5">
              themininginvestmentevent.com →
            </div>
          </div>
        </a>
      </div>

      {/* Auto-scrolling Sponsors Slider */}
      <div className="relative overflow-hidden max-w-6xl mx-auto py-2">
        <div className={`absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r ${fadeFrom} to-transparent z-10 pointer-events-none`}></div>
        <div className={`absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l ${fadeFrom} to-transparent z-10 pointer-events-none`}></div>

        <div className="sponsor-slider-track items-center">
          {/* First set (Lead Sponsor first, followed by sponsors) */}
          <a
            href={LEAD_SPONSOR.href}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 w-36 sm:w-44 lg:w-48 h-20 flex items-center justify-center px-3 transition-transform hover:scale-105"
          >
            <img src={LEAD_SPONSOR.src} alt={LEAD_SPONSOR.name} className={LEAD_SPONSOR.className} />
          </a>
          {SPONSORS_LIST.map((sponsor, idx) => (
            <div
              key={`a-${idx}`}
              className="shrink-0 w-36 sm:w-44 lg:w-48 h-20 flex items-center justify-center px-3 transition-transform hover:scale-105"
            >
              <img src={sponsor.src} alt={sponsor.name} className={sponsor.className} />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          <a
            href={LEAD_SPONSOR.href}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 w-36 sm:w-44 lg:w-48 h-20 flex items-center justify-center px-3 transition-transform hover:scale-105"
          >
            <img src={LEAD_SPONSOR.src} alt={LEAD_SPONSOR.name} className={LEAD_SPONSOR.className} />
          </a>
          {SPONSORS_LIST.map((sponsor, idx) => (
            <div
              key={`b-${idx}`}
              className="shrink-0 w-36 sm:w-44 lg:w-48 h-20 flex items-center justify-center px-3 transition-transform hover:scale-105"
            >
              <img src={sponsor.src} alt={sponsor.name} className={sponsor.className} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
