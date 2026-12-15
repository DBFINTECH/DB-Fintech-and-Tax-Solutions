import { Check, Plus } from 'lucide-react';
import { useState } from 'react';
import { type BrandProfile } from '../types/brands';
import { BUSINESS_SERVICES, SOLUTION_MODULES } from '../types/business';

interface SolutionsBentoProps {
  brand: BrandProfile;
  selectedModules: string[];
  onToggleModule: (moduleLabel: string) => void;
  onProceedToEnquiry: () => void;
}

type CategoryFilter = 'all' | 'software' | 'service';

export function SolutionsBento({
  brand,
  selectedModules,
  onToggleModule,
  onProceedToEnquiry,
}: SolutionsBentoProps) {
  const [inventoryImgFailed, setInventoryImgFailed] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  const showSoftware = categoryFilter === 'all' || categoryFilter === 'software';
  const showServices = categoryFilter === 'all' || categoryFilter === 'service';

  return (
    <section id="solutions" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className={`text-sm font-medium ${brand.accentText}`}>
              Software Solutions &amp; Business Services
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Custom software and managed accounting, taxation &amp; registration under one roof.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter solutions and services"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-[#FAF9F6] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={categoryFilter === 'all'}
              onClick={() => setCategoryFilter('all')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              All Offerings (8)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={categoryFilter === 'software'}
              onClick={() => setCategoryFilter('software')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === 'software'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Software Solutions (4)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={categoryFilter === 'service'}
              onClick={() => setCategoryFilter('service')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === 'service'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Accounting &amp; Tax (4)
            </button>
          </div>
        </div>

        {showSoftware && (
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Custom Software Modules
              </h3>
              <span className="text-xs text-slate-500">
                Tailored to your daily operations and team roles
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {SOLUTION_MODULES.map((mod, index) => {
                const isWide = index === 0 || index === 3;
                const isSelected = selectedModules.includes(mod.shortLabel);

                return (
                  <article
                    key={mod.id}
                    className={`flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAF9F6] p-6 sm:p-8 transition-colors duration-150 ${
                      isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                    }`}
                  >
                    <div
                      className={
                        index === 0
                          ? 'grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch'
                          : 'flex flex-col'
                      }
                    >
                      <div className={index === 0 ? 'md:col-span-7 flex flex-col' : ''}>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-xs font-medium text-slate-500">
                            {mod.number}. {mod.shortLabel}
                          </span>
                        </div>

                        <h4 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                          {mod.title}
                        </h4>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                          {mod.summary}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
                          {mod.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="mt-1 font-semibold text-blue-700" aria-hidden="true">
                                —
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {index === 0 && (
                        <div className="md:col-span-5 flex">
                          <div className="w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                            {!inventoryImgFailed ? (
                              <img
                                src="/src/assets/images/inventory_stock_tablet_1794830578723.jpg"
                                alt="Warehouse coordinator checking live SKU stock counts on a tablet"
                                referrerPolicy="no-referrer"
                                onError={() => setInventoryImgFailed(true)}
                                className="h-56 w-full object-cover md:h-full"
                              />
                            ) : (
                              <div className="flex h-56 w-full items-center justify-center bg-slate-100 p-4 text-center text-xs text-slate-500 md:h-full">
                                Real-time Inventory &amp; Barcode Ledger
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                      <p className="text-xs font-medium text-slate-600">{mod.outcomeMetric}</p>

                      <button
                        type="button"
                        onClick={() => onToggleModule(mod.shortLabel)}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${brand.accentFocusOutline} ${
                          isSelected
                            ? brand.accentButton
                            : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Included in Enquiry</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Include in Enquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {showServices && (
          <div className={showSoftware ? 'mt-12' : 'mt-10'}>
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Accounting, Data Entry, Taxation &amp; Registration Services
              </h3>
              <span className="text-xs text-slate-500">
                Ongoing compliance and back-office execution for small businesses
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {BUSINESS_SERVICES.map((service) => {
                const isSelected = selectedModules.includes(service.shortLabel);

                return (
                  <article
                    key={service.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAF9F6] p-6 sm:p-8 transition-colors duration-150"
                  >
                    <div>
                      <span className="font-mono text-xs font-medium text-slate-500">
                        {service.number}. {service.shortLabel}
                      </span>

                      <h4 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                        {service.title}
                      </h4>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {service.summary}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-1 font-semibold text-blue-700" aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                      <p className="text-xs font-medium text-slate-600">{service.outcomeMetric}</p>

                      <button
                        type="button"
                        onClick={() => onToggleModule(service.shortLabel)}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${brand.accentFocusOutline} ${
                          isSelected
                            ? brand.accentButton
                            : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Included in Enquiry</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Include in Enquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-[#FAF9F6] px-6 py-5 sm:flex-row sm:items-center">
          <div className="text-sm text-slate-700">
            <span className="font-semibold text-slate-950">
              {selectedModules.length}{' '}
              {selectedModules.length === 1 ? 'offering selected' : 'offerings selected'}
            </span>
            <span className="mx-2 text-slate-400" aria-hidden="true">
              ·
            </span>
            <span>
              {selectedModules.length > 0
                ? selectedModules.join(', ')
                : 'Select one or more modules or services to include in your consultation'}
            </span>
          </div>

          <button
            type="button"
            onClick={onProceedToEnquiry}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-slate-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Continue to Enquiry Form
          </button>
        </div>
      </div>
    </section>
  );
}
