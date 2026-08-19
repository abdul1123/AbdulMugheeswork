import React, { useState } from 'react';
import { Star, ShoppingBag, Eye, Sparkles, Zap, ArrowRight } from 'lucide-react';
import { CATALOG_PRODUCTS, NEON_COLORS } from '../data/neonData';
import { Product, CartItem } from '../types';
import { formatAUD } from '../utils/pricing';

interface ProductCatalogProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (item: CartItem) => void;
  onOpenStudio: () => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onSelectProduct,
  onAddToCart,
  onOpenStudio,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [cardColorMap, setCardColorMap] = useState<Record<string, string>>({});

  const categories = [
    { id: 'all', label: 'All Bestsellers' },
    { id: 'weddings', label: 'Weddings & Events' },
    { id: 'business', label: 'Business & Office' },
    { id: 'bars', label: 'Bars & Man Caves' },
    { id: 'home', label: 'Home & Bedroom' },
    { id: 'beauty', label: 'Salons & Aesthetic' },
  ];

  const filteredProducts = CATALOG_PRODUCTS.filter(p => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const handleColorChange = (productId: string, colorId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCardColorMap(prev => ({ ...prev, [productId]: colorId }));
  };

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const activeColorId = cardColorMap[product.id] || product.defaultColorId;
    const colorObj = NEON_COLORS.find(c => c.id === activeColorId) || NEON_COLORS[0];
    const defaultSize = product.sizes[0];

    const item: CartItem = {
      id: `cat-${product.id}-${Date.now()}`,
      title: product.title,
      type: 'catalog',
      priceAUD: defaultSize.priceAUD,
      quantity: 1,
      colorName: colorObj.name,
      colorHex: colorObj.hex,
      sizeName: defaultSize.name,
      dimensions: `${defaultSize.widthCm}cm × ${defaultSize.heightCm}cm`,
      dimmerName: 'Free Touch Dimmer',
    };

    onAddToCart(item);
  };

  return (
    <section id="bestselling-signs" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            Trending Australian Bestsellers
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Pre-Made & Ready-To-Craft Neon Signs
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Custom-made in our Melbourne workshop with crystal-clear backing acrylic, free touch dimmer, and mounting kit.
          </p>
        </div>

        <button
          onClick={onOpenStudio}
          className="inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 text-sm font-bold group"
        >
          <span>Want custom words instead?</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/25'
                : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => {
          const currentColorId = cardColorMap[product.id] || product.defaultColorId;
          const currentColor = NEON_COLORS.find(c => c.id === currentColorId) || NEON_COLORS[0];

          return (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="group relative bg-slate-900/80 border border-slate-800 hover:border-pink-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-500/10 cursor-pointer flex flex-col justify-between"
              id={`product-card-${product.id}`}
            >
              {/* Product Top Visualizer Box */}
              <div className="relative aspect-[4/3] bg-[#07090e] p-5 flex flex-col justify-between items-center overflow-hidden border-b border-slate-800/80">
                <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-purple-950/20 via-transparent to-transparent pointer-events-none" />

                {/* Badge & Rating */}
                <div className="w-full flex items-center justify-between z-10 text-[11px]">
                  {product.badge ? (
                    <span className="px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 font-bold border border-pink-500/30">
                      {product.badge}
                    </span>
                  ) : <div />}
                  <div className="flex items-center gap-1 text-amber-400 font-bold bg-slate-950/60 px-2 py-0.5 rounded-full border border-slate-800">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{product.rating}</span>
                  </div>
                </div>

                {/* Glowing Sign Preview */}
                <div className="my-auto py-2 text-center z-10 w-full px-2">
                  <div
                    className="text-2xl sm:text-3xl font-normal transition-all duration-300 truncate"
                    style={{
                      fontFamily: product.category === 'business' ? "'Montserrat', sans-serif" : "'Sacramento', cursive",
                      color: currentColor.tubeColor,
                      textShadow: `
                        0 0 3px #ffffff,
                        0 0 10px ${currentColor.hex},
                        0 0 20px ${currentColor.hex},
                        0 0 35px ${currentColor.glowColor}
                      `,
                      filter: `drop-shadow(0 0 5px ${currentColor.hex})`
                    }}
                  >
                    {product.title}
                  </div>
                </div>

                {/* Live Color Switcher Swatches inside card */}
                <div className="w-full flex items-center justify-center gap-1.5 z-10 pt-1">
                  {product.availableColors.map((cId) => {
                    const cObj = NEON_COLORS.find(c => c.id === cId);
                    if (!cObj) return null;
                    const isSel = cId === currentColorId;
                    return (
                      <button
                        key={cId}
                        onClick={(e) => handleColorChange(product.id, cId, e)}
                        title={cObj.name}
                        className={`w-4 h-4 rounded-full transition-all ${
                          isSel ? 'ring-2 ring-white scale-125' : 'opacity-70 hover:opacity-100 hover:scale-110'
                        }`}
                        style={{ backgroundColor: cObj.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Product Info & CTA */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-bold text-white text-base group-hover:text-pink-300 transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                    {product.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block font-semibold">From</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-extrabold text-lg text-white">
                        {formatAUD(product.salePriceAUD || product.basePriceAUD)}
                      </span>
                      {product.salePriceAUD && (
                        <span className="text-xs text-slate-500 line-through">
                          {formatAUD(product.basePriceAUD)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProduct(product);
                      }}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                      title="Quick View Options"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => handleQuickAdd(product, e)}
                      className="p-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white shadow-md shadow-pink-500/20 transition-all"
                      title="Quick Add to Bag"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
