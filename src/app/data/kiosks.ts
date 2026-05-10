export type KioskSize = 'small' | 'medium' | 'large' | 'xlarge';

export interface Kiosk {
  id: string;
  name: string;
  size: KioskSize;
  location: string;
  zone: string;
  address: string;
  coordinates: { lat: number; lng: number };
  price: number;
  originalPrice: number;
  discount?: number;
  images: string[];
  amenities: string[];
  available: boolean;
  description: string;
  dimensions: string;
  featured?: boolean;
}

// Grupos de zonas para precios diferenciados
export const ZONE_GROUPS = {
  A: ['Venecia', '20 de Julio', 'Restrepo', 'La Candelaria', 'San Victorino'],
  B: ['Chapinero', 'Usaquén', 'Zona T', 'Carrera 7']
};

export const ZONES = [
  'La Candelaria',
  'Zona T',
  'Usaquén',
  'Venecia',
  'Chapinero',
  'Carrera 7',
  'San Victorino',
  'Restrepo',
  '20 de Julio'
];

// Precios por grupo de zona y tamaño (día/mes)
export const ZONE_PRICING = {
  A: {
    small: { daily: 10000, monthly: 240000 },
    medium: { daily: 15000, monthly: 330000 },
    large: { daily: 18000, monthly: 420000 },
    xlarge: { daily: 20000, monthly: 510000 }
  },
  B: {
    small: { daily: 12000, monthly: 300000 },
    medium: { daily: 18000, monthly: 390000 },
    large: { daily: 21000, monthly: 480000 },
    xlarge: { daily: 24000, monthly: 570000 }
  }
};

// Función para obtener el grupo de zona
export function getZoneGroup(zone: string): 'A' | 'B' {
  if (ZONE_GROUPS.A.includes(zone)) return 'A';
  if (ZONE_GROUPS.B.includes(zone)) return 'B';
  return 'A'; // Default a grupo A
}

// Función para calcular precio según zona y tamaño
export function calculatePrice(zone: string, size: KioskSize, period: 'daily' | 'monthly' = 'monthly'): number {
  const group = getZoneGroup(zone);
  return ZONE_PRICING[group][size][period];
}

export const KIOSK_SIZES = {
  small: {
    name: 'Small',
    dimensions: '1.5m x 1.5m',
    description: 'Ideal para ventas rápidas y productos de bajo volumen'
  },
  medium: {
    name: 'Medium',
    dimensions: '2.0m x 1.25m',
    description: 'Perfecto para ventas de alimentos y bebidas'
  },
  large: {
    name: 'Large',
    dimensions: '1.5m x 2.0m',
    description: 'Amplio espacio para múltiples productos'
  },
  xlarge: {
    name: 'X-Large',
    dimensions: '2.0m x 2.0m',
    description: 'Kiosco premium para negocios establecidos'
  }
};

export const FINTECH_PARTNERS = [
  { name: 'Bancolombia', discount: 25, logo: '🏦' },
  { name: 'Daviplata', discount: 20, logo: '💳' },
  { name: 'Nequi', discount: 20, logo: '📱' },
  { name: 'Nubank', discount: 15, logo: '💜' },
  { name: 'Addi', discount: 15, logo: '🛍️' },
  { name: 'Bold', discount: 15, logo: '⚡' },
  { name: 'Solventa', discount: 20, logo: '💰' },
  { name: 'Clicash', discount: 18, logo: '🔐' },
  { name: 'Finaktiva', discount: 12, logo: '📊' },
  { name: 'CCB', discount: 10, logo: '🏛️' }
];

