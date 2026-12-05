import {
  Ship,
  Plane,
  Truck,
  ArrowDownToLine,
  ArrowUpFromLine,
  Boxes,
  FileCheck2,
  CalendarRange,
  Network,
  ArrowRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface LogisticsService {
  icon: LucideIcon;
  title: string;
  description: string;
  preferredMethod: string;
}

const LOGISTICS_SERVICES: LogisticsService[] = [
  {
    icon: Ship,
    title: 'International Sea Freight',
    description:
      'Coordination of ocean freight shipments across international trade routes for containerized and consolidated commercial cargo.',
    preferredMethod: 'International Sea Freight',
  },
  {
    icon: Plane,
    title: 'International Air Freight',
    description:
      'Arranged international air cargo coordination for time-sensitive commercial shipments requiring structured schedules and documentation.',
    preferredMethod: 'International Air Freight',
  },
  {
    icon: Truck,
    title: 'Road Transportation',
    description:
      'Inland and cross-border road transport coordination connecting factory pickup points, ports, airports, and delivery destinations.',
    preferredMethod: 'Road Transportation',
  },
  {
    icon: ArrowDownToLine,
    title: 'Import Assistance',
    description:
      'Practical coordination support for inbound international shipments, supplier dispatch follow-up, and clearance documentation readiness.',
    preferredMethod: 'Import Assistance',
  },
  {
    icon: ArrowUpFromLine,
    title: 'Export Logistics',
    description:
      'End-to-end export freight coordination aligning pickup scheduling, port or airport handover, and international dispatch.',
    preferredMethod: 'Export Logistics Coordination',
  },
  {
    icon: Boxes,
    title: 'Cargo Handling',
    description:
      'Coordinated cargo handling support including packing guidelines, loading supervision planning, and safe handover across transit points.',
    preferredMethod: 'Multimodal (Sea / Air / Road)',
  },
  {
    icon: FileCheck2,
    title: 'Documentation Assistance',
    description:
      'Customs and trade documentation assistance helping businesses organize commercial invoices, packing lists, and shipping paperwork accurately.',
    preferredMethod: 'Export Logistics Coordination',
  },
  {
    icon: CalendarRange,
    title: 'Shipment Planning',
    description:
      'Structured route evaluation, mode selection guidance, and milestone coordination designed around commercial delivery timelines.',
    preferredMethod: 'Not Sure — Advise Me',
  },
  {
    icon: Network,
    title: 'Supply Chain Support',
    description:
      'Coordinated movement planning across sourcing, transit, and documentation to support reliable cross-border trade operations.',
    preferredMethod: 'Multimodal (Sea / Air / Road)',
  },
];

interface ServicesProps {
  onEnquireLogistics: (shippingMethod?: string) => void;
}

export default function Services({ onEnquireLogistics }: ServicesProps) {
  return (
    <section id="services" className="bg-surface py-20 lg:py-28">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-400">
              Division 02 · Logistics &amp; Freight
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              International Logistics &amp; Freight Services
            </h2>
            <p className="mt-4 leading-relaxed text-navy-600">
              Practical freight coordination, documentation assistance, and shipment planning for exporters, importers,
              manufacturers, and global trade partners moving commercial cargo across international corridors.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <button
              type="button"
              onClick={() => onEnquireLogistics()}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-md shadow-brand-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600"
            >
              Start a Logistics Enquiry
              <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LOGISTICS_SERVICES.map(({ icon: Icon, title, description, preferredMethod }, i) => (
            <Reveal key={title} delay={(i % 3) * 75}>
              <article className="group flex h-full flex-col rounded-xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-xl hover:shadow-navy-900/10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-brand-500 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-600">{description}</p>
                <button
                  type="button"
                  onClick={() => onEnquireLogistics(preferredMethod)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 transition-colors hover:text-brand-700"
                >
                  Enquire About Service
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
