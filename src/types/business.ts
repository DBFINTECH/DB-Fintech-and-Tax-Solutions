export interface SolutionModule {
  id: string;
  number: string;
  category: 'software' | 'service';
  title: string;
  shortLabel: string;
  summary: string;
  deliverables: string[];
  outcomeMetric: string;
}

export interface SoftwareFeatureItem {
  title: string;
  detail: string;
}

export interface SoftwareFeatureTab {
  id: string;
  label: string;
  items: SoftwareFeatureItem[];
}

export interface SoftwareDownloadLink {
  label: string;
  url: string;
  downloadName?: string;
}

export interface CreatedSoftwareProduct {
  id: string;
  name: string;
  tagline: string;
  industryMeta: string;
  shortEnquiryLabel: string;
  summary: string;
  imagePath: string;
  imageAlt: string;
  visualVariant?: 'image' | 'fleetchallan-desktop';
  liveDemoUrl: string;
  demoNote: string;
  trialAndPricing: string;
  platforms: string;
  downloadLinks?: SoftwareDownloadLink[];
  featureTabs: SoftwareFeatureTab[];
}

export const CREATED_SOFTWARES: CreatedSoftwareProduct[] = [
  {
    id: 'fleetchallan',
    name: 'FleetChallan',
    tagline: 'RTO & Traffic Challan Tracker — Hybrid Offline Desktop & Online Cloud Engine',
    industryMeta: 'Fleet Compliance · 42 Traffic & RTO Portals · Windows 7–11 & Web',
    shortEnquiryLabel: 'FleetChallan (RTO & Traffic Challan Tracker)',
    summary:
      'Commercial fleet operators and transport agencies frequently face surprise penalties from unnoticed state traffic challans, pending Virtual Court notices, and expired RC, National Permit, or VLTD (AIS-140) records. FleetChallan unifies live challan sync across 42 Indian Traffic & RTO portals, direct one-click payment launch with Chrome auto-fill, automated WhatsApp & email expiry alerts, PDF/Excel reporting, and multi-PC office LAN access in a 100% offline-installable Windows 7–11 and online-workable suite.',
    imagePath: '',
    imageAlt: 'FleetChallan Windows 7 to 11 hybrid desktop and RTO challan tracking workspace',
    visualVariant: 'fleetchallan-desktop',
    liveDemoUrl: 'https://sbt-fleetchallan-rto-traffic-challan-tracker.ai.studio',
    demoNote:
      'Launch the live web demo immediately or request the Windows 7–11 offline & multi-PC LAN edition for your fleet office.',
    trialAndPricing: '7-Day Trial Edition · License Key Activation · Hybrid Cloud + Desktop',
    platforms: 'Windows 7 SP1 – 11 (x86/x64 Offline + LAN) · Cloud Web App',
    featureTabs: [
      {
        id: 'challan-rto-sync',
        label: 'Challan & 42 RTO Portals',
        items: [
          {
            title: 'Live e-Challan, RC, National Permit & VLTD Sync',
            detail:
              'Supports VahanFin (api.echallan.app), API Sathi (rc-challan, goods vehicle RC, vehicle RC), dedicated National Permit & VLTD (AIS-140) gateways, and custom Indian Parivahan/Vahan relays.',
          },
          {
            title: 'Direct Pay Now & Chrome Auto-Fill Extension',
            detail:
              'One-click launch into official Parivahan, Virtual Court, and all 42 State Traffic & RTO portals with bundled Chrome auto-fill support taking operators straight to the payment step.',
          },
        ],
      },
      {
        id: 'alerts-reports',
        label: 'WhatsApp Alerts & Reports',
        items: [
          {
            title: 'Automated Multi-Number WhatsApp & Email Dispatch',
            detail:
              'Scheduled compliance and challan expiry notifications via official Meta WhatsApp Cloud API, Twilio, or custom webhooks alongside SMTP (Gmail/Outlook/Zoho) and Resend email alerts.',
          },
          {
            title: 'Offline-Ready Multi-View PDF & Excel (.XLS) Exports',
            detail:
              'Generate clean vehicle-wise challan ledgers, pending fine audits, and compliance reports locally at any time—even when working without internet connectivity.',
          },
        ],
      },
      {
        id: 'offline-win-lan',
        label: 'Win 7–11 Offline & LAN',
        items: [
          {
            title: '100% Offline Windows 7 SP1 – Windows 11 Deployment',
            detail:
              'Supports 32-bit (x86) and 64-bit (x64) Windows PCs with silent background launch and automatic local fleet database backups.',
          },
          {
            title: 'Multi-System Office LAN & Cloud Hybrid Mode',
            detail:
              'Allows multiple office computers on the same network to share one local fleet database simultaneously, paired with online cloud web access.',
          },
        ],
      },
    ],
  },
  {
    id: 'fleetsync-pro',
    name: 'FleetSync Pro',
    tagline: 'Fleet Expense & Compliance Management',
    industryMeta: 'Transport & Tanker Fleets · mParivahan / Sarathi Sync · Offline PWA',
    shortEnquiryLabel: 'FleetSync Pro (Fleet & Tanker Suite)',
    summary:
      'Transport and tanker fleet operators often struggle with scattered paper vouchers, delayed driver settlements, untracked spare parts, and missed driving license or vehicle permit renewals. FleetSync Pro is a mobile-first, real-time multi-user fleet operations platform that centralizes daily fleet expense entry, vehicle/tanker cost drill-downs, spare parts inventory, driver settlements (Hisab), and official mParivahan/Sarathi license & compliance tracking in one synced workspace.',
    imagePath: '/src/assets/images/fleetsync_tanker_yard_1794831864809.jpg',
    imageAlt:
      'Commercial tanker fleet yard with operations manager checking dispatch logs on a tablet',
    liveDemoUrl: 'https://ais-pre-t5nj5grfx3b4bekqkchuui-406431896074.asia-northeast1.run.app',
    demoNote:
      'Live multi-user web & offline PWA preview available directly via the shared app link.',
    trialAndPricing: 'Multi-User Real-Time Sync · Custom Licensing & QR Onboarding',
    platforms: 'Mobile-First Web · Offline-Capable PWA · WebSocket Multi-Device',
    featureTabs: [
      {
        id: 'expenses-sync',
        label: 'Expenses, Sync & Tankers',
        items: [
          {
            title: 'Real-Time Multi-User Sync & Offline PWA Support',
            detail:
              'Instant WebSocket updates across devices with offline expense queueing and automatic background sync when reconnected.',
          },
          {
            title: 'Fleet Expense Entry & Tanker Drill-Down Analytics',
            detail:
              'Categorized expense logging by expense head and vehicle/tanker, paired with cost-per-vehicle analytics and explorer views.',
          },
        ],
      },
      {
        id: 'driver-compliance',
        label: 'Drivers, mParivahan & Hisab',
        items: [
          {
            title: 'Driver Database & mParivahan / Sarathi License Verification',
            detail:
              'Scans license images/screenshots and parses official mParivahan/Sarathi portal details (Transport, Non-Transport, Hazardous, Commercial Badge, Hill endorsements, and Class of Vehicles) with zero estimated dates.',
          },
          {
            title: 'Unified Compliance & Expiry Alerts',
            detail:
              'Proactive expiry tracking across driver licenses and tanker/vehicle documents.',
          },
          {
            title: 'Driver Hisab (Settlement Ledger)',
            detail:
              'Dedicated driver account ledger for advances, trip allowances, and balance reconciliation.',
          },
        ],
      },
      {
        id: 'spares-rbac',
        label: 'Spares, RBAC & Portal',
        items: [
          {
            title: 'Spare Parts & Stock Inventory',
            detail:
              'Inward stock receipts, vehicle-wise stock issues, sub-item tracking, and stock adjustments.',
          },
          {
            title: 'Role-Based Access Control (RBAC) & Client/License Portal',
            detail:
              'Granular tab-level user permissions, multi-theme UI (Dark / Light / Fantasy), QR invite onboarding, and built-in MP4 walkthrough & promo video generators.',
          },
        ],
      },
    ],
  },
  {
    id: 'quarry-ledger',
    name: 'QuarryLedger',
    tagline: 'Stone Crusher Plant & Compliance Management Suite',
    industryMeta: 'Aggregate & Mining Operations · HSN 2517 · English & हिन्दी',
    shortEnquiryLabel: 'QuarryLedger (Crusher & Compliance Suite)',
    summary:
      'Stone crusher and aggregate quarry operators often struggle with disconnected weighbridge logs, unplanned crusher breakdowns, stockpile shrinkage, missed mining royalty filings, and manual GST reconciliation. QuarryLedger unifies real-time plant telemetry, aggregate inventory, preventive maintenance, statutory mining compliance (e-TP, DMF, NMET, TCS), and GST invoicing with TallyPrime, Zoho Books, and QuickBooks sync inside one cloud-synchronized, role-secured platform.',
    imagePath: '/src/assets/images/quarry_ledger_plant_1794831586070.jpg',
    imageAlt: 'Modern stone crusher plant, aggregate stockpiles, and weighbridge control cabin',
    liveDemoUrl: 'https://ais-pre-kecvd75s722li47ltjavaz-406431896074.asia-northeast1.run.app',
    demoNote:
      'New Google sign-ins on the live app receive an automatic 15-day full-feature Demo Edition.',
    trialAndPricing: '15-Day Full-Feature Demo · Annual ₹1,999 · Lifetime ₹5,999',
    platforms: 'PWA / WebAPK · Windows (.ZIP & .EXE) · Android (.APK)',
    featureTabs: [
      {
        id: 'telemetry-stock',
        label: 'Telemetry, Stock & Maintenance',
        items: [
          {
            title: 'Real-Time Crusher Telemetry & Production Efficiency (OEE)',
            detail:
              'Live tracking of throughput (TPH), motor load (Amps), energy consumption (kWh/ton), shift output, and operating status across Primary Jaw, Secondary Cone, Tertiary VSI, Vibrating Screen, and Weighbridge stages.',
          },
          {
            title: 'Aggregate Stockyard & Grade Inventory',
            detail:
              'Grade-wise tracking (20mm, 10mm, Crusher Dust, GSB, etc.) with minimum threshold alerts, daily production vs. dispatch balances, and stockyard valuation.',
          },
          {
            title: 'Preventive Maintenance & Mobile Alerts',
            detail:
              'Hour-meter service intervals, breakdown & liner replacement scheduling, and multi-channel stakeholder alerts via SMS, WhatsApp, and in-app thresholds.',
          },
        ],
      },
      {
        id: 'compliance-gst',
        label: 'Royalty Compliance & GST Sync',
        items: [
          {
            title: 'Mining Royalty & Regulatory Compliance',
            detail:
              'End-to-end tracking of e-TP transit passes, District Mineral Foundation (DMF), National Mineral Exploration Trust (NMET), TCS, pollution consents, and weighbridge calibrations.',
          },
          {
            title: 'GST Invoicing (HSN 2517) & Accounting Sync',
            detail:
              'Automated CGST+SGST / IGST invoice calculation with royalty pass-through and direct export/reconciliation for TallyPrime XML, Zoho Books, and QuickBooks.',
          },
        ],
      },
      {
        id: 'access-platforms',
        label: 'RBAC, Bilingual Help & Platforms',
        items: [
          {
            title: 'Cloud RBAC, Direct Invitations & Licensing',
            detail:
              '7-tier role-based access control, direct workspace invitation links, 15-day full-feature registered demo, one-tap annual (₹1,999) or lifetime (₹5,999) plans, and Creator-issued single-use registration keys bound to client email IDs.',
          },
          {
            title: 'Multi-Display UI, Bilingual Help & Video Demo',
            detail:
              'Light, Dark, and Fantasy themes; searchable English + हिन्दी help manual (HTML/Markdown/Print); and a 6-language interactive demo player with voice instructions and .MP4 export.',
          },
          {
            title: 'Cross-Platform Deployment',
            detail:
              'Installable as a Progressive Web App (PWA / Android WebAPK), complete Windows Desktop package (.ZIP local launcher & .EXE builder), and Android Mobile Capacitor .APK package.',
          },
        ],
      },
    ],
  },
  {
    id: 'liftsync-pro',
    name: 'LiftSync Pro',
    tagline:
      'Elevator Operations, Spare Parts, Contractor Ledger & Expense Management Platform',
    industryMeta: 'Elevator AMC & Installation · CEIG Compliance · Web, Desktop & Mobile',
    shortEnquiryLabel: 'LiftSync Pro (Elevator & AMC Suite)',
    summary:
      'Elevator installation, AMC, and maintenance companies often struggle with scattered Excel sheets, untracked spare parts issued to buildings, missed CEIG/AMC/load-test compliance renewals, and manual disputes in service engineer and contractor payouts. LiftSync Pro unifies daily elevator field expenses, spare parts inventory, statutory compliance monitoring, and engineer/contractor accounting into a single real-time web, Windows desktop, and Android mobile platform.',
    imagePath: '/src/assets/images/liftsync_elevator_ops_1794831735959.jpg',
    imageAlt:
      'Elevator service engineer inspecting a VVVF drive control cabinet with a field tablet',
    liveDemoUrl: 'https://ais-pre-ai55wkzz4wnqp3rs5vvbn3-406431896074.asia-northeast1.run.app',
    demoNote:
      'Click Launch Demo Version directly on the login screen for instant evaluation — no registration required.',
    trialAndPricing: '1-Click Instant Demo · UPI / Bank Licensing · Key Management',
    platforms: 'Web / PWA · Windows (.EXE / .ZIP Setup) · Android (.APK)',
    downloadLinks: [
      {
        label: 'Android .APK',
        url: 'https://ais-pre-ai55wkzz4wnqp3rs5vvbn3-406431896074.asia-northeast1.run.app/api/download/LiftSync-Pro.apk',
      },
      {
        label: 'Windows Setup .ZIP',
        url: 'https://ais-pre-ai55wkzz4wnqp3rs5vvbn3-406431896074.asia-northeast1.run.app/api/download/LiftSync-Pro-Windows-Setup.zip',
      },
    ],
    featureTabs: [
      {
        id: 'units-spares',
        label: 'Units, Compliance & Spares',
        items: [
          {
            title: 'Elevator Units & Building Registry (CEIG / AMC / Load Test Compliance)',
            detail:
              'Track passenger, freight, hospital, and MRL/traction lifts per building/client with automated 30-day expiry alerts, document scanning (OCR), and compliance CSV exports.',
          },
          {
            title: 'Spare Parts Store & Sub-Item Inventory',
            detail:
              'Manage lift spares (door sensors, ARD/UPS batteries, VVVF drives, hoist ropes, contactors) with inward stock receipts, lift-wise part issuance, stock adjustments, and low-stock alerts.',
          },
        ],
      },
      {
        id: 'ledger-expenses',
        label: 'Contractor Hisab & Expenses',
        items: [
          {
            title: 'Service Engineer & Contractor Ledger (Hisab)',
            detail:
              'Track site duty periods, daily/monthly/contract billing rates, advance/expense vouchers, running balances, instant settlement recording, and printable CSV statements.',
          },
          {
            title: 'Expense Tracking & Cost Analytics',
            detail:
              'Log provider, breakdown, modernization, and AMC expenses with custom expense heads, unit-level drilldowns, offline entry queuing, and multi-user WebSocket real-time sync.',
          },
        ],
      },
      {
        id: 'access-installers',
        label: 'Roles, Licensing & Installers',
        items: [
          {
            title: 'Multi-Tenant Role Access & Commercial Licensing',
            detail:
              'Role-based permissions for Admins, Engineers, and Building Owners, built-in 1-click Demo Mode (with quota limits and 2-minute inactivity auto-logout), UPI/bank purchase workflow, and license key management.',
          },
          {
            title: 'Cross-Platform Installers & Media Tools',
            detail:
              'Direct signed Android .APK sideload installer, Windows Desktop .EXE/.ZIP setup generator, installable PWA, plus built-in interactive product walkthrough and MP4 promo video generator.',
          },
        ],
      },
    ],
  },
];

