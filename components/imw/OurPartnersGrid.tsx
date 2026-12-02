"use client";
import React from "react";
import Image from "next/image";
import SponsorsShowcase from "./SponsorsShowcase";

export default function OurPartnersGrid() {
  return (
    <section className="w-full bg-[#fcfdfe] pt-10 sm:pt-14 pb-10 sm:pb-14 transition-colors duration-300">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[4.5vw]">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
            <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#005B82]/40"></div>
            <div className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-1.5 rounded-full bg-[#005B82]/8 border border-[#005B82]/20 shadow-xs backdrop-blur-xs">
              <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12 2L2 12l10 10 10-10L12 2z" />
              </svg>
              <h2 className="text-[#005B82] text-xs sm:text-[13px] font-extrabold tracking-[0.22em] uppercase">
                PARTNERS | PARTENAIRES
              </h2>
              <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12 2L2 12l10 10 10-10L12 2z" />
              </svg>
            </div>
            <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#005B82]/40"></div>
          </div>

          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            International Mining Week showcases a collaboration among key partners and sponsors hosting concurrent activities alongside THE Mining Investment Event.
          </p>
        </div>

        {/* TIER 1: FOUNDING PARTNERS (THE Mining Investment Event First) */}
        <div className="mb-16">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8">
            <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#005B82]/40"></div>
            <div className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-1.5 rounded-full bg-[#005B82]/8 border border-[#005B82]/20 shadow-xs backdrop-blur-xs">
              <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12 2L2 12l10 10 10-10L12 2z" />
              </svg>
              <h3 className="text-[#005B82] text-xs sm:text-[13px] font-extrabold tracking-[0.22em] uppercase">
                FOUNDING PARTNERS
              </h3>
              <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12 2L2 12l10 10 10-10L12 2z" />
              </svg>
            </div>
            <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#005B82]/40"></div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 max-w-6xl mx-auto">
            <a href="https://www.themininginvestmentevent.com/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center p-6 h-32 sm:h-36 w-[280px] sm:w-[310px] bg-white rounded-2xl border border-neutral-200/80 shadow-md transition-all hover:scale-105 hover:shadow-xl hover:border-[#005B82]/40">
              <Image src="/founding_the_event.png" alt="THE Mining Investment Event" width={260} height={95} className="max-h-[90px] max-w-[250px] w-auto object-contain" />
            </a>

            <div className="hidden lg:block h-24 w-[1px] bg-neutral-200"></div>

            <a href="https://amq-inc.com/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center p-6 h-32 sm:h-36 w-[280px] sm:w-[310px] bg-white rounded-2xl border border-neutral-200/80 shadow-md transition-all hover:scale-105 hover:shadow-xl hover:border-[#005B82]/40">
              <Image src="/founding_amq.png" alt="Association minière du Québec" width={260} height={95} className="max-h-[90px] max-w-[250px] w-auto object-contain" />
            </a>

            <div className="hidden lg:block h-24 w-[1px] bg-neutral-200"></div>

            <a href="https://itfa.org/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center p-6 h-32 sm:h-36 w-[280px] sm:w-[310px] bg-white rounded-2xl border border-neutral-200/80 shadow-md transition-all hover:scale-105 hover:shadow-xl hover:border-[#005B82]/40">
              <Image src="/founding_itfa.png" alt="ITFA Logo" width={260} height={95} className="max-h-[90px] max-w-[250px] w-auto object-contain" />
            </a>
          </div>
        </div>

        {/* TIER 2: SPONSORS (Lead Sponsor first) */}
        <SponsorsShowcase bgClass="bg-[#fcfdfe]" />
      </div>
    </section>
  );
}