export const MOCK_KIOSKS: Kiosk[] = [
  {
    id: '1',
    name: 'Kiosco Plaza Bolívar',
    size: 'medium',
    location: 'La Candelaria',
    zone: 'La Candelaria',
    address: 'Plaza de Bolívar, Cra 7 #11-10',
    coordinates: { lat: 4.5981, lng: -74.0758 },
    price: calculatePrice('La Candelaria', 'medium'),
    originalPrice: calculatePrice('La Candelaria', 'medium'),
    discount: 0,
    images: ['/public/images/medium.png', '/public/images/medium.png'],
    amenities: ['Electricidad', 'Agua potable', 'Iluminación LED', 'Seguridad 24/7', 'Almacenamiento'],
    available: true,
    description: 'Ubicación estratégica en el corazón histórico de Bogotá, con alto flujo de turistas y residentes.',
    dimensions: KIOSK_SIZES.medium.dimensions,
    featured: true
  },
  {
    id: '2',
    name: 'Kiosco Zona Rosa',
    size: 'large',
    location: 'Zona T',
    zone: 'Zona T',
    address: 'Calle 82 #12-50',
    coordinates: { lat: 4.6678, lng: -74.0534 },
    price: calculatePrice('Zona T', 'large'),
    originalPrice: calculatePrice('Zona T', 'large'),
    discount: 0,
    images: ['/public/images/large.png', '/public/images/large.png'],
    amenities: ['Electricidad', 'Agua potable', 'WiFi', 'Cámara de seguridad', 'Refrigerador', 'Vitrina refrigerada'],
    available: true,
    description: 'Zona comercial de alto nivel con gran afluencia de clientes con poder adquisitivo.',
    dimensions: KIOSK_SIZES.large.dimensions,
    featured: true
  },
  {
    id: '3',
    name: 'Kiosco Mercado Usaquén',
    size: 'small',
    location: 'Usaquén',
    zone: 'Usaquén',
    address: 'Cra 6 #119-30',
    coordinates: { lat: 4.7021, lng: -74.0305 },
    price: calculatePrice('Usaquén', 'small'),
    originalPrice: calculatePrice('Usaquén', 'small'),
    discount: 0,
    images: ['/public/images/small-1.png', '/public/images/small-1.png'],
    amenities: ['Electricidad', 'Iluminación', 'Seguridad', 'Toldo impermeable'],
    available: true,
    description: 'Mercado de las pulgas dominical con ambiente bohemio y clientes locales e internacionales.',
    dimensions: KIOSK_SIZES.small.dimensions
  },
  {
    id: '4',
    name: 'Kiosco San Victorino',
    size: 'xlarge',
    location: 'San Victorino',
    zone: 'San Victorino',
    address: 'Cra 10 #12-50',
    coordinates: { lat: 4.5989, lng: -74.0766 },
    price: calculatePrice('San Victorino', 'xlarge'),
    originalPrice: calculatePrice('San Victorino', 'xlarge'),
    discount: 0,
    images: ['/public/images/extra.png', '/public/images/extra.png'],
    amenities: ['Electricidad trifásica', 'Agua', 'Estanterías', 'Cámaras', 'Bodega anexa', 'Internet'],
    available: true,
    description: 'Centro comercial popular con altísimo tráfico peatonal, ideal para ventas al por mayor y detal.',
    dimensions: KIOSK_SIZES.xlarge.dimensions,
    featured: true
  },
  {
    id: '5',
    name: 'Kiosco Carrera 7',
    size: 'medium',
    location: 'Carrera 7',
    zone: 'Carrera 7',
    address: 'Cra 7 #26-20',
    coordinates: { lat: 4.6097, lng: -74.0701 },
    price: calculatePrice('Carrera 7', 'medium'),
    originalPrice: calculatePrice('Carrera 7', 'medium'),
    discount: 0,
    images: ['/public/images/medium.png', '/public/images/medium.png'],
    amenities: ['Electricidad', 'Iluminación LED', 'Toldo', 'Caja fuerte', 'WiFi'],
    available: false,
    description: 'Eje vial principal con alto flujo peatonal y acceso al TransMilenio.',
    dimensions: KIOSK_SIZES.medium.dimensions
  },
  {
    id: '6',
    name: 'Kiosco Chapinero Alto',
    size: 'small',
    location: 'Chapinero',
    zone: 'Chapinero',
    address: 'Cra 7 #53-40',
    coordinates: { lat: 4.6533, lng: -74.0598 },
    price: calculatePrice('Chapinero', 'small'),
    originalPrice: calculatePrice('Chapinero', 'small'),
    discount: 0,
    images: ['/public/images/small-1.png', '/public/images/small-1.png'],
    amenities: ['Electricidad', 'Seguridad', 'Iluminación'],
    available: true,
    description: 'Zona universitaria y comercial con público joven y dinámico.',
    dimensions: KIOSK_SIZES.small.dimensions
  },
  {
    id: '7',
    name: 'Kiosco Plaza Restrepo',
    size: 'large',
    location: 'Restrepo',
    zone: 'Restrepo',
    address: 'Cra 20 #18 Sur-20',
    coordinates: { lat: 4.5899, lng: -74.0944 },
    price: calculatePrice('Restrepo', 'large'),
    originalPrice: calculatePrice('Restrepo', 'large'),
    discount: 0,
    images: ['/public/images/large.png', '/public/images/large.png'],
    amenities: ['Electricidad', 'Agua', 'Refrigerador', 'Estanterías', 'Cámara'],
    available: true,
    description: 'Plaza de mercado tradicional con comunidad fiel y ventas constantes.',
    dimensions: KIOSK_SIZES.large.dimensions
  },
  {
    id: '8',
    name: 'Kiosco 20 de Julio',
    size: 'medium',
    location: '20 de Julio',
    zone: '20 de Julio',
    address: 'Cra 5 Este #18-50',
    coordinates: { lat: 4.6076, lng: -74.0698 },
    price: calculatePrice('20 de Julio', 'medium'),
    originalPrice: calculatePrice('20 de Julio', 'medium'),
    discount: 0,
    images: ['/public/images/medium.png', '/public/images/medium.png'],
    amenities: ['Electricidad', 'Iluminación', 'Toldo', 'Seguridad'],
    available: true,
    description: 'Barrio residencial con gran densidad poblacional y cercanía a colegios.',
    dimensions: KIOSK_SIZES.medium.dimensions
  },
  {
    id: '9',
    name: 'Kiosco Venecia Centro',
    size: 'small',
    location: 'Venecia',
    zone: 'Venecia',
    address: 'Cra 50 #3 Sur-50',
    coordinates: { lat: 4.5780, lng: -74.1351 },
    price: calculatePrice('Venecia', 'small'),
    originalPrice: calculatePrice('Venecia', 'small'),
    discount: 0,
    images: ['/public/images/small-1.png', '/public/images/small-1.png'],
    amenities: ['Electricidad', 'Toldo', 'Iluminación'],
    available: true,
    description: 'Localidad de Tunjuelito, sector comercial en crecimiento.',
    dimensions: KIOSK_SIZES.small.dimensions
  }
];
