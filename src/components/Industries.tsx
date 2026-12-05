import { ArrowRight, PackageSearch } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { PRODUCT_CATEGORIES } from '@/config/company';

interface IndustriesProps {
  onEnquireCategory: (categoryName: string) => void;
}

export default function Industries({ onEnquireCategory }: IndustriesProps) {
  return (
    <section id="products" className="bg-white py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
            Product Categories · Export &amp; Sourcing
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Multi-Category Product Sourcing from India
          </h2>
          <p className="mt-4 leading-relaxed text-navy-600">
            We coordinate international buyer enquiries across key Indian export sectors. Share your specifications,
            target quantity, and destination country — our team will review your requirements and coordinate sourcing
            options directly.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.map((category, i) => (
            <Reveal key={category.id} delay={(i % 3) * 75}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-xl hover:shadow-navy-900/10">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/65 via-navy-950/10 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-navy-900/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    Export Category
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-extrabold tracking-tight text-navy-900 transition-colors group-hover:text-brand-600">
                    {category.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-600">
                    {category.description}
                  </p>

                  <div className="mt-5 border-t border-navy-100 pt-4">
                    <button
                      type="button"
                      onClick={() => onEnquireCategory(category.name)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-brand-500"
                    >
                      Enquire Now
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-navy-100 bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-600">
                <PackageSearch className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy-900">Looking for a specific Indian product category?</h3>
                <p className="mt-1 text-sm leading-relaxed text-navy-600">
                  Submit your product description and destination market through our Product Sourcing Form for tailored
                  export coordination.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onEnquireCategory('General Merchandise')}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-md shadow-brand-500/25 transition-all duration-300 hover:bg-brand-600"
            >
              Submit Custom Enquiry
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
