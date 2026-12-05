import { ArrowRight, Globe2, PackageCheck, Ship, CheckCircle2 } from 'lucide-react';
import { COMPANY } from '@/config/company';

interface HeroProps {
  onSelectDivisionEnquiry: (division: 'sourcing' | 'logistics') => void;
}

const CAPABILITY_TICKER = [
  'Export & Product Sourcing',
  'International Sea Freight',
  'International Air Freight',
  'Road Transportation Coordination',
  'Supplier Coordination',
  'Import Assistance',
  'Customs Documentation Support',
  'Shipment Planning',
];

export default function Hero({ onSelectDivisionEnquiry }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-navy-900">
      {/* Background trade & shipping imagery with layered dark navy corporate gradient */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/images/hero-shipping.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/92 to-navy-900/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/50" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.05]">
          <defs>
            <pattern id="hero-grid" width="52" height="52" patternUnits="userSpaceOnUse">
              <path d="M 52 0 L 0 0 0 52" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[440px] w-[440px] rounded-full bg-brand-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-[360px] w-[360px] rounded-full bg-brand-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="section-shell relative py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left editorial headline block */}
          <div className="animate-fade-in-up lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-400">
              <Globe2 className="h-3.5 w-3.5" />
              {COMPANY.name}
            </span>

            <p className="mt-5 text-sm font-bold uppercase tracking-[0.14em] text-brand-400 sm:text-base">
              Your Gateway to International Trade &amp; Logistics.
            </p>

            <h1 className="mt-3 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl xl:text-[3.5rem]">
              Connecting Indian Businesses to{' '}
              <span className="relative inline-block text-brand-500">
                Global Markets.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 240 9"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 7C65 2 175 2 238 7"
                    stroke="#FF9A23"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.65"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-100 sm:text-lg">
              From product sourcing and export coordination to international freight solutions, Eximity Logistics
              supports businesses in navigating global trade with clarity, coordination and confidence.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#export-solutions"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-xl hover:shadow-brand-500/40"
              >
                Explore Our Solutions
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#quote"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.04] px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-500/10 hover:text-brand-400"
              >
                Start a Business Enquiry
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-xs font-semibold text-navy-100 sm:text-sm">
              {[
                'Two Integrated Business Divisions',
                'Export & Import Coordination',
                'International Trade & Freight Support',
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-500" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Two prominent Business Division cards */}
          <div className="animate-fade-in-up space-y-5 lg:col-span-5" style={{ animationDelay: '120ms' }}>
            {/* Division 1 Card */}
            <article className="group relative overflow-hidden rounded-2xl border border-white/15 bg-navy-900/80 p-6 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/60 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400 ring-1 ring-brand-500/30 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  <PackageCheck className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-100">
                  Division 01
                </span>
              </div>

              <h2 className="mt-5 text-lg font-extrabold tracking-tight text-white sm:text-xl">
                EXPORT &amp; PRODUCT SOURCING
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-100">
                Connect international buyers with product sourcing opportunities from India.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                <a
                  href="#export-solutions"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-400 transition-colors hover:text-brand-300"
                >
                  Explore Export Solutions
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectDivisionEnquiry('sourcing')}
                  className="text-xs font-semibold text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-brand-400"
                >
                  Product Sourcing Form
                </button>
              </div>
            </article>

            {/* Division 2 Card */}
            <article className="group relative overflow-hidden rounded-2xl border border-white/15 bg-navy-900/80 p-6 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/60 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400 ring-1 ring-brand-500/30 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  <Ship className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-100">
                  Division 02
                </span>
              </div>

              <h2 className="mt-5 text-lg font-extrabold tracking-tight text-white sm:text-xl">
                LOGISTICS &amp; FREIGHT
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-100">
                Support businesses with international freight, transportation and shipment coordination.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                <a
                  href="#services"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-400 transition-colors hover:text-brand-300"
                >
                  Explore Logistics Services
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectDivisionEnquiry('logistics')}
                  className="text-xs font-semibold text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-brand-400"
                >
                  Logistics Enquiry Form
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Capability ticker */}
      <div className="relative border-t border-white/10 bg-navy-950/75 py-4" aria-hidden="true">
        <div className="flex overflow-hidden">
          <div className="flex min-w-full shrink-0 animate-marquee items-center gap-12 whitespace-nowrap px-6 text-xs font-bold uppercase tracking-[0.22em] text-navy-200">
            {Array.from({ length: 2 }).map((_, dup) => (
              <span key={dup} className="flex items-center gap-12">
                {CAPABILITY_TICKER.map((item) => (
                  <span key={`${dup}-${item}`} className="flex items-center gap-12">
                    {item}
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
