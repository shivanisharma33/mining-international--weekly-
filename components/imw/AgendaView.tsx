"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  fetchAgendas,
  IMW_AGENDA_PUBLISH_TO,
  type StrapiAgenda,
} from "@/lib/api/agendas";
import { filterByPublishTo } from "@/lib/api/client";

type IMWWeekEvent = {
  id: string;
  order: string;
  badge: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image?: string;
  imageAlt?: string;
  isLogoPlaceholder?: boolean;
  contactEmail?: string;
  contactLabel?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

const IMW_2027_EVENTS: IMWWeekEvent[] = [
  {
    id: "site-visits",
    order: "01",
    badge: "Info to Come",
    title: "Site Visits",
    date: "Info to Come",
    location: "In & Around Québec City",
    description:
      "We will list the participating site visits here as details are confirmed. Check back for participating operations, tour schedules, and coreshack visits.",
    image: "/site_visits_coreshack.jpg",
    imageAlt: "Geologist examining drill core samples in a coreshack",
  },
  {
    id: "golf-tournament",
    order: "02",
    badge: "May 31, 2027",
    title: "Golf Tournament",
    date: "Monday, May 31, 2027",
    location: "Québec City Area",
    description:
      "Kick off International Mining Week on the course with industry peers and partners. Interested parties please contact Jen for tournament details and participation.",
    image: "/golf_featured_event.jpg",
    imageAlt: "Championship golf course fairway and green in Québec",
    contactEmail: "jchoi@irinc.ca",
    contactLabel: "Interested parties contact Jen (jchoi@irinc.ca)",
  },
  {
    id: "michael-gentile-showcase",
    order: "03",
    badge: "May 31, 2027",
    title: "Michael Gentile's Showcase",
    date: "Monday, May 31, 2027",
    location: "Québec City, QC",
    description:
      "An exclusive showcase hosted by Michael Gentile as part of International Mining Week 2027 programming.",
    isLogoPlaceholder: true,
  },
  {
    id: "plenary-sessions",
    order: "04",
    badge: "June 1–2, 2027",
    title: "Plenary Sessions",
    date: "June 1 – 2, 2027",
    location: "Québec City Convention Centre (QCC) — 200 Level",
    description:
      "Two full days of plenary sessions, keynotes, and industry panels taking place on the 200 level of the Québec City Convention Centre.",
    image: "/our_mission_networking.png",
    imageAlt: "Industry leaders networking during International Mining Week plenary sessions",
    ctaHref: "#agPdf",
    ctaLabel: "Click to Agenda",
  },
];

export default function AgendaView() {
  // Strapi state
  const [strapiAgendas, setStrapiAgendas] = useState<StrapiAgenda[]>([]);
  const [error, setError] = useState<string | null>(null);

  const loadAgendas = useCallback(async () => {
    setError(null);
    try {
      const data = await fetchAgendas(IMW_AGENDA_PUBLISH_TO);
      // Client-side safety guarantee: only International Mining Week
      setStrapiAgendas(filterByPublishTo(data, IMW_AGENDA_PUBLISH_TO));
    } catch (err) {
      if (process.env.NODE_ENV !== "production") {
        console.error("[AgendaView] Failed to fetch agendas from Strapi:", err);
      }
      setError("Unable to load agendas from server at this time.");
    }
  }, []);

  useEffect(() => {
    loadAgendas();
  }, [loadAgendas]);

  // Enforce IMW source filter
  const imwAgendas = filterByPublishTo(strapiAgendas, IMW_AGENDA_PUBLISH_TO);
  const primaryStrapiAgenda = imwAgendas[0] || null;

  const livePdfUrl = primaryStrapiAgenda?.pdfFile?.url;
  const livePdfName = primaryStrapiAgenda?.pdfFile?.name || "IMW-2027-Official-Agenda.pdf";

  const handleDownloadPdf = (e?: React.MouseEvent) => {
    if (!livePdfUrl) return;
    if (e) e.preventDefault();
    const link = document.createElement("a");
    link.href = livePdfUrl;
    link.download = livePdfName;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="pview on" id="pv-agenda">
      {/* AGENDA HERO */}
      <section className="relative w-full min-h-[480px] sm:min-h-[520px] flex items-center bg-[#070c16] pt-24 sm:pt-28 pb-20 sm:pb-24 overflow-hidden">
        {/* Background Image & Gradients */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-700 opacity-95"
            style={{ backgroundImage: "url('/imw_hero.png')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#070c16] via-[#0d1726]/90 to-transparent max-w-[70%]"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#070c16] via-[#03516E]/20 to-transparent"></div>
            <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#03516E]/30 blur-3xl rounded-full pointer-events-none"></div>
          </div>
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[4.5vw] w-full text-left">
          <div className="max-w-3xl">
            <span className="text-slate-300 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase block mb-4">
              AGENDA
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-4">
              What&apos;s Happening IMW 2027
            </h1>
            <div className="w-14 h-[3px] bg-[#005B82] my-5 rounded-full"></div>
            <p className="text-neutral-200 text-sm sm:text-base md:text-lg font-normal max-w-xl leading-relaxed mb-8">
              Explore the order of events happening in and around Québec City during International Mining{"\u00a0"}Week.
            </p>
            <div className="ag-hero-btns flex flex-wrap items-center gap-3">
              <a className="btn-red flex items-center gap-2" href="#agPdf">
                <img src="/icons/calendar.png" alt="Calendar" className="w-5 h-5 object-contain shrink-0 brightness-0 invert" />
                <span>VIEW 2027 AGENDA (PDF)</span>
              </a>
              {livePdfUrl && (
                <button className="btn-ghost flex items-center gap-2" onClick={handleDownloadPdf}>
                  <img src="/icons/download.svg" alt="Download" className="w-5 h-5 object-contain shrink-0 brightness-0 invert" />
                  <span>DOWNLOAD AGENDA</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* AGENDA MAIN */}
      <section className="agenda-main pt-10 sm:pt-14 pb-16 sm:pb-20 lg:pb-24">
        {/* WHAT'S HAPPENING IMW 2027 */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[4.5vw] mb-12 sm:mb-16">
          <div className="text-center mb-8 sm:mb-10">
            <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
              <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#005B82]/40"></div>
              <div className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-1.5 rounded-full bg-[#005B82]/8 border border-[#005B82]/20 shadow-xs backdrop-blur-xs">
                <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M12 2L2 12l10 10 10-10L12 2z" />
                </svg>
                <h2 className="text-[#005B82] text-xs sm:text-[13px] font-extrabold tracking-[0.22em] uppercase">
                  WHAT&apos;S HAPPENING IMW 2027
                </h2>
                <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M12 2L2 12l10 10 10-10L12 2z" />
                </svg>
              </div>
              <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#005B82]/40"></div>
            </div>
            <p className="text-xs sm:text-sm font-medium text-neutral-600 max-w-2xl mx-auto leading-relaxed">
              Events taking place in and around Québec City throughout International Mining Week (May 31 – June 4, 2027).
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {IMW_2027_EVENTS.map((evt) => (
              <div
                key={evt.id}
                id={evt.id}
                className="bg-white border border-neutral-200/90 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 group"
              >
                {/* Visual Column */}
                <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[280px] overflow-hidden bg-[#070c16]">
                  {evt.isLogoPlaceholder ? (
                    <div className="w-full h-full min-h-[240px] lg:min-h-[280px] bg-gradient-to-br from-[#070c16] via-[#0d1726] to-[#03516E] flex items-center justify-center p-8">
                      <div className="border-2 border-white/80 rounded-lg px-7 py-6 text-center bg-[#03516E]/40 backdrop-blur-xs shadow-xl">
                        <div className="w-12 h-12 rounded-full border-2 border-white/80 flex items-center justify-center mx-auto mb-3 text-white font-black text-lg tracking-wider">
                          MG
                        </div>
                        <div className="text-white text-base sm:text-lg font-black tracking-wide uppercase">
                          Michael Gentile&apos;s
                        </div>
                        <div className="text-sky-200 text-xs sm:text-sm font-bold tracking-[0.22em] uppercase mt-0.5">
                          Showcase
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <img
                        src={evt.image}
                        alt={evt.imageAlt || evt.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                    </>
                  )}

                  {/* Order & Date/Status Badge */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 rounded-full bg-[#03516E] border border-white/25 text-white text-[11px] font-extrabold tracking-wider uppercase shadow-md">
                    <span className="text-sky-200">{evt.order}</span>
                    <span className="opacity-50">•</span>
                    <span>{evt.badge}</span>
                  </div>
                </div>

                {/* Content Column */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-[#131720] tracking-tight leading-tight mb-3 group-hover:text-[#005B82] transition-colors duration-300">
                      {evt.title}
                    </h3>

                    <div className="space-y-2.5">
                      {/* Date */}
                      <div className="flex items-center gap-2.5 text-neutral-800 font-semibold text-xs sm:text-sm">
                        <div className="w-8 h-8 rounded-lg bg-[#005B82]/10 text-[#005B82] flex items-center justify-center shrink-0">
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                        </div>
                        <span>{evt.date}</span>
                      </div>

                      {/* Location */}
                      <div className="flex items-center gap-2.5 text-neutral-800 font-semibold text-xs sm:text-sm">
                        <div className="w-8 h-8 rounded-lg bg-[#005B82]/10 text-[#005B82] flex items-center justify-center shrink-0">
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                        </div>
                        <span>{evt.location}</span>
                      </div>

                      {/* Contact (Golf Tournament) */}
                      {evt.contactEmail && (
                        <div className="flex items-center gap-2.5 text-neutral-800 font-semibold text-xs sm:text-sm">
                          <div className="w-8 h-8 rounded-lg bg-[#005B82]/10 text-[#005B82] flex items-center justify-center shrink-0">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="3" y="5" width="18" height="14" rx="2" />
                              <polyline points="3 7 12 13 21 7" />
                            </svg>
                          </div>
                          <a
                            href={`mailto:${evt.contactEmail}`}
                            className="text-[#005B82] hover:underline font-bold"
                          >
                            {evt.contactLabel}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-100">
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed font-normal">
                      {evt.description}
                    </p>

                    {evt.ctaHref && evt.ctaLabel && (
                      <div className="mt-4">
                        <a
                          href={evt.ctaHref}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#005B82] text-white text-xs font-extrabold tracking-wider uppercase shadow-md hover:bg-[#004766] hover:shadow-lg hover:gap-3 transition-all duration-300 group/btn"
                        >
                          <span>{evt.ctaLabel}</span>
                          <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* OFFICIAL SCHEDULE — PDF Section */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[4.5vw] mt-10 sm:mt-14" id="agPdf">
          <div className="text-center mb-6 sm:mb-8">
            <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
              <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#005B82]/40"></div>
              <div className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-1.5 rounded-full bg-[#005B82]/8 border border-[#005B82]/20 shadow-xs backdrop-blur-xs">
                <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M12 2L2 12l10 10 10-10L12 2z" />
                </svg>
                <h2 className="text-[#005B82] text-xs sm:text-[13px] font-extrabold tracking-[0.22em] uppercase">
                  OFFICIAL SCHEDULE
                </h2>
                <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M12 2L2 12l10 10 10-10L12 2z" />
                </svg>
              </div>
              <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#005B82]/40"></div>
            </div>
            <p className="text-xs sm:text-sm font-medium text-neutral-600 max-w-2xl mx-auto leading-relaxed">
              Tickets for THE Mining Investment Event, ITFA and QMA are available at
              <br />
              <a href="https://www.themininginvestmentevent.com/" target="_blank" rel="noopener noreferrer" className="font-bold text-[#005B82] hover:underline">
                themininginvestmentevent.com
              </a>
              ,{" "}
              <a href="https://itfa.org/" target="_blank" rel="noopener noreferrer" className="font-bold text-[#005B82] hover:underline">
                itfa.org
              </a>{" "}
              and{" "}
              <a href="https://amq-inc.com/" target="_blank" rel="noopener noreferrer" className="font-bold text-[#005B82] hover:underline">
                amq-inc.com
              </a>
              .
            </p>
          </div>

          {/* Live Strapi Agenda metadata banner if present */}
          {primaryStrapiAgenda && (
            <div className="mb-6 p-4 rounded-2xl bg-sky-50 border border-sky-200/80 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-extrabold text-[#005B82] uppercase tracking-wider block">
                  Live Event Schedule (Strapi)
                </span>
                <span className="text-sm font-bold text-neutral-900">
                  {primaryStrapiAgenda.title}
                </span>
                {primaryStrapiAgenda.eventDate && (
                  <span className="text-xs text-neutral-600 ml-2">
                    • {primaryStrapiAgenda.eventDate}
                  </span>
                )}
                {primaryStrapiAgenda.city && (
                  <span className="text-xs text-neutral-600 ml-1">
                    • {primaryStrapiAgenda.city}, {primaryStrapiAgenda.country}
                  </span>
                )}
              </div>
              {livePdfUrl && (
                <a
                  href={livePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#005B82] hover:bg-[#004766] text-white text-xs font-bold rounded-lg uppercase tracking-wider transition-all inline-flex items-center gap-2"
                >
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" stroke="currentColor" className="w-4 h-4">
                    <path d="M12 4v11M7.5 11.5L12 16l4.5-4.5M5 19.5h14" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>Download Official PDF</span>
                </a>
              )}
            </div>
          )}

          {error && (
            <div className="mb-6 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs text-center">
              {error}
            </div>
          )}

          {livePdfUrl ? (
            <div className="bg-white border border-neutral-200/90 rounded-3xl overflow-hidden shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-[#03516E] text-white">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-sky-200">
                    IMW 2027 Agenda PDF
                  </span>
                </div>
                <a
                  href={livePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-[#03516E] hover:bg-[#e6eff4] text-xs font-extrabold uppercase tracking-wider transition-all"
                >
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" stroke="currentColor" className="w-4 h-4">
                    <path d="M12 4v11M7.5 11.5L12 16l4.5-4.5M5 19.5h14" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>Download 2027 PDF</span>
                </a>
              </div>
              <iframe
                src={livePdfUrl}
                title="IMW 2027 Official Agenda PDF"
                className="w-full h-[780px] border-0 bg-neutral-100"
              />
            </div>
          ) : (
            <div className="bg-white border border-neutral-200/90 rounded-3xl p-8 sm:p-12 shadow-lg text-center max-w-4xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-[#005B82]/10 text-[#005B82] flex items-center justify-center mx-auto mb-5">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                  <text x="6.5" y="16.5" fontFamily="sans-serif" fontSize="6" fontWeight="900" fill="currentColor" stroke="none">PDF</text>
                </svg>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#005B82]/10 border border-[#005B82]/20 text-[#005B82] text-[11px] font-extrabold tracking-[0.2em] uppercase mb-3">
                2027 Agenda PDF · Coming Soon
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#131720] tracking-tight mb-3">
                IMW 2027 Official Agenda (PDF)
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-6">
                The complete International Mining Week 2027 schedule PDF (May 31 – June 4, 2027 in Québec City) will be posted here as soon as it is finalized.
              </p>
              <div className="inline-flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-semibold text-neutral-700 bg-neutral-50 border border-neutral-200 rounded-xl px-5 py-3">
                <span>For 2027 program inquiries, contact</span>
                <a href="mailto:jchoi@irinc.ca" className="font-bold text-[#005B82] hover:underline">
                  jchoi@irinc.ca
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
