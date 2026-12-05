import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  Loader2,
  CircleCheck,
  AlertCircle,
  PackageCheck,
  Ship,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import {
  COMPANY,
  PRODUCT_CATEGORIES,
  SHIPPING_METHODS,
  CARGO_TYPES,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '@/config/company';
import Reveal from '@/components/Reveal';

export type EnquiryTab = 'sourcing' | 'logistics';

interface QuoteProps {
  activeTab: EnquiryTab;
  onTabChange: (tab: EnquiryTab) => void;
  preselectedCategory?: string | null;
  preselectedShippingMethod?: string | null;
}

interface SourcingFormState {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  country: string;
  productCategory: string;
  productDescription: string;
  requiredQuantity: string;
  destinationCountry: string;
  additionalRequirements: string;
}

interface LogisticsFormState {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  originCountry: string;
  destinationCountry: string;
  pickupLocation: string;
  deliveryLocation: string;
  cargoType: string;
  approximateWeight: string;
  shippingMethod: string;
  additionalRequirements: string;
}

const EMPTY_SOURCING: SourcingFormState = {
  fullName: '',
  companyName: '',
  businessEmail: '',
  phoneNumber: '',
  country: '',
  productCategory: '',
  productDescription: '',
  requiredQuantity: '',
  destinationCountry: '',
  additionalRequirements: '',
};

const EMPTY_LOGISTICS: LogisticsFormState = {
  fullName: '',
  companyName: '',
  businessEmail: '',
  phoneNumber: '',
  originCountry: '',
  destinationCountry: '',
  pickupLocation: '',
  deliveryLocation: '',
  cargoType: '',
  approximateWeight: '',
  shippingMethod: '',
  additionalRequirements: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass = (hasError: boolean) =>
  `w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-navy-900 placeholder-navy-300 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 ${
    hasError ? 'border-red-400' : 'border-navy-100'
  }`;

type SourcingErrors = Partial<Record<keyof SourcingFormState, string>>;
type LogisticsErrors = Partial<Record<keyof LogisticsFormState, string>>;

function validateSourcing(form: SourcingFormState): SourcingErrors {
  const errors: SourcingErrors = {};
  if (!form.fullName.trim()) errors.fullName = 'Full name is required.';
  if (!form.businessEmail.trim()) errors.businessEmail = 'Business email is required.';
  else if (!EMAIL_RE.test(form.businessEmail.trim())) errors.businessEmail = 'Please enter a valid email address.';
  if (!form.phoneNumber.trim()) errors.phoneNumber = 'Phone number is required.';
  if (!form.country.trim()) errors.country = 'Country is required.';
  if (!form.productCategory) errors.productCategory = 'Please select a product category.';
  if (!form.productDescription.trim()) errors.productDescription = 'Please describe the product you want to source.';
  if (!form.requiredQuantity.trim()) errors.requiredQuantity = 'Required quantity is required.';
  if (!form.destinationCountry.trim()) errors.destinationCountry = 'Destination country is required.';
  return errors;
}

function validateLogistics(form: LogisticsFormState): LogisticsErrors {
  const errors: LogisticsErrors = {};
  if (!form.fullName.trim()) errors.fullName = 'Full name is required.';
  if (!form.businessEmail.trim()) errors.businessEmail = 'Business email is required.';
  else if (!EMAIL_RE.test(form.businessEmail.trim())) errors.businessEmail = 'Please enter a valid email address.';
  if (!form.phoneNumber.trim()) errors.phoneNumber = 'Phone number is required.';
  if (!form.originCountry.trim()) errors.originCountry = 'Origin country is required.';
  if (!form.destinationCountry.trim()) errors.destinationCountry = 'Destination country is required.';
  if (!form.pickupLocation.trim()) errors.pickupLocation = 'Pickup location is required.';
  if (!form.deliveryLocation.trim()) errors.deliveryLocation = 'Delivery location is required.';
  if (!form.cargoType) errors.cargoType = 'Please select a cargo type.';
  if (!form.shippingMethod) errors.shippingMethod = 'Please select a shipping method.';
  return errors;
}

export default function Quote({
  activeTab,
  onTabChange,
  preselectedCategory,
  preselectedShippingMethod,
}: QuoteProps) {
  // Product Sourcing Form state
  const [sourcingForm, setSourcingForm] = useState<SourcingFormState>(EMPTY_SOURCING);
  const [sourcingErrors, setSourcingErrors] = useState<SourcingErrors>({});
  const [sourcingSubmitting, setSourcingSubmitting] = useState(false);
  const [sourcingSuccess, setSourcingSuccess] = useState(false);
  const [sourcingFailure, setSourcingFailure] = useState('');

  // Logistics Form state
  const [logisticsForm, setLogisticsForm] = useState<LogisticsFormState>(EMPTY_LOGISTICS);
  const [logisticsErrors, setLogisticsErrors] = useState<LogisticsErrors>({});
  const [logisticsSubmitting, setLogisticsSubmitting] = useState(false);
  const [logisticsSuccess, setLogisticsSuccess] = useState(false);
  const [logisticsFailure, setLogisticsFailure] = useState('');

  useEffect(() => {
    if (preselectedCategory) {
      setSourcingForm((prev) => ({ ...prev, productCategory: preselectedCategory }));
      setSourcingSuccess(false);
      setSourcingErrors((prev) => ({ ...prev, productCategory: undefined }));
    }
  }, [preselectedCategory]);

  useEffect(() => {
    if (preselectedShippingMethod) {
      setLogisticsForm((prev) => ({ ...prev, shippingMethod: preselectedShippingMethod }));
      setLogisticsSuccess(false);
      setLogisticsErrors((prev) => ({ ...prev, shippingMethod: undefined }));
    }
  }, [preselectedShippingMethod]);

  const setSourcing = (key: keyof SourcingFormState) => (value: string) => {
    setSourcingForm((prev) => ({ ...prev, [key]: value }));
    if (sourcingErrors[key]) setSourcingErrors((prev) => ({ ...prev, [key]: undefined }));
    if (sourcingFailure) setSourcingFailure('');
  };

  const setLogistics = (key: keyof LogisticsFormState) => (value: string) => {
    setLogisticsForm((prev) => ({ ...prev, [key]: value }));
    if (logisticsErrors[key]) setLogisticsErrors((prev) => ({ ...prev, [key]: undefined }));
    if (logisticsFailure) setLogisticsFailure('');
  };

  const buildSourcingSummary = () =>
    [
      `Product Sourcing Enquiry — ${COMPANY.name}`,
      `Full Name: ${sourcingForm.fullName.trim()}`,
      sourcingForm.companyName.trim() ? `Company Name: ${sourcingForm.companyName.trim()}` : null,
      `Business Email: ${sourcingForm.businessEmail.trim()}`,
      `Phone Number: ${sourcingForm.phoneNumber.trim()}`,
      `Country: ${sourcingForm.country.trim()}`,
      `Product Category: ${sourcingForm.productCategory}`,
      `Product Description: ${sourcingForm.productDescription.trim()}`,
      `Required Quantity: ${sourcingForm.requiredQuantity.trim()}`,
      `Destination Country: ${sourcingForm.destinationCountry.trim()}`,
      sourcingForm.additionalRequirements.trim()
        ? `Additional Requirements: ${sourcingForm.additionalRequirements.trim()}`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

  const buildLogisticsSummary = () =>
    [
      `Logistics & Freight Enquiry — ${COMPANY.name}`,
      `Full Name: ${logisticsForm.fullName.trim()}`,
      logisticsForm.companyName.trim() ? `Company Name: ${logisticsForm.companyName.trim()}` : null,
      `Business Email: ${logisticsForm.businessEmail.trim()}`,
      `Phone Number: ${logisticsForm.phoneNumber.trim()}`,
      `Origin Country: ${logisticsForm.originCountry.trim()}`,
      `Destination Country: ${logisticsForm.destinationCountry.trim()}`,
      `Pickup Location: ${logisticsForm.pickupLocation.trim()}`,
      `Delivery Location: ${logisticsForm.deliveryLocation.trim()}`,
      `Cargo Type: ${logisticsForm.cargoType}`,
      logisticsForm.approximateWeight.trim() ? `Approximate Weight: ${logisticsForm.approximateWeight.trim()}` : null,
      `Shipping Method: ${logisticsForm.shippingMethod}`,
      logisticsForm.additionalRequirements.trim()
        ? `Additional Requirements: ${logisticsForm.additionalRequirements.trim()}`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleSourcingSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateSourcing(sourcingForm);
    if (Object.keys(validation).length > 0) {
      setSourcingErrors(validation);
      return;
    }

    setSourcingSubmitting(true);
    setSourcingFailure('');

    if (!isSupabaseConfigured || !supabase) {
      setSourcingSubmitting(false);
      setSourcingFailure(
        'Database submission is not yet configured for this environment. You can send this completed Product Sourcing Enquiry directly by email or WhatsApp below.'
      );
      return;
    }

    const { error } = await supabase.from('product_sourcing_enquiries').insert({
      full_name: sourcingForm.fullName.trim(),
      company_name: sourcingForm.companyName.trim() || null,
      business_email: sourcingForm.businessEmail.trim(),
      phone_number: sourcingForm.phoneNumber.trim(),
      country: sourcingForm.country.trim(),
      product_category: sourcingForm.productCategory,
      product_description: sourcingForm.productDescription.trim(),
      required_quantity: sourcingForm.requiredQuantity.trim(),
      destination_country: sourcingForm.destinationCountry.trim(),
      additional_requirements: sourcingForm.additionalRequirements.trim() || null,
    });

    if (error) {
      // Backwards-compatible fallback to contact_messages if new table migration is pending
      const { error: fallbackError } = await supabase.from('contact_messages').insert({
        name: sourcingForm.fullName.trim(),
        email: sourcingForm.businessEmail.trim(),
        phone: sourcingForm.phoneNumber.trim(),
        subject: `Product Sourcing Enquiry — ${sourcingForm.productCategory}`,
        message: buildSourcingSummary(),
      });

      if (fallbackError) {
        setSourcingFailure(
          'We could not submit your product sourcing enquiry right now. Please try again, or send it directly via email or WhatsApp below.'
        );
        setSourcingSubmitting(false);
        return;
      }
    }

    setSourcingSubmitting(false);
    setSourcingSuccess(true);
    setSourcingForm(EMPTY_SOURCING);
  };

  const handleLogisticsSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateLogistics(logisticsForm);
    if (Object.keys(validation).length > 0) {
      setLogisticsErrors(validation);
      return;
    }

    setLogisticsSubmitting(true);
    setLogisticsFailure('');

    if (!isSupabaseConfigured || !supabase) {
      setLogisticsSubmitting(false);
      setLogisticsFailure(
        'Database submission is not yet configured for this environment. You can send this completed Logistics Enquiry directly by email or WhatsApp below.'
      );
      return;
    }

    const { error } = await supabase.from('quote_requests').insert({
      full_name: logisticsForm.fullName.trim(),
      company_name: logisticsForm.companyName.trim() || null,
      email: logisticsForm.businessEmail.trim(),
      phone: logisticsForm.phoneNumber.trim(),
      origin_country: logisticsForm.originCountry.trim(),
      destination_country: logisticsForm.destinationCountry.trim(),
      pickup_location: logisticsForm.pickupLocation.trim(),
      delivery_destination: logisticsForm.deliveryLocation.trim(),
      shipment_type: logisticsForm.cargoType,
      weight: logisticsForm.approximateWeight.trim() || null,
      shipping_method: logisticsForm.shippingMethod,
      requirements: logisticsForm.additionalRequirements.trim() || null,
    });

    if (error) {
      // Backwards-compatible fallback if origin_country / destination_country columns are not yet migrated
      const { error: legacyError } = await supabase.from('quote_requests').insert({
        full_name: logisticsForm.fullName.trim(),
        company_name: logisticsForm.companyName.trim() || null,
        email: logisticsForm.businessEmail.trim(),
        phone: logisticsForm.phoneNumber.trim(),
        pickup_location: `${logisticsForm.pickupLocation.trim()}, ${logisticsForm.originCountry.trim()}`,
        delivery_destination: `${logisticsForm.deliveryLocation.trim()}, ${logisticsForm.destinationCountry.trim()}`,
        shipment_type: logisticsForm.cargoType,
        weight: logisticsForm.approximateWeight.trim() || null,
        shipping_method: logisticsForm.shippingMethod,
        requirements: logisticsForm.additionalRequirements.trim() || null,
      });

      if (legacyError) {
        setLogisticsFailure(
          'We could not submit your logistics enquiry right now. Please try again, or send it directly via email or WhatsApp below.'
        );
        setLogisticsSubmitting(false);
        return;
      }
    }

    setLogisticsSubmitting(false);
    setLogisticsSuccess(true);
    setLogisticsForm(EMPTY_LOGISTICS);
  };

  return (
    <section id="quote" className="bg-white py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Business Enquiries</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Start a Product Sourcing or Logistics Enquiry
          </h2>
          <p className="mt-4 leading-relaxed text-navy-600">
            Choose the division that matches your requirement. Submit a dedicated Product Sourcing Form for Indian
            export sourcing or a Logistics Form for international freight and shipment coordination.
          </p>
        </Reveal>

        {/* Division Form Switcher */}
        <Reveal className="mx-auto mt-10 max-w-2xl">
          <div
            role="tablist"
            aria-label="Business enquiry form type"
            className="grid grid-cols-1 gap-3 rounded-2xl border border-navy-100 bg-surface p-2 sm:grid-cols-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'sourcing'}
              onClick={() => onTabChange('sourcing')}
              className={`flex items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-bold transition-all duration-300 ${
                activeTab === 'sourcing'
                  ? 'bg-navy-900 text-white shadow-md shadow-navy-900/15'
                  : 'text-navy-700 hover:bg-white hover:text-navy-900'
              }`}
            >
              <PackageCheck className={`h-4 w-4 ${activeTab === 'sourcing' ? 'text-brand-400' : 'text-brand-600'}`} />
              Product Sourcing Form
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'logistics'}
              onClick={() => onTabChange('logistics')}
              className={`flex items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-bold transition-all duration-300 ${
                activeTab === 'logistics'
                  ? 'bg-navy-900 text-white shadow-md shadow-navy-900/15'
                  : 'text-navy-700 hover:bg-white hover:text-navy-900'
              }`}
            >
              <Ship className={`h-4 w-4 ${activeTab === 'logistics' ? 'text-brand-400' : 'text-brand-600'}`} />
              Logistics &amp; Freight Form
            </button>
          </div>
        </Reveal>

        {/* Form Layout */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left Context Summary */}
          <Reveal className="lg:col-span-4">
            <div className="h-full rounded-2xl bg-navy-900 p-7 text-white sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-400">
                {activeTab === 'sourcing' ? 'Division 01 · Export & Sourcing' : 'Division 02 · Logistics & Freight'}
              </span>

              <h3 className="mt-4 text-2xl font-extrabold leading-snug">
                {activeTab === 'sourcing'
                  ? 'Product Sourcing from India'
                  : 'International Freight & Shipment Coordination'}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-navy-100">
                {activeTab === 'sourcing'
                  ? 'Share your product specifications, expected volume, and destination country. We review buyer requirements, coordinate with suppliers, and prepare a structured export quotation.'
                  : 'Tell us your origin, destination, cargo profile, and preferred transport mode. Our team evaluates options across sea, air, and road coordination and responds directly.'}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                {(activeTab === 'sourcing'
                  ? [
                      'Multi-category Indian product sourcing support',
                      'Supplier & manufacturer communication coordination',
                      'Export documentation & shipment preparation guidance',
                      'Clear commercial communication from enquiry to dispatch',
                    ]
                  : [
                      'International sea, air, and road coordination',
                      'Import assistance & export logistics planning',
                      'Cargo handling & customs documentation support',
                      'Tailored coordination around your shipment schedule',
                    ]
                ).map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-navy-100">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.05] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Prefer Direct Contact?</p>
                <a
                  href={COMPANY.emailHref}
                  className="mt-1.5 block text-sm font-semibold text-white transition-colors hover:text-brand-400"
                >
                  {COMPANY.email}
                </a>
                <a
                  href={COMPANY.phones[0].tel}
                  className="mt-1 block text-sm font-semibold text-navy-100 transition-colors hover:text-brand-400"
                >
                  {COMPANY.phones[0].display}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Active Form Panel */}
          <Reveal className="lg:col-span-8" delay={90}>
            {activeTab === 'sourcing' ? (
              sourcingSuccess ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <CircleCheck className="h-8 w-8 text-green-600" />
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold text-navy-900">Product Sourcing Enquiry Received</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-navy-600">
                    Thank you for contacting {COMPANY.shortName}. Our export and product sourcing team has received
                    your enquiry and will review your specifications and respond directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSourcingSuccess(false)}
                    className="mt-6 rounded-lg bg-navy-900 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-800"
                  >
                    Submit Another Sourcing Enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSourcingSubmit}
                  noValidate
                  className="rounded-2xl border border-navy-100 bg-surface p-6 sm:p-8"
                >
                  <div className="mb-6 border-b border-navy-100 pb-4">
                    <h3 className="text-lg font-extrabold text-navy-900">Product Sourcing Form</h3>
                    <p className="mt-1 text-xs text-navy-500">
                      Fields marked with * are required. Do not share confidential payment details in this form.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ps-name" className="mb-1.5 block text-sm font-bold text-navy-900">
                        Full Name *
                      </label>
                      <input
                        id="ps-name"
                        type="text"
                        value={sourcingForm.fullName}
                        onChange={(e) => setSourcing('fullName')(e.target.value)}
                        placeholder="Your full name"
                        className={inputClass(!!sourcingErrors.fullName)}
                      />
                      {sourcingErrors.fullName && (
                        <p className="mt-1 text-xs font-medium text-red-500">{sourcingErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ps-company" className="mb-1.5 block text-sm font-bold text-navy-900">
                        Company Name
                      </label>
                      <input
                        id="ps-company"
                        type="text"
                        value={sourcingForm.companyName}
                        onChange={(e) => setSourcing('companyName')(e.target.value)}
                        placeholder="Your company name"
                        className={inputClass(false)}
                      />
                    </div>

                    <div>
                      <label htmlFor="ps-email" className="mb-1.5 block text-sm font-bold text-navy-900">
                        Business Email *
                      </label>
                      <input
                        id="ps-email"
                        type="email"
                        value={sourcingForm.businessEmail}
                        onChange={(e) => setSourcing('businessEmail')(e.target.value)}
                        placeholder="name@company.com"
                        className={inputClass(!!sourcingErrors.businessEmail)}
                      />
                      {sourcingErrors.businessEmail && (
                        <p className="mt-1 text-xs font-medium text-red-500">{sourcingErrors.businessEmail}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ps-phone" className="mb-1.5 block text-sm font-bold text-navy-900">
                        Phone Number *
                      </label>
                      <input
                        id="ps-phone"
                        type="tel"
                        value={sourcingForm.phoneNumber}
                        onChange={(e) => setSourcing('phoneNumber')(e.target.value)}
                        placeholder="+91 / International code"
                        className={inputClass(!!sourcingErrors.phoneNumber)}
                      />
                      {sourcingErrors.phoneNumber && (
                        <p className="mt-1 text-xs font-medium text-red-500">{sourcingErrors.phoneNumber}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ps-country" className="mb-1.5 block text-sm font-bold text-navy-900">
                        Country *
                      </label>
                      <input
                        id="ps-country"
                        type="text"
                        value={sourcingForm.country}
                        onChange={(e) => setSourcing('country')(e.target.value)}
                        placeholder="Your country"
                        className={inputClass(!!sourcingErrors.country)}
                      />
                      {sourcingErrors.country && (
                        <p className="mt-1 text-xs font-medium text-red-500">{sourcingErrors.country}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ps-category" className="mb-1.5 block text-sm font-bold text-navy-900">
                        Product Category *
                      </label>
                      <select
                        id="ps-category"
                        value={sourcingForm.productCategory}
                        onChange={(e) => setSourcing('productCategory')(e.target.value)}
                        className={inputClass(!!sourcingErrors.productCategory)}
                      >
                        <option value="">Select product category</option>
                        {PRODUCT_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.name}>
                            {cat.name}
                          </option>
                        ))}
                        <option value="Other">Other</option>
                      </select>
                      {sourcingErrors.productCategory && (
                        <p className="mt-1 text-xs font-medium text-red-500">{sourcingErrors.productCategory}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="ps-description" className="mb-1.5 block text-sm font-bold text-navy-900">
                        Product Description *
                      </label>
                      <textarea
                        id="ps-description"
                        rows={3}
                        value={sourcingForm.productDescription}
                        onChange={(e) => setSourcing('productDescription')(e.target.value)}
                        placeholder="Specify product type, grade, material, dimensions, or packaging expectations..."
                        className={`${inputClass(!!sourcingErrors.productDescription)} resize-none`}
                      />
                      {sourcingErrors.productDescription && (
                        <p className="mt-1 text-xs font-medium text-red-500">{sourcingErrors.productDescription}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ps-quantity" className="mb-1.5 block text-sm font-bold text-navy-900">
                        Required Quantity *
                      </label>
                      <input
                        id="ps-quantity"
                        type="text"
                        value={sourcingForm.requiredQuantity}
                        onChange={(e) => setSourcing('requiredQuantity')(e.target.value)}
                        placeholder="e.g. 5 MT, 1,000 units, 1x20ft container"
                        className={inputClass(!!sourcingErrors.requiredQuantity)}
                      />
                      {sourcingErrors.requiredQuantity && (
                        <p className="mt-1 text-xs font-medium text-red-500">{sourcingErrors.requiredQuantity}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ps-destination" className="mb-1.5 block text-sm font-bold text-navy-900">
                        Destination Country *
                      </label>
                      <input
                        id="ps-destination"
                        type="text"
                        value={sourcingForm.destinationCountry}
                        onChange={(e) => setSourcing('destinationCountry')(e.target.value)}
                        placeholder="Destination country / port"
                        className={inputClass(!!sourcingErrors.destinationCountry)}
                      />
                      {sourcingErrors.destinationCountry && (
                        <p className="mt-1 text-xs font-medium text-red-500">{sourcingErrors.destinationCountry}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="ps-requirements" className="mb-1.5 block text-sm font-bold text-navy-900">
                        Additional Requirements
                      </label>
                      <textarea
                        id="ps-requirements"
                        rows={3}
                        value={sourcingForm.additionalRequirements}
                        onChange={(e) => setSourcing('additionalRequirements')(e.target.value)}
                        placeholder="Preferred Incoterms, target delivery window, labeling, or export documentation needs..."
                        className={`${inputClass(false)} resize-none`}
                      />
                    </div>
                  </div>

                  {sourcingFailure && (
                    <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        <div className="text-sm text-amber-900">
                          <p className="font-semibold">{sourcingFailure}</p>
                          <div className="mt-3 flex flex-wrap gap-2.5">
                            <a
                              href={buildMailtoUrl(
                                `Product Sourcing Enquiry — ${sourcingForm.productCategory || 'General'}`,
                                buildSourcingSummary()
                              )}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-navy-800"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              Send via Email
                            </a>
                            <a
                              href={buildWhatsAppUrl(buildSourcingSummary())}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-brand-600"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              Send via WhatsApp
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={sourcingSubmitting}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-all duration-300 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {sourcingSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting Product Sourcing Enquiry...
                      </>
                    ) : (
                      'Submit Product Sourcing Enquiry'
                    )}
                  </button>
                </form>
              )
            ) : logisticsSuccess ? (
              <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CircleCheck className="h-8 w-8 text-green-600" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-navy-900">Logistics Enquiry Received</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-navy-600">
                  Thank you for contacting {COMPANY.shortName}. Our logistics and freight team has received your
                  shipment details and will review routing and coordination options before replying.
                </p>
                <button
                  type="button"
                  onClick={() => setLogisticsSuccess(false)}
                  className="mt-6 rounded-lg bg-navy-900 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-800"
                >
                  Submit Another Logistics Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleLogisticsSubmit}
                noValidate
                className="rounded-2xl border border-navy-100 bg-surface p-6 sm:p-8"
              >
                <div className="mb-6 border-b border-navy-100 pb-4">
                  <h3 className="text-lg font-extrabold text-navy-900">Logistics &amp; Freight Form</h3>
                  <p className="mt-1 text-xs text-navy-500">
                    Fields marked with * are required. Share your origin, destination, and cargo profile below.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="lg-name" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Full Name *
                    </label>
                    <input
                      id="lg-name"
                      type="text"
                      value={logisticsForm.fullName}
                      onChange={(e) => setLogistics('fullName')(e.target.value)}
                      placeholder="Your full name"
                      className={inputClass(!!logisticsErrors.fullName)}
                    />
                    {logisticsErrors.fullName && (
                      <p className="mt-1 text-xs font-medium text-red-500">{logisticsErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lg-company" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Company Name
                    </label>
                    <input
                      id="lg-company"
                      type="text"
                      value={logisticsForm.companyName}
                      onChange={(e) => setLogistics('companyName')(e.target.value)}
                      placeholder="Your company name"
                      className={inputClass(false)}
                    />
                  </div>

                  <div>
                    <label htmlFor="lg-email" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Business Email *
                    </label>
                    <input
                      id="lg-email"
                      type="email"
                      value={logisticsForm.businessEmail}
                      onChange={(e) => setLogistics('businessEmail')(e.target.value)}
                      placeholder="name@company.com"
                      className={inputClass(!!logisticsErrors.businessEmail)}
                    />
                    {logisticsErrors.businessEmail && (
                      <p className="mt-1 text-xs font-medium text-red-500">{logisticsErrors.businessEmail}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lg-phone" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Phone Number *
                    </label>
                    <input
                      id="lg-phone"
                      type="tel"
                      value={logisticsForm.phoneNumber}
                      onChange={(e) => setLogistics('phoneNumber')(e.target.value)}
                      placeholder="+91 / International code"
                      className={inputClass(!!logisticsErrors.phoneNumber)}
                    />
                    {logisticsErrors.phoneNumber && (
                      <p className="mt-1 text-xs font-medium text-red-500">{logisticsErrors.phoneNumber}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lg-origin-country" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Origin Country *
                    </label>
                    <input
                      id="lg-origin-country"
                      type="text"
                      value={logisticsForm.originCountry}
                      onChange={(e) => setLogistics('originCountry')(e.target.value)}
                      placeholder="e.g. India"
                      className={inputClass(!!logisticsErrors.originCountry)}
                    />
                    {logisticsErrors.originCountry && (
                      <p className="mt-1 text-xs font-medium text-red-500">{logisticsErrors.originCountry}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lg-dest-country" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Destination Country *
                    </label>
                    <input
                      id="lg-dest-country"
                      type="text"
                      value={logisticsForm.destinationCountry}
                      onChange={(e) => setLogistics('destinationCountry')(e.target.value)}
                      placeholder="e.g. United Arab Emirates, Germany, USA"
                      className={inputClass(!!logisticsErrors.destinationCountry)}
                    />
                    {logisticsErrors.destinationCountry && (
                      <p className="mt-1 text-xs font-medium text-red-500">{logisticsErrors.destinationCountry}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lg-pickup" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Pickup Location *
                    </label>
                    <input
                      id="lg-pickup"
                      type="text"
                      value={logisticsForm.pickupLocation}
                      onChange={(e) => setLogistics('pickupLocation')(e.target.value)}
                      placeholder="City, Port, or Factory Location"
                      className={inputClass(!!logisticsErrors.pickupLocation)}
                    />
                    {logisticsErrors.pickupLocation && (
                      <p className="mt-1 text-xs font-medium text-red-500">{logisticsErrors.pickupLocation}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lg-delivery" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Delivery Location *
                    </label>
                    <input
                      id="lg-delivery"
                      type="text"
                      value={logisticsForm.deliveryLocation}
                      onChange={(e) => setLogistics('deliveryLocation')(e.target.value)}
                      placeholder="Destination City, Port, or Airport"
                      className={inputClass(!!logisticsErrors.deliveryLocation)}
                    />
                    {logisticsErrors.deliveryLocation && (
                      <p className="mt-1 text-xs font-medium text-red-500">{logisticsErrors.deliveryLocation}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lg-cargo" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Cargo Type *
                    </label>
                    <select
                      id="lg-cargo"
                      value={logisticsForm.cargoType}
                      onChange={(e) => setLogistics('cargoType')(e.target.value)}
                      className={inputClass(!!logisticsErrors.cargoType)}
                    >
                      <option value="">Select cargo type</option>
                      {CARGO_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {logisticsErrors.cargoType && (
                      <p className="mt-1 text-xs font-medium text-red-500">{logisticsErrors.cargoType}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lg-weight" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Approximate Weight
                    </label>
                    <input
                      id="lg-weight"
                      type="text"
                      value={logisticsForm.approximateWeight}
                      onChange={(e) => setLogistics('approximateWeight')(e.target.value)}
                      placeholder="e.g. 850 kg / 12 CBM / 1x40ft"
                      className={inputClass(false)}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="lg-method" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Shipping Method *
                    </label>
                    <select
                      id="lg-method"
                      value={logisticsForm.shippingMethod}
                      onChange={(e) => setLogistics('shippingMethod')(e.target.value)}
                      className={inputClass(!!logisticsErrors.shippingMethod)}
                    >
                      <option value="">Select shipping method</option>
                      {SHIPPING_METHODS.map((method) => (
                        <option key={method} value={method}>
                          {method}
                        </option>
                      ))}
                    </select>
                    {logisticsErrors.shippingMethod && (
                      <p className="mt-1 text-xs font-medium text-red-500">{logisticsErrors.shippingMethod}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="lg-requirements" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Additional Requirements
                    </label>
                    <textarea
                      id="lg-requirements"
                      rows={3}
                      value={logisticsForm.additionalRequirements}
                      onChange={(e) => setLogistics('additionalRequirements')(e.target.value)}
                      placeholder="Cargo dimensions, Incoterms, target readiness date, or documentation assistance needed..."
                      className={`${inputClass(false)} resize-none`}
                    />
                  </div>
                </div>

                {logisticsFailure && (
                  <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div className="text-sm text-amber-900">
                        <p className="font-semibold">{logisticsFailure}</p>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          <a
                            href={buildMailtoUrl(
                              `Logistics Enquiry — ${logisticsForm.shippingMethod || 'Freight'}`,
                              buildLogisticsSummary()
                            )}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-navy-800"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Send via Email
                          </a>
                          <a
                            href={buildWhatsAppUrl(buildLogisticsSummary())}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-brand-600"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Send via WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={logisticsSubmitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-all duration-300 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {logisticsSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting Logistics Enquiry...
                    </>
                  ) : (
                    'Submit Logistics Enquiry'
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
