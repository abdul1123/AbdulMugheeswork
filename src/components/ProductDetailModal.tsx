import React, { useState } from 'react';
import { X, Check, Star, ShieldCheck, Truck, Sparkles, ShoppingBag, Zap } from 'lucide-react';
import { Product, CartItem } from '../types';
import { NEON_COLORS } from '../data/neonData';
import { formatAUD } from '../utils/pricing';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const [selectedColorId, setSelectedColorId] = useState<string>(product.defaultColorId);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState<number>(0);
  const [isOutdoor, setIsOutdoor] = useState<boolean>(false);
  const [dimmerOption, setDimmerOption] = useState<string>('free-touch');
  const [added, setAdded] = useState<boolean>(false);

  const selectedColor = NEON_COLORS.find(c => c.id === selectedColorId) || NEON_COLORS[0];
  const currentSize = product.sizes[selectedSizeIndex] || product.sizes[0];

  let totalPrice = currentSize.priceAUD;
  if (isOutdoor) totalPrice += 65;
  if (dimmerOption === 'wireless-remote') totalPrice += 25;
  if (dimmerOption === 'smart-wifi') totalPrice += 45;

  const handleAdd = () => {
    const dimmerLabel = 
      dimmerOption === 'wireless-remote' ? 'Wireless RF Remote' :
      dimmerOption === 'smart-wifi' ? 'Smart WiFi App' : 'Free Touch Dimmer';

    const item: CartItem = {
      id: `prod-${product.id}-${Date.now()}`,
      title: product.title,
      type: 'catalog',
      priceAUD: totalPrice,
      quantity: 1,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      sizeName: currentSize.name,
      dimensions: `${currentSize.widthCm}cm × ${currentSize.heightCm}cm`,
      isOutdoor,
      dimmerName: dimmerLabel,
    };

    onAddToCart(item);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8 animate-fadeIn">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-950/80 text-slate-400 hover:text-white border border-slate-800 transition-colors"
          id="product-modal-close-btn"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Preview Wall */}
          <div className="p-8 bg-[#090b12] flex flex-col justify-between items-center border-b md:border-b-0 md:border-r border-slate-800 relative overflow-hidden min-h-[320px]">
            <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-purple-950/30 via-transparent to-transparent pointer-events-none" />

            <div className="w-full flex items-center justify-between z-10 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 font-bold uppercase tracking-wider border border-pink-500/30">
                {product.badge || 'Melbourne Handcrafted'}
              </span>
              <div className="flex items-center gap-1 text-amber-400 font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-500">({product.reviewCount})</span>
              </div>
            </div>

            {/* Neon Visualizer */}
            <div className="my-auto py-8 text-center z-10">
              <div 
                className="text-4xl sm:text-5xl font-normal transition-all duration-300 py-4 px-6 rounded-2xl acrylic-sheen border border-white/10"
                style={{
                  fontFamily: product.category === 'business' ? "'Montserrat', sans-serif" : "'Sacramento', cursive",
                  color: selectedColor.tubeColor,
                  textShadow: `
                    0 0 4px #ffffff,
                    0 0 12px ${selectedColor.hex},
                    0 0 25px ${selectedColor.hex},
                    0 0 50px ${selectedColor.glowColor}
                  `,
                  filter: `drop-shadow(0 0 8px ${selectedColor.hex})`
                }}
              >
                {product.title}
              </div>
            </div>

            {/* Spec info footer */}
            <div className="w-full flex items-center justify-around z-10 text-xs text-slate-400 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80">
              <span>{currentSize.widthCm}cm × {currentSize.heightCm}cm</span>
              <span>•</span>
              <span className="text-pink-300 font-medium">{selectedColor.name}</span>
              <span>•</span>
              <span>12V AU Safe</span>
            </div>
          </div>

          {/* Right Configuration Form */}
          <div className="p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
            <div>
              <h3 className="text-2xl font-black text-white">{product.title}</h3>
              <p className="text-slate-400 text-xs sm:text-sm mt-1.5 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Color Swatches */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                Select Color: <span style={{ color: selectedColor.hex }}>{selectedColor.name}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {NEON_COLORS.slice(0, 10).map((color) => {
                  const isSelected = color.id === selectedColorId;
                  return (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColorId(color.id)}
                      title={color.name}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isSelected ? 'ring-2 ring-white scale-110 shadow-lg' : 'hover:scale-105 opacity-80'
                      }`}
                      style={{
                        backgroundColor: color.hex,
                        boxShadow: isSelected ? `0 0 12px ${color.hex}` : 'none'
                      }}
                    >
                      {isSelected && <Check className="w-4 h-4 text-slate-950 stroke-[3]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Options */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                Select Size (Width × Height)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.sizes.map((size, idx) => {
                  const isSelected = idx === selectedSizeIndex;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedSizeIndex(idx)}
                      className={`p-3 rounded-xl border text-left text-xs transition-all ${
                        isSelected
                          ? 'bg-pink-950/40 border-pink-500 ring-1 ring-pink-500/50'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="font-bold text-white">{size.name}</div>
                      <div className="text-slate-400">{size.widthCm}cm × {size.heightCm}cm</div>
                      <div className="font-extrabold text-pink-400 mt-1">{formatAUD(size.priceAUD)}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* In the box bullet points */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs space-y-1.5">
              <div className="font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-pink-400" />
                What’s Included:
              </div>
              {product.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-400">
                  <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Pricing & Add to Cart */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">Total Price:</span>
                  <span className="text-3xl font-black text-white">{formatAUD(totalPrice)}</span>
                </div>
                <div className="text-right text-xs text-slate-400">
                  <span className="text-emerald-400 font-semibold flex items-center gap-1 justify-end">
                    <Truck className="w-3.5 h-3.5" /> Free AU Express
                  </span>
                  <span>Handcrafted in 5-7 days</span>
                </div>
              </div>

              <button
                onClick={handleAdd}
                className="w-full py-4 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg shadow-pink-500/30 transition-all flex items-center justify-center gap-2 transform active:scale-95"
                id="product-modal-add-btn"
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" /> Added to Bag!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" /> Add to Bag • {formatAUD(totalPrice)}
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
