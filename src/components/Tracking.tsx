import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  FileSearch,
  Loader2,
  AlertCircle,
  CircleCheck,
  Mail,
  MessageCircle,
  Radar,
  ShieldCheck,
} from 'lucide-react';
import {
  submitShipmentEnquiry,
  activeTrackingProvider,
  type ShipmentEnquiryPayload,
} from '@/lib/tracking';
import { isSupabaseConfigured } from '@/lib/supabase';
import { COMPANY, buildMailtoUrl, buildWhatsAppUrl } from '@/config/company';
import Reveal from '@/components/Reveal';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SHIPMENT_MODES = [
  'International Sea Freight',
  'International Air Freight',
  'Road Transportation',
  'Import Shipment',
  'Export Shipment',
];

const INITIAL_FORM: ShipmentEnquiryPayload = {
  referenceNumber: '',
  shipmentMode: '',
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  originDestination: '',
  notes: '',
};

type Errors = Partial<Record<keyof ShipmentEnquiryPayload, string>>;

function validate(form: ShipmentEnquiryPayload): Errors {
  const errors: Errors = {};
  if (!form.referenceNumber.trim()) errors.referenceNumber = 'Please enter a booking, BL, AWB, or reference number.';
  if (!form.fullName.trim()) errors.fullName = 'Full name is required.';
  if (!form.email.trim()) errors.email = 'Business email is required.';
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!form.phone.trim()) errors.phone = 'Phone number is required.';
  return errors;
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-navy-900 placeholder-navy-300 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 ${
    hasError ? 'border-red-400' : 'border-navy-100'
  }`;

export default function Tracking() {
  const [form, setForm] = useState<ShipmentEnquiryPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [failure, setFailure] = useState('');

  const setField = (key: keyof ShipmentEnquiryPayload) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (failure) setFailure('');
  };

  const buildDirectSummary = () =>
    [
      `Shipment Status Enquiry — ${COMPANY.name}`,
      `Reference / Booking / BL / AWB: ${form.referenceNumber.trim() || 'Not specified'}`,
      form.shipmentMode ? `Mode: ${form.shipmentMode}` : null,
      `Name: ${form.fullName.trim()}`,
      form.companyName.trim() ? `Company: ${form.companyName.trim()}` : null,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.originDestination.trim() ? `Route: ${form.originDestination.trim()}` : null,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);
    setFailure('');

    // Future carrier API hook: activeTrackingProvider is null until integrated
    if (activeTrackingProvider) {
      await activeTrackingProvider.fetchStatus(form.referenceNumber.trim());
    }

    const result = await submitShipmentEnquiry(form);
    setSubmitting(false);

    if (!result.ok) {
      setFailure(result.errorMessage ?? 'Unable to submit your shipment enquiry right now.');
      return;
    }

    setSubmittedRef(form.referenceNumber.trim());
    setForm(INITIAL_FORM);
  };

  return (
    <section id="tracking" className="bg-surface py-20 lg:py-28">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left guidance panel */}
          <Reveal className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
              <FileSearch className="h-3.5 w-3.5" />
              Shipment Enquiry
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Request a Shipment Status Update
            </h2>

            <p className="mt-4 leading-relaxed text-navy-600">
              Need an update on an active consignment coordinated through Eximity Logistics? Submit your booking
              reference, Bill of Lading (B/L), or Air Waybill (AWB) number and our operations team will verify the
              latest status and respond directly.
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-navy-100 bg-white p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-brand-400">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">Verified Operations Updates</h3>
                  <p className="mt-1 text-xs leading-relaxed text-navy-600">
                    We provide real, verified shipment status updates through our operations desk rather than simulated
                    or placeholder tracking statuses.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-navy-100 bg-white p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600">
                  <Radar className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">Carrier API Integration Ready</h3>
                  <p className="mt-1 text-xs leading-relaxed text-navy-600">
                    Our platform architecture is prepared for future live carrier tracking API connections as automated
                    carrier feeds are onboarded.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildMailtoUrl('Shipment Status Enquiry — Eximity Logistics', buildDirectSummary())}
                className="inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-xs font-bold text-navy-900 transition-colors hover:border-brand-500 hover:text-brand-600"
              >
                <Mail className="h-4 w-4 text-brand-500" />
                Email Operations
              </a>
              <a
                href={buildWhatsAppUrl('Hello Eximity Logistics, I would like to check the status of a shipment.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-brand-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Operations
              </a>
            </div>
          </Reveal>

          {/* Right shipment enquiry form */}
          <Reveal className="lg:col-span-7" delay={90}>
            {submittedRef ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CircleCheck className="h-8 w-8 text-green-600" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-navy-900">Shipment Enquiry Submitted</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-navy-600">
                  Thank you. Your shipment status enquiry for reference{' '}
                  <span className="font-bold text-navy-900">{submittedRef}</span> has been recorded. Our operations
                  team will review the reference and reply with an update.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="mt-6 rounded-lg bg-navy-900 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-800"
                >
                  Submit Another Shipment Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-navy-100 pb-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-navy-900">Shipment Status Enquiry Form</h3>
                    <p className="text-xs text-navy-500">
                      Provide your reference details below for a direct status response.
                    </p>
                  </div>
                  <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-600">
                    Operations Desk
                  </span>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="se-ref" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Reference / B/L / AWB Number *
                    </label>
                    <input
                      id="se-ref"
                      type="text"
                      value={form.referenceNumber}
                      onChange={(e) => setField('referenceNumber')(e.target.value)}
                      placeholder="Enter booking, B/L, or AWB reference"
                      className={inputClass(!!errors.referenceNumber)}
                    />
                    {errors.referenceNumber && (
                      <p className="mt-1 text-xs font-medium text-red-500">{errors.referenceNumber}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="se-mode" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Shipment Mode
                    </label>
                    <select
                      id="se-mode"
                      value={form.shipmentMode}
                      onChange={(e) => setField('shipmentMode')(e.target.value)}
                      className={inputClass(false)}
                    >
                      <option value="">Select mode (optional)</option>
                      {SHIPMENT_MODES.map((mode) => (
                        <option key={mode} value={mode}>
                          {mode}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="se-name" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Full Name *
                    </label>
                    <input
                      id="se-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setField('fullName')(e.target.value)}
                      placeholder="Your full name"
                      className={inputClass(!!errors.fullName)}
                    />
                    {errors.fullName && <p className="mt-1 text-xs font-medium text-red-500">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="se-company" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Company Name
                    </label>
                    <input
                      id="se-company"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setField('companyName')(e.target.value)}
                      placeholder="Your company name"
                      className={inputClass(false)}
                    />
                  </div>

                  <div>
                    <label htmlFor="se-email" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Business Email *
                    </label>
                    <input
                      id="se-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setField('email')(e.target.value)}
                      placeholder="name@company.com"
                      className={inputClass(!!errors.email)}
                    />
                    {errors.email && <p className="mt-1 text-xs font-medium text-red-500">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="se-phone" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Phone Number *
                    </label>
                    <input
                      id="se-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setField('phone')(e.target.value)}
                      placeholder="+91 ..."
                      className={inputClass(!!errors.phone)}
                    />
                    {errors.phone && <p className="mt-1 text-xs font-medium text-red-500">{errors.phone}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="se-route" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Origin &amp; Destination
                    </label>
                    <input
                      id="se-route"
                      type="text"
                      value={form.originDestination}
                      onChange={(e) => setField('originDestination')(e.target.value)}
                      placeholder="e.g. Chennai, India to Dubai, UAE"
                      className={inputClass(false)}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="se-notes" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Enquiry Details
                    </label>
                    <textarea
                      id="se-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setField('notes')(e.target.value)}
                      placeholder="Share any specific status questions, container numbers, or delivery schedule notes..."
                      className={`${inputClass(false)} resize-none`}
                    />
                  </div>
                </div>

                {failure && (
                  <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div className="text-sm text-amber-900">
                        <p className="font-semibold">{failure}</p>
                        {!isSupabaseConfigured && (
                          <div className="mt-3 flex flex-wrap gap-2.5">
                            <a
                              href={buildMailtoUrl(
                                `Shipment Status Enquiry: ${form.referenceNumber.trim() || 'Reference'}`,
                                buildDirectSummary()
                              )}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-navy-800"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              Send via Email
                            </a>
                            <a
                              href={buildWhatsAppUrl(buildDirectSummary())}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-brand-600"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              Send via WhatsApp
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-all duration-300 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting Shipment Enquiry...
                    </>
                  ) : (
                    'Submit Shipment Enquiry'
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
