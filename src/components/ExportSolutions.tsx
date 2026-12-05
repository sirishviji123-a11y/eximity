import {
  SearchCheck,
  Handshake,
  ClipboardList,
  PackageCheck,
  FileText,
  Container,
  ArrowRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface ExportSolutionItem {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

const EXPORT_SOLUTIONS: ExportSolutionItem[] = [
  {
    number: '01',
    icon: SearchCheck,
    title: 'Product Sourcing',
    description:
      'Structured sourcing from India across diverse product categories based on buyer specifications, commercial requirements, and target destination markets.',
  },
  {
    number: '02',
    icon: Handshake,
    title: 'Supplier Coordination',
    description:
      'Active communication and alignment with Indian suppliers and manufacturers to clarify product details, order timelines, and export readiness.',
  },
  {
    number: '03',
    icon: ClipboardList,
    title: 'Product Enquiry Management',
    description:
      'Organized handling of international buyer enquiries — reviewing specifications, required quantities, and commercial terms with transparent follow-through.',
  },
  {
    number: '04',
    icon: PackageCheck,
    title: 'Export Order Coordination',
    description:
      'End-to-end coordination of confirmed export orders to align production readiness, packaging expectations, and scheduled dispatch milestones.',
  },
  {
    number: '05',
    icon: FileText,
    title: 'Export Documentation Assistance',
    description:
      'Practical assistance in preparing and coordinating essential commercial export paperwork, packing lists, invoices, and shipping documentation.',
  },
  {
    number: '06',
    icon: Container,
    title: 'Shipment Preparation Coordination',
    description:
      'Coordinating export packing requirements, pre-dispatch handover, and international freight arrangements seamlessly with our logistics division.',
  },
];

interface ExportSolutionsProps {
  onStartSourcingEnquiry: () => void;
}

export default function ExportSolutions({ onStartSourcingEnquiry }: ExportSolutionsProps) {
  return (
    <section id="export-solutions" className="bg-surface py-20 lg:py-28">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
              Division 01 · Export &amp; Product Sourcing
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Export Solutions &amp; Product Sourcing from India
            </h2>
            <p className="mt-4 leading-relaxed text-navy-600">
              We act as your dedicated sourcing and export coordination partner in India — helping international buyers
              navigate supplier communication, order readiness, documentation, and dispatch preparation cleanly.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <button
              type="button"
              onClick={onStartSourcingEnquiry}
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-500"
            >
              Start a Product Sourcing Enquiry
              <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXPORT_SOLUTIONS.map(({ number, icon: Icon, title, description }, i) => (
            <Reveal key={title} delay={(i % 3) * 80}>
              <article className="group flex h-full flex-col rounded-xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-navy-900/10">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-brand-500 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-navy-300 transition-colors group-hover:text-brand-600">
                    {number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-navy-900">{title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-600">{description}</p>

                <button
                  type="button"
                  onClick={onStartSourcingEnquiry}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 transition-colors hover:text-brand-700"
                >
                  Discuss Requirement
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