export const SOLUTION_MODULES: SolutionModule[] = [
  {
    id: 'inventory',
    number: '01',
    category: 'software',
    title: 'Inventory & Stock Control',
    shortLabel: 'Inventory Management',
    summary:
      'Real-time stock balances across counters, godowns, and retail shelves with automatic low-stock reorder alerts and supplier purchase orders.',
    deliverables: [
      'SKU barcode & batch tracking',
      'Automated reorder thresholds',
      'Multi-location stock transfers',
    ],
    outcomeMetric: 'Zero surprise stockouts across daily dispatches',
  },
  {
    id: 'invoicing',
    number: '02',
    category: 'software',
    title: 'Automated Invoicing & Tax Billing',
    shortLabel: 'Invoicing & Billing',
    summary:
      'Generate compliant tax invoices, credit notes, and recurring retainers in seconds with automatic stock deduction and payment reminders.',
    deliverables: [
      'One-click PDF & WhatsApp invoices',
      'Tax-ready ledger & payment aging',
      'Partial payment & due tracking',
    ],
    outcomeMetric: '3x faster monthly billing reconciliation',
  },
  {
    id: 'crm',
    number: '03',
    category: 'software',
    title: 'Customer Management (CRM)',
    shortLabel: 'Customer Management',
    summary:
      'Keep every customer call note, past order, warranty record, and follow-up date organized in one searchable ledger for your entire staff.',
    deliverables: [
      'Complete purchase & service history',
      'Scheduled follow-up & renewal alerts',
      'Customer credit limit & pricing tiers',
    ],
    outcomeMetric: '+28% repeat customer retention within 90 days',
  },
  {
    id: 'custom',
    number: '04',
    category: 'software',
    title: 'Fully Customizable Business Software',
    shortLabel: 'Custom Software Solution',
    summary:
      'Built around how your business actually operates—custom approval steps, field technician logs, vendor portals, or legacy spreadsheet migration.',
    deliverables: [
      'Role-based staff permissions',
      'Custom operational reports & exports',
      'Direct integration with accounting tools',
    ],
    outcomeMetric: '100% ownership with no per-seat bloat',
  },
];

