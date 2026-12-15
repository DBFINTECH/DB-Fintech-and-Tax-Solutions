import {
  ArrowLeft,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { type BrandProfile } from '../types/brands';
import { ConsultationForm } from './ConsultationForm';

interface ContactPageProps {
  brand: BrandProfile;
  selectedModules: string[];
  onToggleModule: (moduleLabel: string) => void;
  presetNote: string;
  onBackToHome: () => void;
}

const SERVICE_DESKS = [
  {
    title: 'Custom Software & Product Demos',
    description:
      'Walkthroughs and setup enquiries for QuarryLedger, LiftSync Pro, FleetSync Pro, or bespoke billing, inventory, and ledger software.',
  },
  {
    title: 'Accounting & Back-Office Data Entry',
    description:
      'Monthly Tally/bookkeeping upkeep, invoice digitization, ledger reconciliation, and bulk record entry for trading and service firms.',
  },
  {
    title: 'Taxation, Registrations & Return Filing',
    description:
      'GST registration and monthly/quarterly returns, Income Tax Return (ITR) filing, MSME/Udyam, Shop Act, and compliance notices.',
  },
];

export function ContactPage({
  brand,
  selectedModules,
  onToggleModule,
  presetNote,
  onBackToHome,
}: ContactPageProps) {
  return (
    <div id="top" className="bg-[#FAF9F6]">
      {/* Page Header Band */}
      <section className="border-b border-slate-200 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className={`text-sm font-medium ${brand.accentText}`}>
                Contact Us · {brand.name}
              </p>
              <h1
                className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Speak directly with our software &amp; tax compliance team.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                Visit our office in Nagda, reach us instantly on WhatsApp, or send your project and
                filing requirements using the form below. We respond within one business day.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${brand.accentButton} ${brand.accentFocusOutline}`}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Now</span>
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Contact Channels */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Office Address */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#FAF9F6] text-blue-700">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-slate-950">
                  Office Address
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{brand.address}</p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <a
                  href={brand.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-sm font-medium hover:underline ${brand.accentText}`}
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* WhatsApp & Phone */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#FAF9F6] text-blue-700">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-slate-950">
                  WhatsApp &amp; Phone
                </h2>
                <p className="mt-2 font-mono text-base font-semibold text-slate-900 tabular-nums">
                  {brand.whatsappDisplay}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Quick software demos, billing support, and tax document queries.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4">
                <a
                  href={brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-sm font-medium hover:underline ${brand.accentText}`}
                >
                  <span>Chat on WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={brand.phoneHref}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-950 hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>

            {/* Email & Hours */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#FAF9F6] text-blue-700">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-slate-950">
                  Email &amp; Working Hours
                </h2>
                <p className="mt-2 text-sm font-medium text-slate-900">
                  <a href={`mailto:${brand.email}`} className="hover:text-blue-700 hover:underline">
                    {brand.email}
                  </a>
                </p>
                <div className="mt-2 space-y-1 text-sm text-slate-600">
                  <p className="flex items-center gap-2">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    <span>{brand.domain}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    <span className="font-mono text-xs">{brand.hours}</span>
                  </p>
                </div>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <a
                  href={`mailto:${brand.email}?subject=Business%20Enquiry%20-%20DB%20FinTech%20%26%20Tax%20Solutions`}
                  className={`inline-flex items-center gap-1.5 text-sm font-medium hover:underline ${brand.accentText}`}
                >
                  <span>Send an Email</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Detailed Enquiry Form + Service Desks */}
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className={`text-sm font-medium ${brand.accentText}`}>How We Help</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  Send us your business or compliance requirements.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Whether you are visiting locally in Nagda &amp; Ujjain district or working with us
                  remotely from anywhere in India, share the modules or services you need and we
                  will follow up with a clear plan.
                </p>
              </div>

              <div className="space-y-5 border-t border-slate-200 pt-6">
                {SERVICE_DESKS.map((desk, index) => (
                  <div key={desk.title}>
                    <p className="font-display text-sm font-semibold text-slate-950">
                      0{index + 1}. {desk.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {desk.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="font-display text-sm font-semibold text-slate-950">
                  In-Person &amp; Remote Support Coverage
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Walk-in consultations are available at our Gulab Bai Colony, Nagda office during
                  business hours. For outstation clients across Madhya Pradesh and India, we conduct
                  screen-share software demos, remote onboarding, and digital tax document
                  collection over WhatsApp and email.
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <dt className="font-medium text-slate-500">District &amp; State</dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      Nagda, Dist. Ujjain (M.P.)
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-slate-500">Response SLA</dt>
                    <dd className="mt-1 font-medium text-slate-900">Within 1 Business Day</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm
                brand={brand}
                selectedModules={selectedModules}
                onToggleModule={onToggleModule}
                presetNote={presetNote}
                embedded
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
