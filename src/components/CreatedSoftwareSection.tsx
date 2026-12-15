import { Download, ExternalLink, Layers, Monitor, Network, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { type BrandProfile } from '../types/brands';
import { CREATED_SOFTWARES } from '../types/business';

interface CreatedSoftwareSectionProps {
  brand: BrandProfile;
  onEnquireProduct: (productLabel: string, presetNote: string) => void;
}

const FLEETCHALLAN_SAMPLE_ROWS = [
  { vehicle: 'MP-13-GA-4821', portal: 'Parivahan e-Challan', status: 'Synced · Pay Ready' },
  { vehicle: 'RJ-09-GB-7190', portal: 'Virtual Court', status: 'Notice Tracked' },
  { vehicle: 'GJ-01-HT-3044', portal: 'NP & VLTD (AIS-140)', status: 'WhatsApp Alert Set' },
];

function FleetChallanDesktopPreview() {
  return (
    <div className="flex w-full flex-col justify-between bg-slate-950 p-6 text-slate-100 sm:p-8">
      <div>
        <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Monitor className="h-4 w-4 text-blue-400" aria-hidden="true" />
            <span className="font-mono text-xs font-medium text-slate-200">
              FleetChallan Desktop · Win 7–11 x64
            </span>
          </div>
          <span className="font-mono text-xs text-slate-400">LAN :3000</span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3.5">
            <p className="font-mono text-lg font-bold text-white tabular-nums">42</p>
            <p className="mt-0.5 text-xs text-slate-400">Traffic &amp; RTO Portals</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3.5">
            <p className="font-mono text-lg font-bold text-white tabular-nums">Win 7–11</p>
            <p className="mt-0.5 text-xs text-slate-400">Zero-npm Offline Setup</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3.5">
            <div className="flex items-center gap-1.5 text-blue-400">
              <Network className="h-3.5 w-3.5" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold text-white">Multi-PC LAN</p>
            </div>
            <p className="mt-1 text-xs text-slate-400">Shared office fleet DB</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3.5">
            <div className="flex items-center gap-1.5 text-blue-400">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold text-white">Auto Alerts</p>
            </div>
            <p className="mt-1 text-xs text-slate-400">WhatsApp Cloud &amp; SMTP</p>
          </div>
        </div>

        <div className="mt-5 rounded-lg border border-slate-800 bg-slate-900/70">
          <div className="flex items-center justify-between border-b border-slate-800 px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
            <span>Vehicle / Portal Queue</span>
            <span>Status</span>
          </div>
          <div className="divide-y divide-slate-800/80">
            {FLEETCHALLAN_SAMPLE_ROWS.map((row) => (
              <div
                key={row.vehicle}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <p className="font-mono font-semibold text-white tabular-nums">{row.vehicle}</p>
                  <p className="text-[11px] text-slate-400">{row.portal}</p>
                </div>
                <span className="font-mono text-[11px] text-blue-300">{row.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-slate-800 pt-4 text-xs leading-relaxed text-slate-400">
        Includes Chrome Auto-Fill extension, local PDF &amp; Excel (.xls) exports, silent desktop
        launcher, and automatic fleet database backup on uninstall.
      </div>
    </div>
  );
}

export function CreatedSoftwareSection({
  brand,
  onEnquireProduct,
}: CreatedSoftwareSectionProps) {
  const [activeTabs, setActiveTabs] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      CREATED_SOFTWARES.map((product) => [product.id, product.featureTabs[0]?.id ?? '']),
    ),
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="software" className="border-b border-slate-200 bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className={`text-sm font-medium ${brand.accentText}`}>Created Software Portfolio</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Production software built by {brand.name}.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Explore our ready-to-deploy industry platforms with live demo access, or request a
            tailored deployment for your business.
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {CREATED_SOFTWARES.map((product) => {
            const currentTabId = activeTabs[product.id] ?? product.featureTabs[0]?.id;
            const activeTabObj =
              product.featureTabs.find((t) => t.id === currentTabId) ?? product.featureTabs[0];

            return (
              <article
                key={product.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
                  <div className="p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-xs font-medium text-slate-500">
                        {product.industryMeta}
                      </p>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-base font-medium text-slate-700">{product.tagline}</p>

                      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {product.summary}
                      </p>

                      <div className="mt-6">
                        <div
                          role="tablist"
                          aria-label={`${product.name} feature categories`}
                          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-[#FAF9F6] p-1"
                        >
                          {product.featureTabs.map((tab) => {
                            const selected = tab.id === activeTabObj?.id;
                            return (
                              <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() =>
                                  setActiveTabs((prev) => ({ ...prev, [product.id]: tab.id }))
                                }
                                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                  selected
                                    ? 'bg-slate-900 text-white'
                                    : 'text-slate-600 hover:text-slate-950'
                                }`}
                              >
                                {tab.label}
                              </button>
                            );
                          })}
                        </div>

                        {activeTabObj && (
                          <div className="mt-4 space-y-3 border-t border-slate-200 pt-4">
                            {activeTabObj.items.map((item) => (
                              <div key={item.title} className="text-sm">
                                <p className="font-semibold text-slate-900">{item.title}</p>
                                <p className="mt-0.5 leading-relaxed text-slate-600">
                                  {item.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-8 border-t border-slate-200 pt-6">
                      <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                        <div>
                          <dt className="font-medium text-slate-500">Demo &amp; Licensing Plans</dt>
                          <dd className="mt-1 font-mono font-medium text-slate-900 tabular-nums">
                            {product.trialAndPricing}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-medium text-slate-500">Supported Platforms</dt>
                          <dd className="mt-1 font-medium text-slate-900">{product.platforms}</dd>
                        </div>
                      </dl>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={product.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${brand.accentButton} ${brand.accentFocusOutline}`}
                        >
                          <span>Launch Live Demo</span>
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            onEnquireProduct(
                              product.shortEnquiryLabel,
                              `Interested in ${product.name} (${product.tagline}) — would like a walkthrough, licensing details, or custom setup for our team.`,
                            )
                          }
                          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                        >
                          Enquire for {product.name}
                        </button>

                        {product.downloadLinks?.map((dl) => (
                          <a
                            key={dl.label}
                            href={dl.url}
                            download={dl.downloadName}
                            target={dl.downloadName ? undefined : '_blank'}
                            rel={dl.downloadName ? undefined : 'noopener noreferrer'}
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-[#FAF9F6] px-4 py-2.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{dl.label}</span>
                          </a>
                        ))}
                      </div>

                      <p className="mt-3 text-xs text-slate-500">{product.demoNote}</p>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 bg-slate-100 lg:col-span-5 lg:border-t-0 lg:border-l flex">
                    {product.visualVariant === 'fleetchallan-desktop' ? (
                      <FleetChallanDesktopPreview />
                    ) : !failedImages[product.id] ? (
                      <img
                        src={product.imagePath}
                        alt={product.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="h-72 w-full object-cover sm:h-96 lg:h-full"
                      />
                    ) : (
                      <div className="flex h-72 w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center sm:h-96 lg:h-full">
                        <Layers className="h-10 w-10 text-slate-500" aria-hidden="true" />
                        <p className="mt-3 font-display text-base font-semibold text-slate-800">
                          {product.name}
                        </p>
                        <p className="mt-1 max-w-xs text-sm text-slate-600">{product.tagline}</p>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
