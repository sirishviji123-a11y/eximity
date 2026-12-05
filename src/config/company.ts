export interface PhoneContact {
  display: string;
  tel: string;
  whatsappDigits: string;
}

export const COMPANY = {
  name: 'EXIMITY LOGISTICS',
  shortName: 'Eximity Logistics',
  tagline: 'Your Gateway to International Trade & Logistics.',
  headline: 'Connecting Indian Businesses to Global Markets.',
  email: 'operations.eximity@gmail.com',
  emailHref: 'mailto:operations.eximity@gmail.com',
  phones: [
    { display: '+91 96000 28298', tel: 'tel:+919600028298', whatsappDigits: '919600028298' },
    { display: '+91 96774 92080', tel: 'tel:+919677492080', whatsappDigits: '919677492080' },
    { display: '+91 91761 61541', tel: 'tel:+919176161541', whatsappDigits: '919176161541' },
  ] as PhoneContact[],
  /**
   * Editable office address configuration.
   * Replace the placeholder lines below once official office address details are finalized.
   */
  officeAddress: {
    isConfigured: false,
    label: 'Office Address',
    display: 'India Operations — Official office address details will be updated here.',
    editNote: 'Editable address slot — update in src/config/company.ts once finalized.',
  },
} as const;

export function buildWhatsAppUrl(message?: string, phoneIndex = 0): string {
  const target = COMPANY.phones[phoneIndex] ?? COMPANY.phones[0];
  const base = `https://wa.me/${target.whatsappDigits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface ProductCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'agricultural-products',
    name: 'Agricultural Products',
    description:
      'Sourcing coordination for Indian grains, pulses, spices, raw commodities, and agri-based exports tailored to international buyer specifications.',
    image: '/images/cat-agricultural.jpg',
    imageAlt: 'Selection of export-grade Indian agricultural grains, pulses, and spices',
  },
  {
    id: 'textiles-garments',
    name: 'Textiles & Garments',
    description:
      'Coordination with Indian textile mills and garment producers for fabrics, apparel, and made-ups across diverse international market needs.',
    image: '/images/cat-textiles.jpg',
    imageAlt: 'Neatly folded woven cotton fabrics and tailored garments in an export showroom',
  },
  {
    id: 'food-products',
    name: 'Food Products',
    description:
      'Product sourcing and export coordination for processed food ingredients, dry goods, teas, nuts, and packaged food commodities from India.',
    image: '/images/cat-food.jpg',
    imageAlt: 'Export-ready tea leaves, rice, nuts, and dry food products in sample containers',
  },
  {
    id: 'engineering-goods',
    name: 'Engineering Goods',
    description:
      'Sourcing support for precision-machined parts, castings, metal components, valves, and industrial engineering assemblies.',
    image: '/images/cat-engineering.jpg',
    imageAlt: 'Precision CNC-machined steel shafts, gears, and valves on an inspection table',
  },
  {
    id: 'industrial-products',
    name: 'Industrial Products',
    description:
      'Procurement coordination for fasteners, bearings, pipe fittings, electrical hardware, and factory-use industrial supplies.',
    image: '/images/cat-industrial.jpg',
    imageAlt: 'Industrial fasteners, bearings, brass fittings, and pipe couplings on a workbench',
  },
  {
    id: 'automotive-components',
    name: 'Automotive Components',
    description:
      'Export sourcing coordination for automotive spare parts, machined castings, drivetrain assemblies, and aftermarket components.',
    image: '/images/cat-automotive.jpg',
    imageAlt: 'Precision automotive brake rotors, gears, and machined aluminum engine parts',
  },
  {
    id: 'home-lifestyle-products',
    name: 'Home & Lifestyle Products',
    description:
      'Sourcing coordination for decor, stoneware, woodenware, metal craft, and home furnishings crafted for global retail and hospitality buyers.',
    image: '/images/cat-home-lifestyle.jpg',
    imageAlt: 'Handcrafted ceramic vessels, carved wooden bowls, brass decor, and woven textiles',
  },
  {
    id: 'consumer-goods',
    name: 'Consumer Goods',
    description:
      'Sourcing and export order coordination for everyday household, kitchenware, and retail-ready consumer products from India.',
    image: '/images/cat-consumer.jpg',
    imageAlt: 'Assortment of modern everyday household and kitchenware consumer goods',
  },
  {
    id: 'general-merchandise',
    name: 'General Merchandise',
    description:
      'Flexible multi-category product sourcing and export coordination for commercial trade enquiries and consolidated buyer requirements.',
    image: '/images/cat-merchandise.jpg',
    imageAlt: 'Organized export-ready corrugated shipping cartons and trade goods in a dispatch bay',
  },
];

export const SHIPPING_METHODS = [
  'International Sea Freight',
  'International Air Freight',
  'Road Transportation',
  'Multimodal (Sea / Air / Road)',
  'Import Assistance',
  'Export Logistics Coordination',
  'Not Sure — Advise Me',
] as const;

export const CARGO_TYPES = [
  'General Commercial Cargo',
  'Palletized Freight',
  'Containerized Cargo (FCL / LCL)',
  'Agricultural & Food Commodities',
  'Textiles & Apparel',
  'Engineering & Industrial Machinery',
  'Automotive Components',
  'Consumer & Retail Goods',
  'Other / Mixed Cargo',
] as const;