export const BUSINESS_SERVICES: SolutionModule[] = [
  {
    id: 'accounting',
    number: '05',
    category: 'service',
    title: 'Accounting & Bookkeeping',
    shortLabel: 'Accounting & Bookkeeping',
    summary:
      'Dedicated monthly bookkeeping, bank and vendor ledger reconciliation, trial balances, and clear profit-and-loss statements for small businesses.',
    deliverables: [
      'Day-to-day voucher & ledger accounting',
      'Bank, cash & party statement reconciliation',
      'Monthly P&L and balance sheet summaries',
    ],
    outcomeMetric: 'Audit-ready books updated every week',
  },
  {
    id: 'data-entry',
    number: '06',
    category: 'service',
    title: 'Data Entry & Back-Office Digitization',
    shortLabel: 'Data Entry & Digitization',
    summary:
      'Accurate digitization of paper bills, purchase registers, SKU catalogs, and customer records into clean spreadsheets or your custom software.',
    deliverables: [
      'Purchase & sales invoice entry',
      'Product catalog & price list digitization',
      'Legacy Excel cleanup & deduplication',
    ],
    outcomeMetric: '99.6% verified entry accuracy with dual-check review',
  },
  {
    id: 'taxation-filing',
    number: '07',
    category: 'service',
    title: 'Taxation & Return Filing',
    shortLabel: 'Taxation & Return Filing',
    summary:
      'Timely GST return preparation and filing, TDS deductions, income tax computation, and compliance calendars so you never miss a statutory deadline.',
    deliverables: [
      'Monthly & quarterly GST return filing',
      'Income tax & TDS return preparation',
      'Input tax credit (ITC) matching & review',
    ],
    outcomeMetric: 'On-time statutory filings with zero late-fee surprises',
  },
  {
    id: 'registration',
    number: '08',
    category: 'service',
    title: 'Business Registration & Licensing',
    shortLabel: 'Business Registration',
    summary:
      'End-to-end documentation and filing support for new GST registrations, MSME/Udyam certificates, firm setup, and annual license renewals.',
    deliverables: [
      'New GST & MSME / Udyam registration',
      'Proprietorship, partnership & firm setup',
      'Trade license & statutory amendments',
    ],
    outcomeMetric: 'Guided registration from application to certificate',
  },
];

export interface EnquirySubmission {
  referenceId: string;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  teamSize: string;
  modules: string[];
  requirements: string;
  submittedAt: string;
}
