import { ArrowRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { type BrandProfile } from '../types/brands';

interface HeroSectionProps {
  brand: BrandProfile;
  onRequestConsultation: () => void;
}

const METRICS_STRIP = [
  {
    value: '14 Days',
    label: 'Typical first custom module launch for small teams',
  },
  {
    value: '42%',
    label: 'Average weekly admin hours saved across billing and stock',
  },
  {
    value: '99.4%',
    label: 'Inventory and GST invoice reconciliation accuracy',
  },
  {
    value: '100%',
    label: 'Built around your exact daily operations and staff roles',
  },
];

export function HeroSection({ brand, onRequestConsultation }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="top" className="border-b border-slate-200 bg-[#FAF9F6]">
      <div className="mx-auto max-w-[1200px] px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-slate-600">
              <span>{brand.heroKicker}</span>
              <span className="mx-2 text-slate-400" aria-hidden="true">
                ·
              </span>
              <span>{brand.domain}</span>
            </p>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-slate-950"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.35rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              {brand.heroHeadline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              {brand.heroSubcopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestConsultation}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${brand.accentButton} ${brand.accentFocusOutline}`}
              >
                <span>Request Quick Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#operations"
                className={`inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${brand.accentFocusOutline}`}
              >
                Preview Live Workflows
              </a>
            </div>

            <p className="mt-6 text-xs text-slate-500">
              <span>Free 20-minute workflow review</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>No generic per-seat lock-in</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>Dedicated onboarding for your staff</span>
            </p>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/hero_business_operations_1794830578445.jpg"
                  alt="Small business operations manager reviewing live inventory and billing sheets on a laptop"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-72 w-full object-cover sm:h-96 lg:h-full"
                />
              ) : (
                <div className="flex h-72 w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center sm:h-96 lg:h-full">
                  <Layers className="h-10 w-10 text-slate-500" aria-hidden="true" />
                  <p className="mt-3 font-display text-base font-semibold text-slate-800">
                    Unified Operations Workspace
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-slate-600">
                    Inventory, invoicing, and customer ledgers connected in one custom dashboard.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {METRICS_STRIP.map((metric) => (
            <div key={metric.value} className="p-6">
              <div className="font-display text-2xl font-bold tracking-tight text-slate-950 tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <p className="mt-1.5 text-sm leading-snug text-slate-600">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
