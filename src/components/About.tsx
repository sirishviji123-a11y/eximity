import { Target, Eye, Compass, Layers, Globe2, ArrowLeftRight, Factory, Ship } from 'lucide-react';
import Reveal from '@/components/Reveal';

const PILLARS = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To simplify cross-border trade by delivering structured product sourcing from India, dependable export coordination, and responsive international logistics support.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To stand as a trusted trade and logistics solutions partner connecting Indian suppliers and global buyers through transparent coordination and commercial integrity.',
  },
  {
    icon: Compass,
    title: 'Our Approach',
    text: 'Every enquiry begins with careful requirement assessment, clear communication, coordinated documentation, and structured handoffs from origin preparation through international transit.',
  },
  {
    icon: Layers,
    title: 'Our Business Divisions',
    text: 'We operate through two complementary divisions — Export & Product Sourcing and Logistics & Freight — allowing businesses to engage us for sourcing, freight coordination, or both.',
  },
];

const TARGET_CUSTOMERS = [
  {
    icon: Globe2,
    title: 'International Product Buyers',
    description: 'Overseas buyers seeking structured multi-category product sourcing and export coordination from India.',
  },
  {
    icon: ArrowLeftRight,
    title: 'Importers & Exporters',
    description: 'Trading firms requiring coordinated export preparation, import assistance, and documentation support.',
  },
  {
    icon: Factory,
    title: 'Manufacturers',
    description: 'Indian and international manufacturers needing reliable trade coordination and freight planning for cross-border shipments.',
  },
  {
    icon: Ship,
    title: 'Businesses Requiring Freight & Logistics',
    description: 'Commercial organizations looking for sea, air, and road transportation coordination with clear shipment communication.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          {/* Editorial trade imagery */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -left-3 -top-3 h-full w-full rounded-2xl bg-brand-500/12" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-2xl border border-navy-100 bg-navy-900 shadow-2xl shadow-navy-900/15">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/images/about-trade.jpg"
                    alt="International container port and air cargo coordination"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="border-t border-white/10 bg-navy-900 px-6 py-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-400">
                    International Trade &amp; Logistics Partner
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-100">
                    Coordinating product sourcing from India alongside sea, air, and road freight movements for global
                    commerce.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy + Four core pillars */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">About Eximity Logistics</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Bridging Businesses Through Trade &amp; Logistics.
              </h2>
              <p className="mt-5 leading-relaxed text-navy-600">
                Eximity Logistics is an international export, product sourcing, import assistance, and logistics
                solutions partner focused on helping businesses navigate cross-border commerce smoothly. Rather than
                operating as a manufacturer or asset carrier, we specialize in end-to-end trade coordination — connecting
                international buyers with sourcing opportunities in India and organizing international freight solutions
                tailored to each consignment.
              </p>
              <p className="mt-4 leading-relaxed text-navy-600">
                By uniting product sourcing, supplier and export order coordination, customs documentation assistance,
                and international freight planning under one business, we give buyers, importers, exporters, and
                manufacturers a clear, dependable point of coordination across every stage of trade.
              </p>
            </Reveal>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {PILLARS.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 75}>
                  <article className="group h-full rounded-xl border border-navy-100 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:bg-white hover:shadow-lg hover:shadow-navy-900/5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3.5 text-base font-bold text-navy-900">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-600">{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Who We Support strip (replaces fabricated statistics) */}
        <Reveal className="mt-16 lg:mt-20">
          <div className="overflow-hidden rounded-2xl bg-navy-900 px-6 py-10 sm:px-10 lg:py-12">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-400">Who We Support</p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white">
                  Built for Cross-Border Trade Participants
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-navy-100">
                Structured coordination for organizations sourcing from India or moving commercial freight internationally.
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TARGET_CUSTOMERS.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-brand-500/40 hover:bg-white/[0.07]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/15 text-brand-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4 className="mt-4 text-base font-bold text-white">{title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-100">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
