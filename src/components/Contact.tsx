import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Loader2,
  CircleCheck,
  AlertCircle,
  Building2,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { COMPANY, buildMailtoUrl, buildWhatsAppUrl } from '@/config/company';
import Reveal from '@/components/Reveal';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const EMPTY_FORM: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState<ContactFormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failure, setFailure] = useState('');

  const setField = (key: keyof ContactFormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (failure) setFailure('');
  };

  const buildMessageSummary = () =>
    [
      `General Business Enquiry — ${COMPANY.name}`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      `Subject: ${form.subject.trim()}`,
      `Message:\n${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Your name is required.';
    if (!form.email.trim()) nextErrors.email = 'Business email is required.';
    else if (!EMAIL_RE.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!form.message.trim()) nextErrors.message = 'Please write a message.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setFailure('');

    if (!isSupabaseConfigured || !supabase) {
      setSubmitting(false);
      setFailure(
        'Database submission is not yet configured for this environment. Please send your message directly using our official email or WhatsApp below.'
      );
      return;
    }

    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      subject: form.subject.trim(),
      message: form.message.trim(),
    });

    if (error) {
      setFailure(
        'We could not send your message right now. Please try again or reach us directly via email, phone, or WhatsApp.'
      );
      setSubmitting(false);
      return;
    }

    setSubmitting(false);
    setSuccess(true);
    setForm(EMPTY_FORM);
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-navy-900 placeholder-navy-300 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 ${
      hasError ? 'border-red-400' : 'border-navy-100'
    }`;

  return (
    <section id="contact" className="bg-surface py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Contact Us</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Connect with {COMPANY.shortName}
          </h2>
          <p className="mt-4 leading-relaxed text-navy-600">
            Have questions about product sourcing from India, export documentation, import assistance, or international
            freight coordination? Reach our operations desk directly.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Official contact channels */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-4">
              {/* Company card */}
              <div className="flex items-start gap-4 rounded-xl border border-navy-100 bg-white p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-brand-400">
                  <Building2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-navy-400">Company</p>
                  <p className="mt-0.5 text-base font-extrabold text-navy-900">{COMPANY.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-navy-600">
                    International Export, Product Sourcing, Import &amp; Logistics Solutions
                  </p>
                </div>
              </div>

              {/* Email card */}
              <div className="flex items-start gap-4 rounded-xl border border-navy-100 bg-white p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-navy-400">Business Email</p>
                  <a
                    href={COMPANY.emailHref}
                    className="mt-1 block break-all text-sm font-bold text-navy-900 transition-colors hover:text-brand-600"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              {/* All three phone numbers */}
              <div className="flex items-start gap-4 rounded-xl border border-navy-100 bg-white p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-navy-400">Contact Numbers</p>
                  <ul className="mt-1.5 space-y-1.5">
                    {COMPANY.phones.map((phone) => (
                      <li key={phone.tel}>
                        <a
                          href={phone.tel}
                          className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition-colors hover:text-brand-600"
                        >
                          {phone.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Editable Office Address card */}
              <div className="flex items-start gap-4 rounded-xl border border-navy-100 bg-white p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-navy-400">
                    {COMPANY.officeAddress.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-navy-800">{COMPANY.officeAddress.display}</p>
                </div>
              </div>

              {/* WhatsApp direct card */}
              <div className="rounded-xl bg-navy-900 p-6 text-white">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-500 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Direct Messaging</p>
                    <h3 className="text-base font-extrabold text-white">Connect via WhatsApp</h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-navy-100">
                  Reach our team on WhatsApp for quick product sourcing discussions, shipment coordination queries, or
                  document checklists.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {COMPANY.phones.map((phone, idx) => (
                    <a
                      key={phone.tel}
                      href={buildWhatsAppUrl(
                        'Hello Eximity Logistics, I would like to discuss a trade or logistics enquiry.',
                        idx
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:border-brand-500 hover:bg-brand-500"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* General Message Form */}
          <Reveal className="lg:col-span-7" delay={100}>
            {success ? (
              <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CircleCheck className="h-8 w-8 text-green-600" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-navy-900">Message Sent</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-navy-600">
                  Thank you for contacting {COMPANY.shortName}. Our team has received your message and will respond via
                  email or phone.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="mt-6 rounded-lg bg-navy-900 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-800"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="mb-6 border-b border-navy-100 pb-4">
                  <h3 className="text-lg font-extrabold text-navy-900">Send a General Message</h3>
                  <p className="mt-1 text-xs text-navy-500">
                    For detailed sourcing or freight quotes, you can also use our dedicated division forms above.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Your Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setField('name')(e.target.value)}
                      placeholder="Your full name"
                      className={inputClass(!!errors.name)}
                    />
                    {errors.name && <p className="mt-1 text-xs font-medium text-red-500">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Business Email *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setField('email')(e.target.value)}
                      placeholder="name@company.com"
                      className={inputClass(!!errors.email)}
                    />
                    {errors.email && <p className="mt-1 text-xs font-medium text-red-500">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="c-phone" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Phone Number
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setField('phone')(e.target.value)}
                      placeholder="+91 / International code"
                      className={inputClass(false)}
                    />
                  </div>

                  <div>
                    <label htmlFor="c-subject" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Subject *
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setField('subject')(e.target.value)}
                      placeholder="Export sourcing, freight, or general query"
                      className={inputClass(!!errors.subject)}
                    />
                    {errors.subject && <p className="mt-1 text-xs font-medium text-red-500">{errors.subject}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="c-message" className="mb-1.5 block text-sm font-bold text-navy-900">
                      Message *
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setField('message')(e.target.value)}
                      placeholder="Tell us about your product sourcing needs, export coordination, or freight enquiry..."
                      className={`${inputClass(!!errors.message)} resize-none`}
                    />
                    {errors.message && <p className="mt-1 text-xs font-medium text-red-500">{errors.message}</p>}
                  </div>
                </div>

                {failure && (
                  <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div className="text-sm text-amber-900">
                        <p className="font-semibold">{failure}</p>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          <a
                            href={buildMailtoUrl(form.subject.trim() || 'Business Enquiry', buildMessageSummary())}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-navy-800"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Send via Email
                          </a>
                          <a
                            href={buildWhatsAppUrl(buildMessageSummary())}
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
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-all duration-300 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    'Send Message'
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
