import { Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import Logo from '@/components/Logo';
import { COMPANY, buildWhatsAppUrl } from '@/config/company';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Export Solutions', href: '#export-solutions' },
  { label: 'Product Categories', href: '#products' },
  { label: 'Logistics Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Shipment Enquiry', href: '#tracking' },
  { label: 'Business Enquiries', href: '#quote' },
  { label: 'Contact Us', href: '#contact' },
];

const CORE_DIVISIONS = [
  { label: 'Product Sourcing from India', href: '#export-solutions' },
  { label: 'Supplier & Export Coordination', href: '#export-solutions' },
  { label: 'International Sea Freight', href: '#services' },
  { label: 'International Air Freight', href: '#services' },
  { label: 'Road Transportation Coordination', href: '#services' },
  { label: 'Import & Documentation Assistance', href: '#services' },
  { label: 'Shipment Planning & Supply Chain', href: '#services' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="section-shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        {/* Brand column */}
        <div className="lg:col-span-4">
          <Logo variant="light" size="lg" />
          <p className="mt-5 text-sm font-bold uppercase tracking-wider text-brand-400">{COMPANY.name}</p>
          <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-navy-100">
            International export, product sourcing, import assistance, and freight coordination solutions connecting
            Indian businesses with global markets.
          </p>
          <div className="mt-6">
            <a
              href={buildWhatsAppUrl('Hello Eximity Logistics, I would like to connect regarding a business enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-600"
            >
              <MessageCircle className="h-4 w-4" />
              Message on WhatsApp
            </a>
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links" className="lg:col-span-2">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">Navigation</h3>
          <ul className="mt-5 space-y-2.5">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-navy-100 transition-colors hover:text-brand-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Solutions links */}
        <nav aria-label="Our divisions and services" className="lg:col-span-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">Our Solutions</h3>
          <ul className="mt-5 space-y-2.5">
            {CORE_DIVISIONS.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="text-sm text-navy-100 transition-colors hover:text-brand-400">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Official Contact Information */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">Official Contact</h3>
          <ul className="mt-5 space-y-3.5 text-sm">
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <a
                href={COMPANY.emailHref}
                className="break-all font-medium text-white transition-colors hover:text-brand-400"
              >
                {COMPANY.email}
              </a>
            </li>

            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <div className="space-y-1.5">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={phone.tel}
                    className="block font-medium text-white transition-colors hover:text-brand-400"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </li>

            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <span className="text-xs leading-relaxed text-navy-200">{COMPANY.officeAddress.display}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col items-center justify-between gap-4 py-6 text-xs text-navy-200 sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p className="text-navy-200">International Export, Product Sourcing &amp; Logistics Solutions</p>
        </div>
      </div>
    </footer>
  );
}
