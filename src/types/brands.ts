export interface BrandProfile {
  name: string;
  domain: string;
  email: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  phoneHref: string;
  address: string;
  addressShort: string;
  hours: string;
  mapsUrl: string;
  heroKicker: string;
  heroHeadline: string;
  heroSubcopy: string;
  footerTagline: string;
  accentButton: string;
  accentText: string;
  accentBorderSoft: string;
  accentFocusOutline: string;
}

export const ACTIVE_BRAND: BrandProfile = {
  name: 'DB FinTech & Tax Solutions',
  domain: 'dbtechsolutions.xyz',
  email: 'info@dbtechsolutions.xyz',
  whatsappDisplay: '+91 9183848629',
  whatsappUrl:
    'https://wa.me/919183848629?text=Hello%20DB%20FinTech%20%26%20Tax%20Solutions%2C%20I%20would%20like%20to%20enquire%20about%20your%20software%20and%20compliance%20services.',
  phoneHref: 'tel:+919183848629',
  address: 'Gulab Bai Colony, Nagda, District Ujjain, Madhya Pradesh, India',
  addressShort: 'Gulab Bai Colony, Nagda, Dist. Ujjain, M.P.',
  hours: 'Mon–Sat · 9:30 AM – 7:00 PM IST',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Gulab+Bai+Colony%2C+Nagda%2C+District+Ujjain%2C+Madhya+Pradesh%2C+India',
  heroKicker: 'Corporate Automation & Compliance',
  heroHeadline:
    'Streamline daily office operations, billing, and tax compliance on one unified system.',
  heroSubcopy:
    'DB FinTech & Tax Solutions delivers tailored accounting automation, stock and billing software, back-office data entry, statutory registrations, and timely tax return filing for SMEs.',
  footerTagline: 'Business Automation Software, Bookkeeping, Taxation & Advisory',
  accentButton: 'bg-blue-700 text-white hover:bg-blue-800',
  accentText: 'text-blue-700',
  accentBorderSoft: 'border-blue-700 bg-blue-50/70',
  accentFocusOutline: 'focus-visible:outline-blue-700',
};
