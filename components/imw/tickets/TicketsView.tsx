"use client";

import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  CATEGORY_LABELS,
  DELEGATE_PASSES,
  PROCESSING_FEE_RATE,
  formatCad,
  verifyAccessCode,
  type PassCategory,
} from "./ticketData";

/* ---------- icons ---------- */
const paths: Record<string, ReactNode> = {
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  ticket: (
    <path d="M3.5 8.5V7a1.5 1.5 0 0 1 1.5-1.5h14A1.5 1.5 0 0 1 20.5 7v1.5a2.5 2.5 0 0 0 0 5V17a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17v-1.5a2.5 2.5 0 0 0 0-5zM14 6v12" />
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </>
  ),
  unlock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 7.6-1.7" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M10.8 12.2 19 4M16 7l2.5 2.5M14 9l2 2" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="m5 12.5 4.2 4.2L19 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  sparkle: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />,
};

function Icon({ name, className = "w-4 h-4" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

type Filter = "all" | PassCategory;
const FILTERS: Filter[] = ["all", "bundle", "conference", "evening", "golf"];
const MAX_QTY = 10;

export default function TicketsView() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "checking" | "error" | "unlocked">("idle");
  const [filter, setFilter] = useState<Filter>("all");
  const [qty, setQty] = useState<Record<string, number>>({});
  const passesRef = useRef<HTMLElement>(null);

  const unlocked = status === "unlocked";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim() || status === "checking") return;
    setStatus("checking");
    const ok = await verifyAccessCode(code);
    setStatus(ok ? "unlocked" : "error");
    if (ok) {
      requestAnimationFrame(() =>
        passesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    }
  };

  const setPassQty = (id: string, next: number) =>
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(MAX_QTY, next)) }));

  const visible = DELEGATE_PASSES.filter((p) => filter === "all" || p.category === filter);

  const lines = useMemo(
    () =>
      DELEGATE_PASSES.filter((p) => (qty[p.id] ?? 0) > 0).map((p) => ({
        ...p,
        qty: qty[p.id],
        total: p.priceCad * qty[p.id],
      })),
    [qty],
  );
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const fee = Math.round(subtotal * PROCESSING_FEE_RATE * 100) / 100;
  const itemCount = lines.reduce((s, l) => s + l.qty, 0);


  return (
    <div className="tk-root w-full bg-white text-[#4a5364]">
      {/* ================= HERO ================= */}
      <section className="tk-hero relative overflow-hidden bg-[#070c16]">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="tk-hero-img" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070c16] via-[#0d1726]/90 to-transparent lg:max-w-[72%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070c16] via-[#03516E]/20 to-transparent" />
          <div className="absolute top-1/4 left-1/5 w-96 h-96 bg-[#03516E]/30 blur-3xl rounded-full" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[4.5vw] w-full pt-20 sm:pt-24 pb-28 sm:pb-32">
          {/* Pass preview (large screens) */}
          <div className="tk-hero-ticket hidden xl:block" aria-hidden="true">
            <div className="tk-hero-ticket-band">
              <div className="imw-logo-box !scale-90 origin-left">
                <span className="imw-logo-top">International</span>
                <span className="imw-logo-bottom">MINING WEEK</span>
              </div>
              <span className="text-[10px] font-extrabold tracking-[0.2em] text-sky-200 uppercase">2027</span>
            </div>
            <div className="p-6">
              <p className="text-[11px] font-extrabold tracking-[0.2em] text-[#005B82] uppercase">Delegate pass</p>
              <p className="mt-1 text-[22px] font-black text-[#131720] tracking-tight">Québec City</p>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  ["Dates", "May 31 – Jun 4"],
                  ["Venue", "QCC"],
                  ["Access", "Delegate"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-400">{k}</p>
                    <p className="mt-1 text-[13px] font-bold text-[#131720]">{v}</p>
                  </div>
                ))}
              </div>
              <div className="tk-perf !mx-[-24px] !my-5" />
              <div className="flex items-center justify-between gap-4">
                <span className="tk-barcode" />
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">No. 2027-0001</span>
              </div>
            </div>
          </div>

          <div className="max-w-3xl">
            <span className="text-slate-300 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase block mb-4">
              Purchase Tickets
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
              Choose Your Week in Québec
            </h1>
            <div className="w-14 h-[3px] bg-[#005B82] my-6 rounded-full" />
            <p className="text-neutral-200 text-base sm:text-lg font-normal leading-relaxed max-w-xl">
              Three conference days, five evenings and a golf day at Canada&rsquo;s premier mining week. Prices
              in Canadian dollars. A 13% processing fee and taxes are added at checkout.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <InfoChip icon="calendar" title="May 31 – June 4, 2027" sub="Monday to Friday" />
              <InfoChip icon="pin" title="Québec City" sub="Québec, Canada" />
              <InfoChip icon="ticket" title={`${DELEGATE_PASSES.length} delegate passes`} sub="Prices in CAD" />
            </div>
          </div>

          {/* Who can buy */}
          <div className="tk-glass mt-10 max-w-[900px] p-6 sm:p-8">
            <p className="text-[12px] font-extrabold tracking-[0.22em] uppercase text-sky-200">Who can buy</p>
            <div className="mt-4 grid gap-5 md:grid-cols-2 md:gap-10 text-[14.5px] leading-[1.7] text-neutral-300">
              <div className="space-y-3">
                <p>
                  <strong className="text-white font-bold">
                    For delegates registered with AMQ, ITFA or another affiliated IMW group.
                  </strong>{" "}
                  Exclusions may apply.
                </p>
                <p>
                  Accredited investor or mining company?{" "}
                  <a
                    className="tk-link-light"
                    href="https://www.themininginvestmentevent.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Register with THE Mining Investment Event
                  </a>
                  .
                </p>
              </div>
              <div className="space-y-3 md:border-l md:border-white/10 md:pl-10">
                <p>Registered for THE Mining Investment Event? These are already included.</p>
                <p>
                  Don&rsquo;t see your group? Ask Jennifer Choi at{" "}
                  <a className="tk-link-light" href="mailto:jchoi@irinc.ca">
                    jchoi@irinc.ca
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#f6f7f9]">
        {/* ================= STEPS ================= */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[4.5vw] relative z-10 -translate-y-1/2">
          <ol className="tk-steps">
            {[
              { n: 1, label: "Enter access code", done: unlocked, active: !unlocked },
              { n: 2, label: "Choose your passes", done: unlocked && itemCount > 0, active: unlocked },
              { n: 3, label: "Secure checkout", done: false, active: unlocked && itemCount > 0 },
            ].map((s) => (
              <li key={s.n} className={`tk-step ${s.active ? "is-active" : ""} ${s.done ? "is-done" : ""}`}>
                <span className="tk-step-dot">{s.done ? <Icon name="check" className="w-3.5 h-3.5" /> : s.n}</span>
                <span>{s.label}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* ================= ACCESS CODE ================= */}
        <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[4.5vw] pt-6 pb-16 sm:pb-20">
          <div className="tk-code-card mx-auto max-w-[640px] p-7 sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <SectionLabel>Delegate access</SectionLabel>
                <h2 className="mt-4 text-2xl sm:text-3xl font-black text-[#131720] tracking-tight">
                  {unlocked ? "Access confirmed" : "Enter your access code"}
                </h2>
                <p className="mt-2 text-[14.5px] text-neutral-500">
                  {unlocked
                    ? "Your delegate rates are unlocked below."
                    : "It’s in your IMW group’s invitation email."}
                </p>
              </div>
              <span className={`tk-seal ${unlocked ? "is-open" : ""}`} aria-hidden="true">
                <Icon name={unlocked ? "unlock" : "key"} className="w-5 h-5" />
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3">
              <label className="tk-input w-full sm:flex-1">
                <Icon name="key" className="w-4 h-4 text-[#005B82] shrink-0" />
                <span className="sr-only">Access code</span>
                <input
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="Access code"
                  autoComplete="off"
                  spellCheck={false}
                  disabled={unlocked}
                  aria-invalid={status === "error"}
                  aria-describedby="tk-code-msg"
                  className="uppercase placeholder:normal-case"
                />
              </label>
              <button type="submit" className="tk-btn" disabled={!code.trim() || status === "checking" || unlocked}>
                {status === "checking" ? (
                  <span className="tk-spinner" aria-label="Checking" />
                ) : unlocked ? (
                  <>
                    Unlocked <Icon name="check" className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Show tickets <Icon name="arrow" className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <p id="tk-code-msg" role="status" className="mt-3 min-h-[20px] text-[13px]">
              {status === "error" && (
                <span className="text-red-600">
                  That code wasn&rsquo;t recognised. Check your invitation email or contact{" "}
                  <a className="tk-link" href="mailto:jchoi@irinc.ca">
                    jchoi@irinc.ca
                  </a>
                  .
                </span>
              )}
            </p>

            <div className="mt-4 pt-5 border-t border-neutral-200 flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] font-medium text-neutral-500">
              <span className="inline-flex items-center gap-1.5">
                <Icon name="shield" className="w-4 h-4 text-[#005B82]" /> Secure checkout
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="ticket" className="w-4 h-4 text-[#005B82]" /> E-tickets by email
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="sparkle" className="w-4 h-4 text-[#005B82]" /> Delegate-only rates
              </span>
            </div>
          </div>
        </section>

        {/* ================= PASSES ================= */}
        <section ref={passesRef} className="pb-20 sm:pb-24 scroll-mt-[90px]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[4.5vw]">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <SectionLabel>IMW 2027 delegate passes</SectionLabel>
                <h2 className="mt-4 text-3xl sm:text-4xl font-black text-[#131720] tracking-tight">Build Your Week</h2>
                <p className="mt-2 max-w-[520px] text-[15px] text-neutral-600">
                  Mix and match conference days, evenings and golf, or take the full week.
                </p>
              </div>
              <div className="tk-tabs" role="tablist" aria-label="Filter passes">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    role="tab"
                    aria-selected={filter === f}
                    onClick={() => setFilter(f)}
                    className={`tk-tab ${filter === f ? "is-active" : ""}`}
                  >
                    {f === "all" ? "All passes" : CATEGORY_LABELS[f]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] items-start">
              {/* Grid */}
              <div className="grid gap-5 sm:grid-cols-2">
                {visible.map((p, i) => {
                  const regular = visible.filter((v) => !v.featured).length;
                  const lone = !p.featured && i === visible.length - 1 && regular % 2 === 1;
                  const q = qty[p.id] ?? 0;
                  const dark = !!p.featured;
                  return (
                    <article
                      key={p.id}
                      className={`tk-pass ${dark ? "is-featured sm:col-span-2" : ""} ${lone ? "sm:col-span-2" : ""} ${q > 0 ? "is-selected" : ""}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className={`tk-cat ${dark ? "!text-sky-200" : ""}`}>{CATEGORY_LABELS[p.category]}</span>
                        {p.tag && <span className={`tk-tag ${dark ? "is-light" : ""}`}>{p.tag}</span>}
                      </div>

                      <h3
                        className={`mt-3 font-black tracking-tight leading-tight ${
                          dark ? "text-white text-2xl sm:text-3xl" : "text-[#131720] text-xl"
                        }`}
                      >
                        {p.name}
                      </h3>

                      <div className={`mt-3 space-y-1.5 text-[13px] ${dark ? "text-neutral-300" : "text-neutral-500"}`}>
                        <p className="flex items-center gap-2">
                          <Icon name="calendar" className={`w-3.5 h-3.5 ${dark ? "text-sky-200" : "text-[#005B82]"}`} /> {p.date}
                        </p>
                        <p className="flex items-center gap-2">
                          <Icon name="pin" className={`w-3.5 h-3.5 ${dark ? "text-sky-200" : "text-[#005B82]"}`} /> {p.venue}
                        </p>
                      </div>

                      <p className={`mt-4 text-[14px] leading-[1.65] ${dark ? "text-neutral-200" : "text-neutral-600"}`}>
                        {p.description}
                      </p>

                      <ul className={`mt-4 grid gap-1.5 text-[13px] ${dark ? "sm:grid-cols-2 text-white" : "text-[#131720]"}`}>
                        {p.includes.map((inc) => (
                          <li key={inc} className="flex items-center gap-2 font-medium">
                            <span className={`tk-check ${dark ? "is-light" : ""}`}>
                              <Icon name="check" className="w-3 h-3" />
                            </span>
                            {inc}
                          </li>
                        ))}
                      </ul>

                      <div className="tk-perf" aria-hidden="true" />

                      <div className="flex items-center justify-between gap-4">
                        <div>
                          {unlocked ? (
                            <>
                              <p className={`tk-price ${dark ? "!text-white" : ""}`}>{formatCad(p.priceCad)}</p>
                              <p className={`text-[11.5px] mt-1 ${dark ? "text-neutral-400" : "text-neutral-400"}`}>
                                per delegate · CAD
                              </p>
                            </>
                          ) : (
                            <p className={`flex items-center gap-2 text-[13px] font-medium ${dark ? "text-neutral-300" : "text-neutral-500"}`}>
                              <Icon name="lock" className="w-3.5 h-3.5" /> Enter code to see price
                            </p>
                          )}
                        </div>

                        {unlocked ? (
                          q === 0 ? (
                            <button className={`tk-btn-outline ${dark ? "is-light" : ""}`} onClick={() => setPassQty(p.id, 1)}>
                              <Icon name="plus" className="w-3.5 h-3.5" /> Add
                            </button>
                          ) : (
                            <div className="tk-stepper" aria-label={`${p.name} quantity`}>
                              <button onClick={() => setPassQty(p.id, q - 1)} aria-label="Remove one">
                                <Icon name="minus" className="w-3.5 h-3.5" />
                              </button>
                              <span aria-live="polite">{q}</span>
                              <button onClick={() => setPassQty(p.id, q + 1)} aria-label="Add one" disabled={q >= MAX_QTY}>
                                <Icon name="plus" className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )
                        ) : (
                          <span className={`tk-lock-badge ${dark ? "is-light" : ""}`} aria-hidden="true">
                            <Icon name="lock" className="w-4 h-4" />
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Summary */}
              <aside className="tk-summary lg:sticky lg:top-[100px]">
                <div className="tk-summary-head">
                  <span className="inline-flex items-center gap-2">
                    <Icon name="ticket" className="w-4 h-4 text-sky-200" /> Your order
                  </span>
                  {itemCount > 0 && (
                    <button className="text-[12px] font-semibold text-sky-200 hover:text-white transition-colors" onClick={() => setQty({})}>
                      Clear
                    </button>
                  )}
                </div>

                <div className="p-6">
                  {lines.length === 0 ? (
                    <div className="py-6 text-center">
                      <span className="tk-summary-empty">
                        <Icon name="ticket" className="w-6 h-6" />
                      </span>
                      <p className="mt-4 text-[14px] text-neutral-500">
                        {unlocked ? "Add a pass to start your order." : "Enter your access code to unlock delegate rates."}
                      </p>
                    </div>
                  ) : (
                    <>
                      <ul className="space-y-4">
                        {lines.map((l) => (
                          <li key={l.id} className="flex justify-between gap-4 text-[14px]">
                            <span className="font-semibold text-[#131720]">
                              {l.name}
                              <span className="block text-[12px] font-normal text-neutral-500">
                                {l.qty} × {formatCad(l.priceCad)}
                              </span>
                            </span>
                            <span className="font-semibold text-[#131720] tabular-nums">{formatCad(l.total)}</span>
                          </li>
                        ))}
                      </ul>

                      <dl className="mt-6 pt-5 border-t border-neutral-200 space-y-2.5 text-[13.5px] text-neutral-600">
                        <div className="flex justify-between">
                          <dt>Subtotal</dt>
                          <dd className="tabular-nums">{formatCad(subtotal)}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt>Processing fee (13%)</dt>
                          <dd className="tabular-nums">{formatCad(fee)}</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt>Taxes</dt>
                          <dd>At checkout</dd>
                        </div>
                      </dl>

                      <div className="mt-5 pt-5 border-t border-neutral-200 flex items-end justify-between">
                        <span className="text-[13px] font-semibold text-[#131720]">
                          Estimated total
                          <span className="block text-[11.5px] font-normal text-neutral-400">before taxes · CAD</span>
                        </span>
                        <span className="tk-price">{formatCad(subtotal + fee)}</span>
                      </div>
                    </>
                  )}

                  <button
                    className="tk-btn w-full mt-6"
                    disabled={!unlocked || itemCount === 0}
                    // TODO: hand the order to the payment provider / checkout endpoint.
                    onClick={() => {}}
                  >
                    Continue to checkout <Icon name="arrow" className="w-4 h-4" />
                  </button>

                  <div className="mt-6 pt-5 border-t border-neutral-200 flex items-start gap-3 text-[12.5px] leading-relaxed text-neutral-500">
                    <Icon name="mail" className="w-4 h-4 mt-0.5 shrink-0 text-[#005B82]" />
                    <p>
                      Group bookings or questions?{" "}
                      <a className="tk-link" href="mailto:jchoi@irinc.ca">
                        Contact Jennifer Choi
                      </a>{" "}
                      or call +1-905-515-3508.
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>

      {/* ================= WEEK AT A GLANCE ================= */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[4.5vw]">
          <div className="text-center max-w-[620px] mx-auto">
            <SectionLabel center>The week at a glance</SectionLabel>
            <h2 className="mt-4 text-3xl sm:text-4xl font-black text-[#131720] tracking-tight">
              Five Days in Québec City
            </h2>
            <p className="mt-2 text-[15px] text-neutral-600">
              From the first tee on Monday to the closing gala, here is how the week unfolds.
            </p>
          </div>

          <ol className="tk-timeline mt-14">
            {WEEK.map((d, i) => (
              <li key={d.day} className="tk-day" style={{ animationDelay: `${i * 80}ms` }}>
                <span className="tk-day-node" aria-hidden="true" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#005B82]">{d.weekday}</p>
                <p className="mt-1 text-4xl font-black text-[#131720] leading-none">{d.day}</p>
                <p className="text-[12px] font-semibold uppercase tracking-wider text-neutral-400 mt-1.5">{d.month}</p>
                <ul className="mt-5 space-y-2.5">
                  {d.items.map((it) => (
                    <li key={it} className="flex gap-2 text-[13.5px] leading-snug text-neutral-700">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#005B82]" />
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-[#f6f7f9] py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-[4.5vw] grid gap-12 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
          <div>
            <SectionLabel>Good to know</SectionLabel>
            <h2 className="mt-4 text-3xl sm:text-4xl font-black text-[#131720] tracking-tight">Ticket Questions</h2>
            <div className="w-14 h-[3px] bg-[#005B82] my-5 rounded-full" />
            <p className="text-[15px] leading-relaxed text-neutral-600">
              Can&rsquo;t find what you need? Our team will help you choose the right passes.
            </p>
            <a href="mailto:jchoi@irinc.ca" className="tk-btn mt-7 !inline-flex">
              <Icon name="mail" className="w-4 h-4" /> Email jchoi@irinc.ca
            </a>
          </div>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <details key={f.q} className="tk-faq" open={i === 0}>
                <summary>
                  {f.q}
                  <span className="tk-faq-icon" aria-hidden="true">
                    <Icon name="plus" className="w-4 h-4" />
                  </span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionLabel({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
      {center && <span className="h-px w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#005B82]/40" />}
      <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#005B82]/[0.08] border border-[#005B82]/20">
        <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2L2 12l10 10 10-10L12 2z" />
        </svg>
        <span className="text-[#005B82] text-[11.5px] sm:text-[12px] font-extrabold tracking-[0.22em] uppercase">
          {children}
        </span>
        <svg className="w-2.5 h-2.5 text-[#005B82] fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2L2 12l10 10 10-10L12 2z" />
        </svg>
      </span>
      {center && <span className="h-px w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#005B82]/40" />}
    </div>
  );
}

function InfoChip({ icon, title, sub }: { icon: keyof typeof paths; title: string; sub: string }) {
  return (
    <div className="tk-chip">
      <span className="tk-chip-icon">
        <Icon name={icon} className="w-[18px] h-[18px]" />
      </span>
      <span>
        <span className="block text-[14px] font-bold text-white">{title}</span>
        <span className="block text-[12px] text-neutral-300">{sub}</span>
      </span>
    </div>
  );
}

// TODO: confirm the day-by-day programme with the agenda team.
const WEEK = [
  { weekday: "Monday", day: "31", month: "May", items: ["Golf Day", "Michael Gentile's Showcase", "Opening Reception"] },
  { weekday: "Tuesday", day: "01", month: "June", items: ["Conference Day 1", "Networking Evening"] },
  { weekday: "Wednesday", day: "02", month: "June", items: ["Conference Day 2", "Networking Evening"] },
  { weekday: "Thursday", day: "03", month: "June", items: ["Conference Day 3", "Closing Gala Dinner"] },
  { weekday: "Friday", day: "04", month: "June", items: ["Site visits — info to come"] },
];

const FAQS = [
  {
    q: "Where do I find my access code?",
    a: "Your access code is in your IMW group's invitation email. If you can't find it, contact Jennifer Choi at jchoi@irinc.ca.",
  },
  {
    q: "I'm registered for THE Mining Investment Event. Do I need these passes?",
    a: "No. These passes are already included with your THE Mining Investment Event registration.",
  },
  {
    q: "What is added at checkout?",
    a: "All prices are in Canadian dollars. A 13% processing fee and applicable taxes are added to your order at checkout.",
  },
  {
    q: "Can I buy passes for colleagues?",
    a: `Yes. You can add up to ${MAX_QTY} of each pass to a single order. For larger group bookings, contact Jennifer Choi at jchoi@irinc.ca or +1-905-515-3508.`,
  },
];
