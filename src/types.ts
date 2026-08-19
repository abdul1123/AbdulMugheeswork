export interface NeonColor {
  id: string;
  name: string;
  hex: string;
  glowColor: string;
  tubeColor: string;
  textColor: string;
  isPopular?: boolean;
}

export interface NeonFont {
  id: string;
  name: string;
  fontFamily: string;
  category: 'script' | 'modern' | 'bold' | 'retro' | 'minimal';
  sampleText: string;
}

export interface BackgroundTheme {
  id: string;
  name: string;
  type: 'brick' | 'ivy' | 'wood' | 'studio' | 'concrete' | 'bar';
  bgClass: string;
  overlayOpacity: number;
}

export interface CustomSignConfig {
  lines: string[];
  fontId: string;
  colorId: string;
  sizeKey: 'small' | 'medium' | 'large' | 'xlarge' | 'supersize';
  backingStyle: 'cut-to-shape' | 'full-rectangle' | 'stand-base' | 'cut-to-letter';
  backingColor: 'clear' | 'gloss-black' | 'mirror-gold' | 'mirror-silver';
  isOutdoor: boolean;
  dimmerType: 'standard-touch' | 'wireless-remote' | 'smart-wifi';
  powerPlug: 'AU-Standard';
  textAlign: 'center' | 'left' | 'right';
  estimatedWidthCm: number;
  estimatedHeightCm: number;
  priceAUD: number;
}

export interface Product {
  id: string;
  title: string;
  category: 'weddings' | 'business' | 'bars' | 'home' | 'beauty';
  defaultColorId: string;
  availableColors: string[];
  basePriceAUD: number;
  salePriceAUD?: number;
  sizes: {
    name: string;
    widthCm: number;
    heightCm: number;
    priceAUD: number;
  }[];
  description: string;
  features: string[];
  rating: number;
  reviewCount: number;
  badge?: string;
  imageSvgType: string;
}

export interface CartItem {
  id: string;
  title: string;
  type: 'custom' | 'catalog';
  priceAUD: number;
  quantity: number;
  colorName: string;
  colorHex: string;
  fontName?: string;
  text?: string;
  sizeName: string;
  dimensions: string;
  backingStyle?: string;
  isOutdoor?: boolean;
  dimmerName: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  category: 'wedding' | 'business' | 'home' | 'bar';
  text: string;
  signText: string;
  signColor: string;
  verified: boolean;
}

export interface QuoteRequest {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  businessName?: string;
  signType: 'custom-text' | 'logo-design' | '3d-acrylic' | 'lightbox' | 'channel-letter';
  approxWidth: string;
  usage: 'indoor' | 'outdoor';
  notes: string;
  fileName?: string;
}
