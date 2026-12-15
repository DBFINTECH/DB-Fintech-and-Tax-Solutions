import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { type BrandProfile } from '../types/brands';
import { BrandLogo } from './BrandLogo';
import {
  BUSINESS_SERVICES,
  CREATED_SOFTWARES,
  type EnquirySubmission,
  SOLUTION_MODULES,
} from '../types/business';

interface ConsultationFormProps {
  brand: BrandProfile;
  selectedModules: string[];
  onToggleModule: (moduleLabel: string) => void;
  presetNote: string;
  embedded?: boolean;
  onOpenContactPage?: () => void;
}

const TEAM_SIZES = ['Solo Founder', '2–10 Staff', '11–50 Staff', '50+ Staff'];

export function ConsultationForm({
  brand,
  selectedModules,
  onToggleModule,
  presetNote,
  embedded = false,
  onOpenContactPage,
}: ConsultationFormProps) {
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [teamSize, setTeamSize] = useState('2–10 Staff');
  const [requirements, setRequirements] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<EnquirySubmission | null>(null);

  useEffect(() => {
    if (presetNote) {
      setRequirements((prev) => {
        if (!prev.trim()) {
          return presetNote;
        }
        return prev;
      });
    }
  }, [presetNote]);

  const validateClientSide = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (businessName.trim().length < 2) {
      errors.businessName = 'Please enter your business or shop name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'Please enter a valid 7 to 15 digit phone or WhatsApp number.';
    }
    if (selectedModules.length === 0) {
      errors.modules = 'Select at least one software module or service to discuss.';
    }
    if (requirements.trim().length < 10) {
      errors.requirements = 'Briefly describe what you need help with (min 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const clientErrors = validateClientSide();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          businessName: businessName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          teamSize,
          modules: selectedModules,
          requirements: requirements.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.errors && typeof data.errors === 'object') {
          setFieldErrors(data.errors);
        }
        setServerError(data.message || 'Unable to submit enquiry. Please check your details.');
        return;
      }

      setSubmission(data.enquiry);
    } catch {
      setServerError('Network error while sending your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmission(null);
    setFullName('');
    setBusinessName('');
    setEmail('');
    setPhone('');
    setRequirements('');
    setFieldErrors({});
    setServerError(null);
  };

  const formCard = (
    <div
      id={embedded ? 'contact-enquiry-form' : undefined}
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
              {submission ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="flex items-center gap-3 text-emerald-800">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-bold text-slate-950">
                      Consultation Request Received
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Thank you,{' '}
                    <span className="font-semibold text-slate-900">{submission.fullName}</span>.
                    Your enquiry for{' '}
                    <span className="font-semibold text-slate-900">{submission.businessName}</span>{' '}
                    has been logged for our software and compliance consultation team.
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-[#FAF9F6] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Reference ID</dt>
                      <dd className="mt-1 font-mono font-semibold text-slate-950 tabular-nums">
                        {submission.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Team Size</dt>
                      <dd className="mt-1 font-medium text-slate-900">{submission.teamSize}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Contact Email</dt>
                      <dd className="mt-1 text-slate-900">{submission.email}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Phone / WhatsApp</dt>
                      <dd className="mt-1 font-mono text-slate-900">{submission.phone}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-slate-500">Selected Solutions</dt>
                      <dd className="mt-1 font-medium text-slate-900">
                        {submission.modules.join(' · ')}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-slate-500">Submitted Requirements</dt>
                      <dd className="mt-1 text-slate-700">{submission.requirements}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      Enquiry Details
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Fields marked with * are required for us to prepare your consultation.
                    </p>
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-full-name"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Rajesh Sharma"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-business-name"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Business Name *
                      </label>
                      <input
                        id="enquiry-business-name"
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Sharma Hardware Mart"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                      {fieldErrors.businessName && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.businessName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@yourbusiness.com"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-slate-800">Team Size</span>
                    <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {TEAM_SIZES.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setTeamSize(size)}
                          className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            teamSize === size
                              ? 'border-blue-700 bg-blue-700 text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <span className="block text-sm font-medium text-slate-800">
                      Select Required Software &amp; Services *
                    </span>

                    <div>
                      <p className="text-xs font-medium text-slate-500">Custom Software Modules</p>
                      <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {SOLUTION_MODULES.map((mod) => {
                          const checked = selectedModules.includes(mod.shortLabel);
                          return (
                            <label
                              key={mod.id}
                              className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                                checked
                                  ? 'border-blue-700 bg-blue-50/70 font-medium text-slate-950'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleModule(mod.shortLabel)}
                                className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                              />
                              <span>{mod.shortLabel}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Accounting, Data Entry, Taxation &amp; Registration Services
                      </p>
                      <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {BUSINESS_SERVICES.map((service) => {
                          const checked = selectedModules.includes(service.shortLabel);
                          return (
                            <label
                              key={service.id}
                              className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                                checked
                                  ? 'border-blue-700 bg-blue-50/70 font-medium text-slate-950'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleModule(service.shortLabel)}
                                className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                              />
                              <span>{service.shortLabel}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Ready-to-Deploy Software Products
                      </p>
                      <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {CREATED_SOFTWARES.map((product) => {
                          const checked = selectedModules.includes(product.shortEnquiryLabel);
                          return (
                            <label
                              key={product.id}
                              className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                                checked
                                  ? 'border-blue-700 bg-blue-50/70 font-medium text-slate-950'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleModule(product.shortEnquiryLabel)}
                                className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                              />
                              <span>{product.shortEnquiryLabel}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {fieldErrors.modules && (
                      <p className="text-xs font-medium text-red-700">{fieldErrors.modules}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-requirements"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Your Requirements &amp; Service Details *
                    </label>
                    <textarea
                      id="enquiry-requirements"
                      rows={4}
                      required
                      value={requirements}
                      onChange={(e) => setRequirements(e.target.value)}
                      placeholder="Describe your daily billing/inventory workflow, monthly accounting volume, data entry backlog, GST/income tax filing, or new business registration needs..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                    {fieldErrors.requirements && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {fieldErrors.requirements}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
                    <p className="text-xs text-slate-500">
                      Zero obligation · We respond within 1 business day.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${brand.accentButton} ${brand.accentFocusOutline}`}
                    >
                      {submitting ? 'Submitting Enquiry...' : 'Request Quick Consultation'}
                    </button>
                  </div>
                </form>
              )}
    </div>
  );

  if (embedded) {
    return formCard;
  }

  return (
    <section id="consultation" className="bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className={`text-sm font-medium ${brand.accentText}`}>Quick Consultation Enquiry</p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Share your requirements—get a tailored software &amp; compliance plan.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Fill in your business details and select the software modules or accounting, data
                entry, taxation, registration, and return filing services you need. Our team at{' '}
                {brand.name} will schedule a quick 20-minute consultation.
              </p>

              <ol className="mt-8 space-y-5 border-t border-slate-200 pt-6">
                <li>
                  <p className="font-display text-sm font-semibold text-slate-950">
                    01. Operations &amp; Compliance Review (20 Mins)
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    We map your daily stock, billing, customer follow-ups, bookkeeping, and pending
                    tax or registration requirements.
                  </p>
                </li>
                <li>
                  <p className="font-display text-sm font-semibold text-slate-950">
                    02. Fixed-Scope Blueprint &amp; Retainer Quote
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Receive a clear module or monthly service breakdown, delivery schedule, and
                    transparent pricing.
                  </p>
                </li>
                <li>
                  <p className="font-display text-sm font-semibold text-slate-950">
                    03. Custom Setup, Data Entry &amp; Onboarding
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    We digitize your existing records, configure custom workflows, and handle
                    scheduled filings without disrupting daily work.
                  </p>
                </li>
              </ol>
            </div>

            <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <BrandLogo className="h-7 w-7" />
                <p className="font-display text-sm font-semibold text-slate-950">
                  Direct Contact · {brand.name}
                </p>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <MapPin
                    className={`mt-0.5 h-4 w-4 shrink-0 ${brand.accentText}`}
                    aria-hidden="true"
                  />
                  <a
                    href={brand.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-snug hover:text-slate-950 hover:underline"
                  >
                    {brand.address}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle
                    className={`h-4 w-4 shrink-0 ${brand.accentText}`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <a
                      href={brand.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-medium text-slate-800 hover:text-blue-700 hover:underline sm:text-sm"
                    >
                      {brand.whatsappDisplay}
                    </a>
                    <span className="text-xs text-slate-400">· WhatsApp &amp; Call</span>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className={`h-4 w-4 shrink-0 ${brand.accentText}`} aria-hidden="true" />
                  <a href={`mailto:${brand.email}`} className="hover:text-slate-950 hover:underline">
                    {brand.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Globe className={`h-4 w-4 shrink-0 ${brand.accentText}`} aria-hidden="true" />
                  <span>{brand.domain}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className={`h-4 w-4 shrink-0 ${brand.accentText}`} aria-hidden="true" />
                  <span className="font-mono text-xs sm:text-sm">{brand.hours}</span>
                </li>
              </ul>

              {onOpenContactPage && (
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={onOpenContactPage}
                    className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:underline cursor-pointer ${brand.accentText}`}
                  >
                    <span>Open full Contact Us page</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">{formCard}</div>
        </div>
      </div>
    </section>
  );
}
