import {
  Layers,
  Globe2,
  LayoutGrid,
  SlidersHorizontal,
  MessageSquareText,
  FileCheck2,
  Compass,
  ArrowRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface Reason {
  icon: LucideIcon;
  title: string;
  description: string;
}

const REASONS: Reason[] = [
  {
    icon: Layers,
    title: 'Export and Logistics Under One Business',
    description:
      'Coordinate Indian product sourcing and international freight under one roof, reducing friction between suppliers, documentation, and shipment handover.',
  },
  {
    icon: Globe2,
    title: 'International Market Focus',
    description:
      'Structured specifically around cross-border trade requirements for overseas buyers, importers, exporters, and manufacturers.',
  },
  {
    icon: LayoutGrid,
    title: 'Multiple Product Categories',
    description:
      'Broad sourcing capability across agricultural, textile, food, engineering, industrial, automotive, home, consumer, and general trade goods.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Customer-Specific Solutions',
    description:
      'Every sourcing brief and freight route is evaluated individually to align commercial terms, packing readiness, and transport mode with your goals.',
  },
  {
    icon: MessageSquareText,
    title: 'Clear Communication',
    description:
      'Direct, responsive communication with our operations team via email, phone, and WhatsApp — keeping decision-makers informed at every milestone.',
  },
  {
    icon: FileCheck2,
    title: 'Documentation Assistance',
    description:
      'Attentive guidance on commercial invoices, packing lists, and customs documentation to help keep export and import processes organized.',
  },
  {
    icon: Compass,
    title: 'Shipment Coordination Support',
    description:
      'Coordinated planning across sea, air, and road transport legs so dispatch preparation and transit handoffs remain aligned.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-navy-900 py-20 lg:py-28">
      <div
        className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-brand-500/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full bg-brand-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="section-shell relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-400">Why Choose Eximity Logistics</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Dependable Trade &amp; Logistics Coordination
          </h2>
          <p className="mt-4 leading-relaxed text-navy-100">
            We focus on what matters most in international trade: practical coordination, transparent communication,
            and aligned support across sourcing and freight.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} delay={(i % 4) * 70}>
              <article className="group flex h-full flex-col rounded-xl border border-white/10 bg-white/[0.05] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/50 hover:bg-white/[0.08]">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-base font-bold text-white">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-navy-100">{description}</p>
              </article>
            </Reveal>
          ))}

          {/* Balanced 8th card — direct business CTA */}
          <Reveal delay={210}>
            <div className="flex h-full flex-col justify-between rounded-xl border border-brand-500/40 bg-gradient-to-br from-brand-500 to-brand-600 p-6 text-white shadow-xl shadow-brand-500/20">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/80">
                  Ready to Collaborate?
                </p>
                <h3 className="mt-3 text-xl font-extrabold leading-snug">
                  Discuss Your Export or Freight Requirement
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                  Share your sourcing brief or shipment route and our operations team will review and respond directly.
                </p>
              </div>
              <a
                href="#quote"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-950"
              >
                Start a Business Enquiry
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
