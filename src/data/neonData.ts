import { NeonColor, NeonFont, BackgroundTheme, Product, ReviewItem } from '../types';

export const NEON_COLORS: NeonColor[] = [
  {
    id: 'warm-white',
    name: 'Warm White',
    hex: '#ffeaad',
    glowColor: 'rgba(255, 234, 173, 0.85)',
    tubeColor: '#fff9e6',
    textColor: '#fffbf0',
    isPopular: true,
  },
  {
    id: 'cool-white',
    name: 'Cool White',
    hex: '#f0f9ff',
    glowColor: 'rgba(224, 242, 254, 0.9)',
    tubeColor: '#ffffff',
    textColor: '#ffffff',
    isPopular: true,
  },
  {
    id: 'electric-pink',
    name: 'Electric Pink',
    hex: '#ff2a85',
    glowColor: 'rgba(255, 42, 133, 0.85)',
    tubeColor: '#ffe5f1',
    textColor: '#ff70b0',
    isPopular: true,
  },
  {
    id: 'hot-pink',
    name: 'Cotton Candy',
    hex: '#ff66c4',
    glowColor: 'rgba(255, 102, 196, 0.85)',
    tubeColor: '#fff0f9',
    textColor: '#ffa1dc',
  },
  {
    id: 'ice-blue',
    name: 'Ice Blue',
    hex: '#00f0ff',
    glowColor: 'rgba(0, 240, 255, 0.85)',
    tubeColor: '#e0fcff',
    textColor: '#66f5ff',
    isPopular: true,
  },
  {
    id: 'deep-blue',
    name: 'Royal Blue',
    hex: '#1a75ff',
    glowColor: 'rgba(26, 117, 255, 0.85)',
    tubeColor: '#e8f1ff',
    textColor: '#6bafff',
  },
  {
    id: 'lemon-yellow',
    name: 'Lemon Yellow',
    hex: '#ffee00',
    glowColor: 'rgba(255, 238, 0, 0.85)',
    tubeColor: '#fffde0',
    textColor: '#fff466',
  },
  {
    id: 'golden-sunset',
    name: 'Golden Amber',
    hex: '#ffaa00',
    glowColor: 'rgba(255, 170, 0, 0.85)',
    tubeColor: '#fff4e0',
    textColor: '#ffc64d',
  },
  {
    id: 'neon-green',
    name: 'Emerald Green',
    hex: '#00ff66',
    glowColor: 'rgba(0, 255, 102, 0.85)',
    tubeColor: '#e0ffe8',
    textColor: '#66ff9f',
  },
  {
    id: 'lime-green',
    name: 'Electric Lime',
    hex: '#a6ff00',
    glowColor: 'rgba(166, 255, 0, 0.85)',
    tubeColor: '#f4ffe0',
    textColor: '#c8ff66',
  },
  {
    id: 'radiant-purple',
    name: 'Violet Purple',
    hex: '#9d00ff',
    glowColor: 'rgba(157, 0, 255, 0.85)',
    tubeColor: '#f5e0ff',
    textColor: '#c366ff',
  },
  {
    id: 'flame-orange',
    name: 'Flame Orange',
    hex: '#ff5500',
    glowColor: 'rgba(255, 85, 0, 0.85)',
    tubeColor: '#ffeae0',
    textColor: '#ff8d4d',
  },
  {
    id: 'ruby-red',
    name: 'Ruby Red',
    hex: '#ff0033',
    glowColor: 'rgba(255, 0, 51, 0.85)',
    tubeColor: '#ffe0e6',
    textColor: '#ff6685',
  },
  {
    id: 'aqua-turquoise',
    name: 'Turquoise',
    hex: '#00e5b3',
    glowColor: 'rgba(0, 229, 179, 0.85)',
    tubeColor: '#e0fff8',
    textColor: '#66ffd8',
  }
];

