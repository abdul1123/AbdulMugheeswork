import { CustomSignConfig } from '../types';

export const SIZE_TIERS = {
  small: { name: 'Small', label: '50cm - 60cm', baseWidth: 55, baseHeightPerLine: 20, multiplier: 1.0, basePrice: 249 },
  medium: { name: 'Medium', label: '75cm - 85cm', baseWidth: 80, baseHeightPerLine: 28, multiplier: 1.35, basePrice: 349 },
  large: { name: 'Large', label: '100cm - 110cm', baseWidth: 105, baseHeightPerLine: 36, multiplier: 1.75, basePrice: 469 },
  xlarge: { name: 'XL Statement', label: '130cm - 150cm', baseWidth: 140, baseHeightPerLine: 45, multiplier: 2.25, basePrice: 629 },
  supersize: { name: 'Supersize Mega', label: '175cm - 200cm', baseWidth: 185, baseHeightPerLine: 55, multiplier: 3.1, basePrice: 899 },
};

export function calculateCustomPrice(config: Partial<CustomSignConfig>): {
  totalPriceAUD: number;
  widthCm: number;
  heightCm: number;
  widthInches: number;
  heightInches: number;
  characterCount: number;
} {
  const lines = config.lines && config.lines.length > 0 ? config.lines.filter(l => l.trim().length > 0) : ['Custom Neon'];
  const textJoined = lines.join(' ');
  const charCount = Math.max(1, textJoined.replace(/\s+/g, '').length);
  const longestLineLength = Math.max(...lines.map(l => l.length), 1);
  const sizeKey = config.sizeKey || 'medium';
  const tier = SIZE_TIERS[sizeKey] || SIZE_TIERS.medium;

  // Approximate physical dimensions
  const charWidthFactor = longestLineLength > 12 ? 3.5 : 5.2;
  const estimatedWidth = Math.min(220, Math.max(tier.baseWidth - 10, Math.round(longestLineLength * charWidthFactor * (tier.multiplier * 0.85))));
  const estimatedHeight = Math.round(lines.length * tier.baseHeightPerLine * (tier.multiplier * 0.9));

  // Base pricing formula
  let price = tier.basePrice;
  
  // Extra characters fee beyond 10 chars
  if (charCount > 10) {
    price += (charCount - 10) * 12;
  }
  
  // Additional lines fee
  if (lines.length > 1) {
    price += (lines.length - 1) * 45;
  }

  // Outdoor waterproof treatment
  if (config.isOutdoor) {
    price += 65;
  }

  // Backing color options (special mirrors cost slightly more)
  if (config.backingColor === 'mirror-gold' || config.backingColor === 'mirror-silver') {
    price += 50;
  } else if (config.backingColor === 'gloss-black') {
    price += 30;
  }

  // Backing style
  if (config.backingStyle === 'stand-base') {
    price += 40;
  }

  // Dimmer option
  if (config.dimmerType === 'wireless-remote') {
    price += 25;
  } else if (config.dimmerType === 'smart-wifi') {
    price += 45;
  }

  return {
    totalPriceAUD: Math.round(price),
    widthCm: estimatedWidth,
    heightCm: estimatedHeight,
    widthInches: Math.round(estimatedWidth * 0.3937),
    heightInches: Math.round(estimatedHeight * 0.3937),
    characterCount: charCount,
  };
}

export function formatAUD(amount: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    maximumFractionDigits: 0,
  }).format(amount);
}
