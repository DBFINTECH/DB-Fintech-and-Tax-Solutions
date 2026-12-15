import { ArrowRight, Minus, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { type BrandProfile } from '../types/brands';

interface OperationsPreviewProps {
  brand: BrandProfile;
  onSelectPresetForEnquiry: (moduleLabel: string, note: string) => void;
}

type PreviewTab = 'inventory' | 'invoicing' | 'crm' | 'compliance';

interface StockRow {
  sku: string;
  name: string;
  godown: string;
  onHand: number;
  reorderLevel: number;
  unitPrice: number;
  poQueued: boolean;
}

interface InvoiceLine {
  id: string;
  description: string;
  qty: number;
  rate: number;
}

interface CustomerRow {
  id: string;
  clientName: string;
  company: string;
  lastOrder: string;
  outstanding: number;
  nextFollowUp: string;
  done: boolean;
}

interface ComplianceTask {
  id: string;
  category: string;
  taskName: string;
  period: string;
  dueDate: string;
  docsSubmitted: boolean;
}

const INITIAL_STOCK: StockRow[] = [
  {
    sku: 'SKU-1042',
    name: '304 Stainless Valve 25mm',
    godown: 'Main Rack A2',
    onHand: 18,
    reorderLevel: 25,
    unitPrice: 420,
    poQueued: false,
  },
  {
    sku: 'SKU-1089',
    name: 'Heavy Duty Carton Tape (48mm)',
    godown: 'Dispatch Bay 1',
    onHand: 140,
    reorderLevel: 40,
    unitPrice: 65,
    poQueued: false,
  },
  {
    sku: 'SKU-1124',
    name: 'Copper Coupling Kit 15mm',
    godown: 'Main Rack B4',
    onHand: 9,
    reorderLevel: 20,
    unitPrice: 290,
    poQueued: false,
  },
  {
    sku: 'SKU-1190',
    name: 'Thermal Barcode Labels (1000/roll)',
    godown: 'Counter Store',
    onHand: 34,
    reorderLevel: 15,
    unitPrice: 310,
    poQueued: false,
  },
];

const INITIAL_INVOICE_LINES: InvoiceLine[] = [
  { id: 'l1', description: '304 Stainless Valve 25mm', qty: 12, rate: 420 },
  { id: 'l2', description: 'Copper Coupling Kit 15mm', qty: 8, rate: 290 },
  { id: 'l3', description: 'On-site Installation & Calibration', qty: 1, rate: 1500 },
];

const INITIAL_CUSTOMERS: CustomerRow[] = [
  {
    id: 'c1',
    clientName: 'Ramesh Kulkarni',
    company: 'Kulkarni Hardware & Pipes',
    lastOrder: '12 Nov 2026',
    outstanding: 18400,
    nextFollowUp: 'Quote renewal call',
    done: false,
  },
  {
    id: 'c2',
    clientName: 'Meera Nair',
    company: 'Coastline Bakery Supply',
    lastOrder: '09 Nov 2026',
    outstanding: 0,
    nextFollowUp: 'Monthly restock check-in',
    done: false,
  },
  {
    id: 'c3',
    clientName: 'Sanjay Verma',
    company: 'Verma Auto Spares',
    lastOrder: '03 Nov 2026',
    outstanding: 9250,
    nextFollowUp: 'Payment reminder & GST copy',
    done: true,
  },
];

const INITIAL_COMPLIANCE_TASKS: ComplianceTask[] = [
  {
    id: 't1',
    category: 'Taxation & Return Filing',
    taskName: 'Monthly GSTR-1 & GSTR-3B Return Filing',
    period: 'Oct 2026',
    dueDate: '20 Nov 2026',
    docsSubmitted: true,
  },
  {
    id: 't2',
    category: 'Accounting & Bookkeeping',
    taskName: 'Bank Statement & Vendor Ledger Reconciliation',
    period: 'Nov 2026 (Week 2)',
    dueDate: '18 Nov 2026',
    docsSubmitted: false,
  },
  {
    id: 't3',
    category: 'Data Entry & Digitization',
    taskName: 'Supplier Purchase Bills Batch Digitization (142 Vouchers)',
    period: 'Nov 2026',
    dueDate: '22 Nov 2026',
    docsSubmitted: false,
  },
  {
    id: 't4',
    category: 'Business Registration',
    taskName: 'MSME / Udyam Certificate & Trade License Update',
    period: 'FY 2026–27',
    dueDate: '30 Nov 2026',
    docsSubmitted: true,
  },
];

export function OperationsPreview({ brand, onSelectPresetForEnquiry }: OperationsPreviewProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('inventory');
  const [stockSearch, setStockSearch] = useState('');
  const [onlyLowStock, setOnlyLowStock] = useState(false);
  const [stockItems, setStockItems] = useState<StockRow[]>(INITIAL_STOCK);

  const [invoiceLines, setInvoiceLines] = useState<InvoiceLine[]>(INITIAL_INVOICE_LINES);
  const [taxRate, setTaxRate] = useState<number>(18);

  const [customers, setCustomers] = useState<CustomerRow[]>(INITIAL_CUSTOMERS);
  const [complianceTasks, setComplianceTasks] = useState<ComplianceTask[]>(INITIAL_COMPLIANCE_TASKS);

  const filteredStock = useMemo(() => {
    return stockItems.filter((item) => {
      const matchesQuery =
        item.name.toLowerCase().includes(stockSearch.toLowerCase()) ||
        item.sku.toLowerCase().includes(stockSearch.toLowerCase());
      const isLow = item.onHand < item.reorderLevel;
      return matchesQuery && (!onlyLowStock || isLow);
    });
  }, [stockItems, stockSearch, onlyLowStock]);

  const invoiceTotals = useMemo(() => {
    const subtotal = invoiceLines.reduce((sum, line) => sum + line.qty * line.rate, 0);
    const taxAmount = Math.round((subtotal * taxRate) / 100);
    const total = subtotal + taxAmount;
    return { subtotal, taxAmount, total };
  }, [invoiceLines, taxRate]);

  const togglePoQueue = (sku: string) => {
    setStockItems((prev) =>
      prev.map((row) => (row.sku === sku ? { ...row, poQueued: !row.poQueued } : row)),
    );
  };

  const adjustInvoiceQty = (id: string, delta: number) => {
    setInvoiceLines((prev) =>
      prev.map((line) =>
        line.id === id ? { ...line, qty: Math.max(1, line.qty + delta) } : line,
      ),
    );
  };

  const toggleCustomerDone = (id: string) => {
    setCustomers((prev) =>
      prev.map((row) => (row.id === id ? { ...row, done: !row.done } : row)),
    );
  };

  const toggleDocsSubmitted = (id: string) => {
    setComplianceTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, docsSubmitted: !task.docsSubmitted } : task,
      ),
    );
  };

  const handleRequestSimilar = () => {
    if (activeTab === 'inventory') {
      onSelectPresetForEnquiry(
        'Inventory Management',
        'Looking for custom SKU stock tracking, low-stock reorder alerts, and supplier purchase order management.',
      );
    } else if (activeTab === 'invoicing') {
      onSelectPresetForEnquiry(
        'Invoicing & Billing',
        'Need fast GST/tax invoicing with automatic stock deduction and payment due tracking.',
      );
    } else if (activeTab === 'crm') {
      onSelectPresetForEnquiry(
        'Customer Management',
        'Need a unified customer ledger to track order history, pending balances, and staff follow-up reminders.',
      );
    } else {
      onSelectPresetForEnquiry(
        'Taxation & Return Filing',
        'Looking for monthly accounting, purchase bill data entry, GST/income tax return filing, and business registration support.',
      );
    }
  };

  return (
    <section id="operations" className="border-b border-slate-200 bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className={`text-sm font-medium ${brand.accentText}`}>Interactive Workflow Preview</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              See how your team handles stock, billing, customers, and tax filings.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Workflow preview modules"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'inventory'}
              onClick={() => setActiveTab('inventory')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'inventory'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Inventory Desk
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'invoicing'}
              onClick={() => setActiveTab('invoicing')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'invoicing'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Invoice Builder
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'crm'}
              onClick={() => setActiveTab('crm')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'crm'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Customer Ledger
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'compliance'}
              onClick={() => setActiveTab('compliance')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'compliance'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Accounting &amp; Filing
            </button>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-8">
          {activeTab === 'inventory' && (
            <div>
              <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-950">
                    Daily Stock &amp; Reorder Queue
                  </h3>
                  <p className="text-sm text-slate-600">
                    Filter low-stock items and queue supplier purchase orders in one click.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={stockSearch}
                      onChange={(e) => setStockSearch(e.target.value)}
                      placeholder="Search SKU or item..."
                      aria-label="Search inventory SKU or item"
                      className="h-10 rounded-lg border border-slate-300 bg-white pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setOnlyLowStock((prev) => !prev)}
                    className={`h-10 rounded-lg border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      onlyLowStock
                        ? 'border-amber-700 bg-amber-50 text-amber-900'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {onlyLowStock ? 'Showing Low Stock Only' : 'Filter Low Stock'}
                  </button>
                </div>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                      <th className="py-3 pr-4">SKU</th>
                      <th className="py-3 pr-4">Item Description</th>
                      <th className="py-3 pr-4">Location</th>
                      <th className="py-3 pr-4 text-right">On Hand</th>
                      <th className="py-3 pr-4 text-right">Reorder At</th>
                      <th className="py-3 pr-4">Stock State</th>
                      <th className="py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStock.map((row) => {
                      const isLow = row.onHand < row.reorderLevel;
                      return (
                        <tr key={row.sku} className="hover:bg-slate-50/70">
                          <td className="py-3.5 pr-4 font-mono text-xs text-slate-600 tabular-nums">
                            {row.sku}
                          </td>
                          <td className="py-3.5 pr-4 font-medium text-slate-900">{row.name}</td>
                          <td className="py-3.5 pr-4 text-slate-600">{row.godown}</td>
                          <td className="py-3.5 pr-4 text-right font-mono tabular-nums text-slate-900">
                            {row.onHand}
                          </td>
                          <td className="py-3.5 pr-4 text-right font-mono tabular-nums text-slate-500">
                            {row.reorderLevel}
                          </td>
                          <td className="py-3.5 pr-4 text-xs font-medium">
                            {row.poQueued ? (
                              <span className="text-blue-700">PO Queued</span>
                            ) : isLow ? (
                              <span className="text-amber-800">Reorder Needed</span>
                            ) : (
                              <span className="text-slate-600">Healthy</span>
                            )}
                          </td>
                          <td className="py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => togglePoQueue(row.sku)}
                              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                                row.poQueued
                                  ? 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                                  : 'bg-slate-900 text-white hover:bg-slate-800'
                              }`}
                            >
                              {row.poQueued ? 'Cancel PO' : 'Queue PO'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredStock.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-sm text-slate-500">
                          No stock items match your filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'invoicing' && (
            <div>
              <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-950">
                    Invoice #INV-2026-0418 · Kulkarni Hardware &amp; Pipes
                  </h3>
                  <p className="text-sm text-slate-600">
                    Adjust line quantities or GST rate to see instant ledger calculation.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-600">Tax Slab:</span>
                  {[0, 5, 18].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setTaxRate(rate)}
                      className={`rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors tabular-nums cursor-pointer ${
                        taxRate === rate
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {rate}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                      <th className="py-3 pr-4">Line Item</th>
                      <th className="py-3 pr-4 text-right">Unit Rate</th>
                      <th className="py-3 pr-4 text-center">Quantity</th>
                      <th className="py-3 text-right">Line Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {invoiceLines.map((line) => (
                      <tr key={line.id}>
                        <td className="py-3.5 pr-4 font-medium text-slate-900">
                          {line.description}
                        </td>
                        <td className="py-3.5 pr-4 text-right font-mono tabular-nums text-slate-600">
                          ₹{line.rate.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3.5 pr-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${line.description}`}
                              onClick={() => adjustInvoiceQty(line.id, -1)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-8 text-center font-mono tabular-nums text-slate-900">
                              {line.qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${line.description}`}
                              onClick={() => adjustInvoiceQty(line.id, 1)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                        <td className="py-3.5 text-right font-mono font-medium tabular-nums text-slate-900">
                          ₹{(line.qty * line.rate).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 flex flex-col items-end border-t border-slate-200 pt-5">
                <dl className="w-full max-w-xs space-y-2 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <dt>Subtotal</dt>
                    <dd className="font-mono tabular-nums">
                      ₹{invoiceTotals.subtotal.toLocaleString('en-IN')}
                    </dd>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <dt>Tax ({taxRate}%)</dt>
                    <dd className="font-mono tabular-nums">
                      ₹{invoiceTotals.taxAmount.toLocaleString('en-IN')}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-950">
                    <dt>Net Payable</dt>
                    <dd className="font-mono tabular-nums">
                      ₹{invoiceTotals.total.toLocaleString('en-IN')}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}

          {activeTab === 'crm' && (
            <div>
              <div className="border-b border-slate-200 pb-5">
                <h3 className="font-display text-lg font-semibold text-slate-950">
                  Customer Accounts &amp; Follow-Up Schedule
                </h3>
                <p className="text-sm text-slate-600">
                  Track pending balances, last order dates, and staff follow-up actions in one place.
                </p>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                      <th className="py-3 pr-4">Client &amp; Business</th>
                      <th className="py-3 pr-4">Last Order</th>
                      <th className="py-3 pr-4 text-right">Due Balance</th>
                      <th className="py-3 pr-4">Next Action</th>
                      <th className="py-3 text-right">Follow-Up</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {customers.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 pr-4">
                          <div className="font-medium text-slate-900">{row.clientName}</div>
                          <div className="text-xs text-slate-500">{row.company}</div>
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-xs text-slate-600">
                          {row.lastOrder}
                        </td>
                        <td className="py-3.5 pr-4 text-right font-mono tabular-nums text-slate-900">
                          ₹{row.outstanding.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3.5 pr-4 text-slate-700">{row.nextFollowUp}</td>
                        <td className="py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => toggleCustomerDone(row.id)}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              row.done
                                ? 'border border-slate-300 bg-white text-slate-600 hover:bg-slate-100'
                                : 'bg-blue-700 text-white hover:bg-blue-800'
                            }`}
                          >
                            {row.done ? 'Completed' : 'Mark Followed Up'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'compliance' && (
            <div>
              <div className="border-b border-slate-200 pb-5">
                <h3 className="font-display text-lg font-semibold text-slate-950">
                  Accounting, Data Entry, Return Filing &amp; Registration Tracker
                </h3>
                <p className="text-sm text-slate-600">
                  Stay ahead of monthly GST filings, ledger reconciliation, invoice digitization, and
                  registration renewals.
                </p>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                      <th className="py-3 pr-4">Service Area</th>
                      <th className="py-3 pr-4">Deliverable / Filing</th>
                      <th className="py-3 pr-4">Period</th>
                      <th className="py-3 pr-4">Target Date</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {complianceTasks.map((task) => (
                      <tr key={task.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 pr-4 text-xs font-medium text-slate-600">
                          {task.category}
                        </td>
                        <td className="py-3.5 pr-4 font-medium text-slate-900">
                          {task.taskName}
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-xs text-slate-600">
                          {task.period}
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-xs tabular-nums text-slate-700">
                          {task.dueDate}
                        </td>
                        <td className="py-3.5 pr-4 text-xs font-medium">
                          {task.docsSubmitted ? (
                            <span className="text-emerald-800">Docs Ready</span>
                          ) : (
                            <span className="text-amber-800">Pending Upload</span>
                          )}
                        </td>
                        <td className="py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => toggleDocsSubmitted(task.id)}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              task.docsSubmitted
                                ? 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                                : 'bg-blue-700 text-white hover:bg-blue-800'
                            }`}
                          >
                            {task.docsSubmitted ? 'Reopen Docs' : 'Mark Docs Ready'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-500">
              Every table, tax rule, currency format, and filing schedule is customized to your
              business during onboarding.
            </p>
            <button
              type="button"
              onClick={handleRequestSimilar}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${brand.accentButton}`}
            >
              <span>Request This Workflow in Consultation</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