export const NEON_FONTS: NeonFont[] = [
  {
    id: 'sacramento',
    name: 'Sacramento Script',
    fontFamily: "'Sacramento', cursive",
    category: 'script',
    sampleText: 'Better Together',
  },
  {
    id: 'pacifico',
    name: 'Pacifico Wave',
    fontFamily: "'Pacifico', cursive",
    category: 'script',
    sampleText: 'Good Vibes Only',
  },
  {
    id: 'yellowtail',
    name: 'Yellowtail Cursive',
    fontFamily: "'Yellowtail', cursive",
    category: 'script',
    sampleText: 'Stay Awhile',
  },
  {
    id: 'great-vibes',
    name: 'Great Vibes Luxe',
    fontFamily: "'Great Vibes', cursive",
    category: 'script',
    sampleText: 'The Melbournians',
  },
  {
    id: 'dancing-script',
    name: 'Dancing Script',
    fontFamily: "'Dancing Script', cursive",
    category: 'script',
    sampleText: 'Love & Cocktails',
  },
  {
    id: 'caveat',
    name: 'Caveat Handwritten',
    fontFamily: "'Caveat', cursive",
    category: 'script',
    sampleText: 'Hello Gorgeous',
  },
  {
    id: 'righteous',
    name: 'Righteous Retro',
    fontFamily: "'Righteous', cursive",
    category: 'retro',
    sampleText: 'NEON DREAMS',
  },
  {
    id: 'audiowide',
    name: 'Audiowide Cyber',
    fontFamily: "'Audiowide', cursive",
    category: 'modern',
    sampleText: 'GAME ON',
  },
  {
    id: 'orbitron',
    name: 'Orbitron Tech',
    fontFamily: "'Orbitron', sans-serif",
    category: 'modern',
    sampleText: 'STUDIO 99',
  },
  {
    id: 'montserrat',
    name: 'Montserrat Minimal',
    fontFamily: "'Montserrat', sans-serif",
    category: 'minimal',
    sampleText: 'COFFEE FIRST',
  },
  {
    id: 'outfit',
    name: 'Outfit Contemporary',
    fontFamily: "'Outfit', sans-serif",
    category: 'minimal',
    sampleText: 'DO WHAT YOU LOVE',
  },
  {
    id: 'marker',
    name: 'Street Marker',
    fontFamily: "'Permanent Marker', cursive",
    category: 'bold',
    sampleText: 'DON’T QUIT',
  }
];

