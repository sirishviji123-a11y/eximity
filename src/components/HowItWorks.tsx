import { ArrowRight, PackageCheck, Ship } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface TimelineStep {
  step: string;
  title: string;
  detail: string;
}

const EXPORT_STEPS: TimelineStep[] = [
  {
    step: '01',
    title: 'Product Enquiry',
    detail: 'Share your required product category, specifications, quantity, and destination country.',
  },
  {
    step: '02',
    title: 'Sourcing Discussion',
    detail: 'We review requirements, clarify commercial expectations, and coordinate supplier alignment in India.',
  },
  {
    step: '03',
    title: 'Quotation',
    detail: 'Receive a structured commercial quotation aligned with your product and trade terms.',
  },
  {
    step: '04',
    title: 'Export Preparation',
    detail: 'Coordinate order readiness, export packaging guidelines, and trade documentation assistance.',
  },
  {
    step: '05',
    title: 'Shipment Arrangements',
    detail: 'Organize international freight coordination and handover through the chosen shipping mode.',
  },
];

const LOGISTICS_STEPS: TimelineStep[] = [
  {
    step: '01',
    title: 'Shipment Enquiry',
    detail: 'Submit origin, destination, cargo type, approximate weight, and preferred shipping method.',
  },
  {
    step: '02',
    title: 'Requirement Assessment',
    detail: 'Evaluate route options, cargo handling considerations, and scheduling requirements.',
  },
  {
    step: '03',
    title: 'Service Discussion',
    detail: 'Confirm suitable sea, air, or road transportation coordination options and commercial terms.',
  },
  {
    step: '04',
    title: 'Documentation',
    detail: 'Assist in organizing commercial and customs paperwork needed for smooth export or import clearance.',
  },
  {
    step: '05',
    title: 'Shipment Coordination',
    detail: 'Coordinate pickup, transit milestones, and delivery communication with clear updates throughout.',
  },
];

interface HowItWorksProps {
  onSelectDivisionEnquiry: (division: 'sourcing' | 'logistics') => void;
}

export default function HowItWorks({ onSelectDivisionEnquiry }: HowItWorksProps) {
  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">How It Works</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Clear, Structured Trade &amp; Freight Coordination
          </h2>
          <p className="mt-4 leading-relaxed text-navy-600">
            Whether you are sourcing products from India or planning an international cargo movement, our workflows keep
            every stage organized and transparent.
          </p>
        </Reveal>

        <div className="mt-14 space-y-10">
          {/* Timeline 1: Export & Product Sourcing */}
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-navy-100 bg-surface p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-navy-100 pb-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white shadow-md shadow-brand-500/25">
                    <PackageCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Division 01 Workflow</p>
                    <h3 className="text-xl font-extrabold text-navy-900">Export &amp; Product Sourcing Process</h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectDivisionEnquiry('sourcing')}
                  className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-500"
                >
                  Start Export Enquiry
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <ol className="mt-8 grid gap-5 md:grid-cols-5">
                {EXPORT_STEPS.map((item, idx) => (
                  <li key={item.step} className="relative flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-extrabold text-brand-400">
                        {item.step}
                      </span>
                      {idx < EXPORT_STEPS.length - 1 && (
                        <span
                          className="hidden h-0.5 flex-1 bg-gradient-to-r from-brand-500 to-navy-200 md:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h4 className="mt-4 text-base font-bold text-navy-900">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-600">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* Timeline 2: Logistics & Freight */}
          <Reveal delay={100}>
            <div className="overflow-hidden rounded-2xl border border-navy-100 bg-navy-900 p-6 text-white sm:p-8 lg:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white shadow-md shadow-brand-500/25">
                    <Ship className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">Division 02 Workflow</p>
                    <h3 className="text-xl font-extrabold text-white">Logistics &amp; Freight Process</h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectDivisionEnquiry('logistics')}
                  className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-600"
                >
                  Start Logistics Enquiry
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <ol className="mt-8 grid gap-5 md:grid-cols-5">
                {LOGISTICS_STEPS.map((item, idx) => (
                  <li key={item.step} className="relative flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-extrabold text-white">
                        {item.step}
                      </span>
                      {idx < LOGISTICS_STEPS.length - 1 && (
                        <span
                          className="hidden h-0.5 flex-1 bg-gradient-to-r from-brand-500 to-white/20 md:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h4 className="mt-4 text-base font-bold text-white">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-100">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
