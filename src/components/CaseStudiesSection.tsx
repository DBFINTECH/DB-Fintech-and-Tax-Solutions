import { useState } from 'react';
import { type BrandProfile } from '../types/brands';

interface CaseStudiesSectionProps {
  brand: BrandProfile;
}

interface CaseStudy {
  sector: string;
  business: string;
  headlineMetric: string;
  before: string;
  solution: string;
  quote: string;
  author: string;
  role: string;
}

function getCaseStudies(brandName: string): CaseStudy[] {
  return [
    {
      sector: 'Wholesale Distribution',
      business: 'Mahajan Electricals & Cables',
      headlineMetric: '11 Hours Saved Weekly on Billing & Stock Reconciliation',
      before:
        'Used separate Excel sheets for godown stock and manual billing books, causing frequent dispatch mismatches.',
      solution:
        'Custom barcode-ready inventory ledger linked directly to GST invoicing and supplier reorder alerts.',
      quote:
        'Our counter staff now generates an accurate bill in 20 seconds and stock updates automatically across both warehouses.',
      author: 'Vikram Mahajan',
      role: 'Managing Partner, Mahajan Electricals',
    },
    {
      sector: 'Service & Repair Workshop',
      business: 'Precision Fleet Care',
      headlineMetric: '+34% Repeat Service Retention in 6 Months',
      before:
        'Customer vehicle histories and parts warranties were scattered across paper job cards and phone chats.',
      solution:
        'Tailored job-card CRM with spare parts inventory tracking, automated service due reminders, and digital estimates.',
      quote:
        'We never miss a preventive maintenance follow-up anymore, and customers trust our itemized digital invoices.',
      author: 'Anita Deshmukh',
      role: 'Operations Director, Precision Fleet Care',
    },
    {
      sector: 'Small-Batch Manufacturing',
      business: 'Shakti Packaging Co.',
      headlineMetric: '99.4% Raw Material & Dispatch Accuracy',
      before:
        'Raw roll consumption and finished carton deliveries were reconciled only at month-end.',
      solution:
        'Custom production batch tracker tied to raw material stock, customer order schedules, and partial delivery challans.',
      quote: `${brandName} built around our exact factory steps instead of forcing us into bloated enterprise menus.`,
      author: 'Harish Patel',
      role: 'Founder, Shakti Packaging Co.',
    },
  ];
}

export function CaseStudiesSection({ brand }: CaseStudiesSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const caseStudies = getCaseStudies(brand.name);

  return (
    <section id="case-studies" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className={`text-sm font-medium ${brand.accentText}`}>Measured Business Outcomes</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Practical software tailored to small teams, proven on real daily operations.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              Off-the-shelf tools force small businesses to pay for dozens of unused features while
              still relying on side spreadsheets. We build only what your business needs—and train
              your staff until it runs smoothly every day.
            </p>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/custom_software_meeting_1794830578910.jpg"
                  alt="Business founder and software engineer mapping custom operational workflows together"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-64 w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-64 w-full items-center justify-center bg-slate-100 p-6 text-center text-sm text-slate-600 lg:h-full">
                  Direct workflow mapping with {brand.name} engineers
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <article
              key={study.business}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAF9F6] p-6 sm:p-7"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">
                  <span>{study.sector}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{study.business}</span>
                </p>

                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-950 tabular-nums">
                  {study.headlineMetric}
                </h3>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-900">Before: </span>
                    {study.before}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Built: </span>
                    {study.solution}
                  </p>
                </div>
              </div>

              <blockquote className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-sm leading-relaxed text-slate-800">“{study.quote}”</p>
                <footer className="mt-3 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">{study.author}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{study.role}</span>
                </footer>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