export const BACKGROUND_THEMES: BackgroundTheme[] = [
  {
    id: 'brick',
    name: 'Dark Brick Wall',
    type: 'brick',
    bgClass: 'bg-[#0f1115] bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-[#1a1e27] via-[#0e1118] to-[#080a0f]',
    overlayOpacity: 0.8,
  },
  {
    id: 'ivy',
    name: 'Botanical Greenery',
    type: 'ivy',
    bgClass: 'bg-[#0a1710] bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-[#0f281b] via-[#08170f] to-[#040a06]',
    overlayOpacity: 0.75,
  },
  {
    id: 'wood',
    name: 'Acoustic Wood Slats',
    type: 'wood',
    bgClass: 'bg-[#18120d] bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-[#2c1d12] via-[#160f09] to-[#0b0805]',
    overlayOpacity: 0.8,
  },
  {
    id: 'studio',
    name: 'Concrete Studio',
    type: 'studio',
    bgClass: 'bg-[#13161c] bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-[#202735] via-[#10141b] to-[#090b0e]',
    overlayOpacity: 0.85,
  },
  {
    id: 'bar',
    name: 'Midnight Lounge',
    type: 'bar',
    bgClass: 'bg-[#090b14] bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-[#17142b] via-[#0b0c17] to-[#05060b]',
    overlayOpacity: 0.9,
  }
];

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'better-together',
    title: 'Better Together',
    category: 'weddings',
    defaultColorId: 'warm-white',
    availableColors: ['warm-white', 'cool-white', 'electric-pink', 'golden-sunset'],
    basePriceAUD: 289,
    salePriceAUD: 249,
    sizes: [
      { name: 'Small (50cm)', widthCm: 50, heightCm: 22, priceAUD: 249 },
      { name: 'Medium (75cm)', widthCm: 75, heightCm: 32, priceAUD: 349 },
      { name: 'Large (100cm)', widthCm: 100, heightCm: 42, priceAUD: 469 },
      { name: 'XL Wedding Backdrop (125cm)', widthCm: 125, heightCm: 54, priceAUD: 599 },
    ],
    description: 'Australia’s favorite wedding and engagement photo-wall neon sign. Handcrafted with ultra-luminous warm white LED tubing on cut-to-shape acrylic.',
    features: ['Melbourne Made in 7-10 Days', 'Free Touch Dimmer Included', 'Pre-drilled Mounting Kit', 'Low 12V Voltage Safe for Venues'],
    rating: 5.0,
    reviewCount: 142,
    badge: 'Bestseller',
    imageSvgType: 'script-wedding'
  },
  {
    id: 'hello-gorgeous',
    title: 'Hello Gorgeous',
    category: 'beauty',
    defaultColorId: 'electric-pink',
    availableColors: ['electric-pink', 'warm-white', 'cool-white', 'hot-pink', 'radiant-purple'],
    basePriceAUD: 269,
    salePriceAUD: 229,
    sizes: [
      { name: 'Small (50cm)', widthCm: 50, heightCm: 20, priceAUD: 229 },
      { name: 'Medium (75cm)', widthCm: 75, heightCm: 30, priceAUD: 319 },
      { name: 'Large (100cm)', widthCm: 100, heightCm: 40, priceAUD: 439 },
    ],
    description: 'The iconic salon, dressing room, and boutique statement piece. Vibrant candy pink glow that makes every client selfie pop.',
    features: ['High Lumen 2835 LEDs', '50,000hr Lifespan', 'AU SAA Certified Power Supply', 'Plug & Play Setup'],
    rating: 4.9,
    reviewCount: 98,
    badge: 'Top Rated',
    imageSvgType: 'script-beauty'
  },
  {
    id: 'cocktails-dreams',
    title: 'Cocktails & Dreams',
    category: 'bars',
    defaultColorId: 'ice-blue',
    availableColors: ['ice-blue', 'electric-pink', 'lemon-yellow', 'radiant-purple'],
    basePriceAUD: 339,
    salePriceAUD: 289,
    sizes: [
      { name: 'Medium (70cm)', widthCm: 70, heightCm: 35, priceAUD: 289 },
      { name: 'Large (95cm)', widthCm: 95, heightCm: 46, priceAUD: 419 },
      { name: 'XL Bar Centerpiece (120cm)', widthCm: 120, heightCm: 58, priceAUD: 549 },
    ],
    description: 'Transform your home bar, restaurant terrace, or alfresco space into an 80s neon paradise with striking dual-tone illumination.',
    features: ['Dual Color Wiring', 'Dimmer & Strobe Modes', 'Shatterproof Silicone Tube', 'Outdoor Rating Available'],
    rating: 4.9,
    reviewCount: 76,
    badge: 'Bar Favorite',
    imageSvgType: 'bar-retro'
  },
  {
    id: 'good-vibes-only',
    title: 'Good Vibes Only',
    category: 'home',
    defaultColorId: 'lemon-yellow',
    availableColors: ['lemon-yellow', 'warm-white', 'electric-pink', 'neon-green', 'aqua-turquoise'],
    basePriceAUD: 279,
    salePriceAUD: 239,
    sizes: [
      { name: 'Small (55cm)', widthCm: 55, heightCm: 25, priceAUD: 239 },
      { name: 'Medium (75cm)', widthCm: 75, heightCm: 35, priceAUD: 329 },
      { name: 'Large (100cm)', widthCm: 100, heightCm: 48, priceAUD: 449 },
    ],
    description: 'Brighten up your living room, creative studio, or teen bedroom with warm uplifting golden radiance.',
    features: ['Whisper Quiet Operation', 'Zero Heat Emission', 'Includes Wall Anchors & Wires', '2-Year Warranty'],
    rating: 4.9,
    reviewCount: 114,
    imageSvgType: 'script-vibes'
  },
  {
    id: 'do-what-you-love',
    title: 'DO WHAT YOU LOVE',
    category: 'business',
    defaultColorId: 'cool-white',
    availableColors: ['cool-white', 'warm-white', 'deep-blue', 'ruby-red'],
    basePriceAUD: 349,
    salePriceAUD: 299,
    sizes: [
      { name: 'Medium (80cm)', widthCm: 80, heightCm: 28, priceAUD: 299 },
      { name: 'Large (110cm)', widthCm: 110, heightCm: 38, priceAUD: 439 },
      { name: 'Office Wall (140cm)', widthCm: 140, heightCm: 48, priceAUD: 589 },
    ],
    description: 'Clean modern typography neon sign designed for co-working spaces, agency offices, and modern gyms across Australia.',
    features: ['Commercial Grade Durability', 'Continuous 24/7 Run Rated', 'Invisible Wiring Channels', 'Melbourne Workshop Checked'],
    rating: 5.0,
    reviewCount: 52,
    badge: 'Office Pick',
    imageSvgType: 'modern-caps'
  },
  {
    id: 'wings-photo-spot',
    title: 'Angel Neon Wings',
    category: 'beauty',
    defaultColorId: 'ice-blue',
    availableColors: ['ice-blue', 'electric-pink', 'warm-white', 'radiant-purple'],
    basePriceAUD: 599,
    salePriceAUD: 499,
    sizes: [
      { name: 'Large Pair (100cm height)', widthCm: 90, heightCm: 100, priceAUD: 499 },
      { name: 'Life Size Photo Spot (140cm height)', widthCm: 120, heightCm: 140, priceAUD: 749 },
    ],
    description: 'The ultimate Instagram photo-opportunity sign for event venues, nightclubs, cafes, and festival activations.',
    features: ['High Impact Visuals', 'Two Independent Wings', 'Heavy-Duty 6mm Cast Acrylic', 'Outdoor IP67 Capable'],
    rating: 5.0,
    reviewCount: 41,
    badge: 'Viral Photo Prop',
    imageSvgType: 'wings-art'
  },
  {
    id: 'all-you-need-is-love',
    title: 'All You Need Is Love',
    category: 'weddings',
    defaultColorId: 'warm-white',
    availableColors: ['warm-white', 'cool-white', 'electric-pink', 'golden-sunset'],
    basePriceAUD: 319,
    salePriceAUD: 269,
    sizes: [
      { name: 'Medium (75cm)', widthCm: 75, heightCm: 35, priceAUD: 269 },
      { name: 'Large (100cm)', widthCm: 100, heightCm: 48, priceAUD: 389 },
      { name: 'Arbor Special (130cm)', widthCm: 130, heightCm: 60, priceAUD: 529 },
    ],
    description: 'Romantic cursive neon calligraphy perfect for wedding ceremony arches, photobooth backdrops, and anniversary celebrations.',
    features: ['Ultra Lightweight (Easy to hang on flower walls)', 'Touch Dimmer Included', 'Free Express Dispatch'],
    rating: 4.8,
    reviewCount: 89,
    imageSvgType: 'script-love'
  },
  {
    id: 'custom-logo-neon',
    title: 'Custom Brand Logo Neon',
    category: 'business',
    defaultColorId: 'warm-white',
    availableColors: ['warm-white', 'cool-white', 'electric-pink', 'ice-blue', 'neon-green', 'flame-orange'],
    basePriceAUD: 349,
    salePriceAUD: 299,
    sizes: [
      { name: 'Standard (60cm)', widthCm: 60, heightCm: 60, priceAUD: 299 },
      { name: 'Large Shopfront (90cm)', widthCm: 90, heightCm: 90, priceAUD: 499 },
      { name: 'Statement Corporate (120cm)', widthCm: 120, heightCm: 120, priceAUD: 749 },
    ],
    description: 'Upload your vector logo or artwork and our Melbourne designers will generate a free 3D mockup and quote within 2 hours.',
    features: ['100% Exact Brand Match', 'Multi-color LED blending', 'Waterproof IP67 option', 'Installation guide included'],
    rating: 5.0,
    reviewCount: 230,
    badge: 'Custom Order',
    imageSvgType: 'custom-logo'
  }
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Liam & Chloe S.',
    location: 'Yarra Valley, VIC',
    rating: 5,
    date: '3 days ago',
    category: 'wedding',
    signText: 'The Hendersons',
    signColor: 'Warm White',
    text: 'We ordered our wedding backdrop sign from Neon’s Nest and it exceeded all expectations! The warm white glow looked incredible against our flower wall and in all our wedding photographer’s shots. Delivered in Melbourne in under a week with mounting wires and dimmer!',
    verified: true,
  },
  {
    id: 'r2',
    author: 'Marcus Vance (Apex Bar & Bistro)',
    location: 'Surry Hills, Sydney NSW',
    rating: 5,
    date: '1 week ago',
    category: 'bar',
    signText: 'Pour Decisions Only',
    signColor: 'Electric Pink & Ice Blue',
    text: 'Ordered a 120cm custom dual-color neon for our new cocktail lounge. The build quality of the silicone tubes and backing acrylic is far superior to cheap overseas signs. The dimmer remote with pulse modes is brilliant for evening ambiance.',
    verified: true,
  },
  {
    id: 'r3',
    author: 'Sarah Jenkins (Luxe Hair Studio)',
    location: 'Fortitude Valley, Brisbane QLD',
    rating: 5,
    date: '2 weeks ago',
    category: 'business',
    signText: 'Hello Gorgeous',
    signColor: 'Electric Pink',
    text: 'Our clients take photos in front of this sign every single day! It has brought so much organic Instagram engagement for our salon. 10/10 service from the team in Craigieburn, answering all our sizing questions before ordering.',
    verified: true,
  },
  {
    id: 'r4',
    author: 'Daniel K.',
    location: 'Adelaide Hills, SA',
    rating: 5,
    date: '3 weeks ago',
    category: 'home',
    signText: 'Level Up',
    signColor: 'Ice Blue',
    text: 'Super easy to design on their website! The live preview tool was accurate to how the real sign looks in my gaming room. Arrived safe and sound with thick foam packaging and Australian power supply.',
    verified: true,
  },
  {
    id: 'r5',
    author: 'Elena R. (Botanica Cafe)',
    location: 'South Yarra, Melbourne VIC',
    rating: 5,
    date: '1 month ago',
    category: 'business',
    signText: 'Coffee & Good Energy',
    signColor: 'Warm White',
    text: 'Supporting a local Melbourne workshop was important to us. The sign runs 12 hours every day, produces zero heat, and costs pennies in electricity. Outstanding craftsmanship!',
    verified: true,
  }
];

