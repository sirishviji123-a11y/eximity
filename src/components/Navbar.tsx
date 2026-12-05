import { useEffect, useState } from 'react';
import { Menu, X, Phone, Mail, MessageCircle } from 'lucide-react';
import Logo from '@/components/Logo';
import { COMPANY, buildWhatsAppUrl } from '@/config/company';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Export', href: '#export-solutions' },
  { label: 'Categories', href: '#products' },
  { label: 'Logistics', href: '#services' },
  { label: 'Process', href: '#how-it-works' },
  { label: 'Shipment Enquiry', href: '#tracking' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const primaryPhone = COMPANY.phones[0];

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-navy-900 py-2 text-xs text-navy-100 lg:block">
        <div className="section-shell flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <a
              href={COMPANY.emailHref}
              className="inline-flex items-center gap-2 font-medium text-navy-100 transition-colors hover:text-brand-400"
            >
              <Mail className="h-3.5 w-3.5 text-brand-500" />
              <span>{COMPANY.email}</span>
            </a>
            <span className="h-3 w-px bg-white/15" aria-hidden="true" />
            <a
              href={primaryPhone.tel}
              className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-brand-400"
            >
              <Phone className="h-3.5 w-3.5 text-brand-500" />
              <span>{primaryPhone.display}</span>
            </a>
          </div>

          <div className="flex items-center gap-5">
            <span className="text-navy-200">{COMPANY.tagline}</span>
            <a
              href={buildWhatsAppUrl('Hello Eximity Logistics, I would like to discuss a business enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-brand-400 transition-colors hover:text-brand-300"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-navy-100/80 bg-white/95 shadow-lg shadow-navy-900/5 backdrop-blur'
            : 'border-navy-100/50 bg-white'
        }`}
      >
        <nav className="section-shell flex h-[76px] items-center justify-between gap-4" aria-label="Main navigation">
          <Logo size="md" />

          <ul className="hidden items-center gap-5 xl:gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative whitespace-nowrap text-sm font-semibold text-navy-800 transition-colors hover:text-brand-600 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-brand-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#quote"
              className="hidden whitespace-nowrap rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/35 sm:inline-flex"
            >
              Start Enquiry
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-100 text-navy-900 transition-colors hover:bg-navy-50 lg:hidden"
              aria-expanded={open}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <div
          className={`overflow-hidden border-t border-navy-100/70 bg-white transition-all duration-300 lg:hidden ${
            open ? 'max-h-[560px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="section-shell py-4">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-navy-800 transition-colors hover:bg-surface hover:text-brand-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-navy-100 pt-4">
              <a
                href="#quote"
                onClick={() => setOpen(false)}
                className="block rounded-lg bg-brand-500 px-4 py-2.5 text-center text-sm font-bold text-white transition-colors hover:bg-brand-600"
              >
                Start a Business Enquiry
              </a>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-navy-600">
                <a href={COMPANY.emailHref} className="inline-flex items-center gap-1.5 font-semibold hover:text-brand-600">
                  <Mail className="h-3.5 w-3.5 text-brand-500" />
                  {COMPANY.email}
                </a>
                <a href={primaryPhone.tel} className="inline-flex items-center gap-1.5 font-semibold hover:text-brand-600">
                  <Phone className="h-3.5 w-3.5 text-brand-500" />
                  {primaryPhone.display}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