export const FAQS = [
  {
    question: 'How long does production and delivery take across Australia?',
    answer: 'Standard custom LED neon signs are handcrafted in our Melbourne workshop within 5–7 business days, followed by 2–4 business days via Express Courier (StarTrack/AusPost). We offer FREE insured shipping Australia-wide. Need it urgently for a wedding or event? Select "Priority Rush Production" at checkout for dispatch in 3 business days.'
  },
  {
    question: 'Where are Neon’s Nest signs manufactured?',
    answer: 'All our custom LED neon signs, 3D acrylic signs, and business signages are designed, bent, wired, and quality-tested in our Melbourne workshop in Craigieburn, VIC. We never outsource to unvetted third-party overseas suppliers.'
  },
  {
    question: 'What is included in the box with my sign?',
    answer: 'Every Neon’s Nest sign arrives as a complete plug-and-play package: (1) Your handcrafted neon sign on high-grade acrylic, (2) SAA-certified 12V Australian power adapter with 2-meter transparent lead, (3) Free Touch Dimmer / Remote controller to adjust brightness from 10% to 100%, and (4) Full stainless steel standoff mounting screw kit & hanging wire.'
  },
  {
    question: 'Are your LED neon signs safe and energy efficient?',
    answer: 'Yes! Unlike old fragile glass neon containing toxic gas and high voltage (thousands of volts), our modern LED neon signs use food-grade flexible silicone tubing running on safe 12V low voltage. They produce zero heat, do not buzz, are shatterproof, and consume up to 85% less electricity than traditional neon.'
  },
  {
    question: 'Can you make signs for outdoor shopfronts or alfresco areas?',
    answer: 'Absolutely. We provide IP67 waterproof outdoor treatment where all LED silicone joints, circuit connections, and power plugs are hermetically sealed against rain, UV rays, and Melbourne weather conditions.'
  },
  {
    question: 'What warranty do you offer?',
    answer: 'We provide a comprehensive 2-Year Workmanship & Electrical Warranty on all indoor signs, and 1-Year on outdoor rated signs. In the rare event of an electrical fault, our Melbourne team will repair or replace your sign free of charge.'
  }
];

export const SIGNAGE_SERVICES = [
  {
    id: 'custom-led-neon',
    title: 'Custom LED Neon Signs',
    subtitle: 'Handcrafted in Melbourne',
    description: 'Vibrant, bend-resistant silicone neon flex on crystal clear or colored acrylic. Perfect for weddings, events, homes, and boutique retail.',
    badge: 'Popular',
    iconName: 'Zap'
  },
  {
    id: '3d-acrylic-signs',
    title: '3D Laser-Cut Acrylic Signage',
    subtitle: 'Shopfronts & Reception Desks',
    description: 'Precision laser-cut layered acrylic lettering in high-gloss, matte, brushed gold, and mirror finishes for corporate offices and medical clinics.',
    badge: 'Business',
    iconName: 'Layers'
  },
  {
    id: 'channel-letters',
    title: 'Frontlit & Backlit Channel Letters',
    subtitle: 'High-Impact Architectural',
    description: 'Commercial 3D metal and acrylic illuminated channel letters for building fascias, restaurants, and retail shopping centers.',
    badge: 'Commercial',
    iconName: 'Sparkles'
  },
  {
    id: 'lightboxes',
    title: 'Modern LED Lightbox Signs',
    subtitle: 'Blade & Under-Awning',
    description: 'Double-sided circular, square, and rectangular powder-coated metal lightboxes with energy-efficient LED modules.',
    badge: 'Retail',
    iconName: 'Box'
  }
];
