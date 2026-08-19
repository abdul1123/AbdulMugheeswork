import React from 'react';
import { HelpCircle, Sparkles, ArrowRight, Check } from 'lucide-react';
import { formatAUD, SIZE_TIERS } from '../utils/pricing';

interface CostEstimatorProps {
  onScrollToStudio: () => void;
  onOpenQuoteModal: () => void;
}

export const CostEstimator: React.FC<CostEstimatorProps> = ({
  onScrollToStudio,
  onOpenQuoteModal,
}) => {
  const sizeGuides = [
    {
      size: 'Small',
      cm: '50cm – 60cm',
      inches: '20" – 24"',
      bestFor: 'Bedroom, Desk, Dressing Vanity, Small Gift',
      power: '24W (Ultra-low power)',
      priceFrom: 249,
    },
    {
      size: 'Medium',
      cm: '75cm – 85cm',
      inches: '30" – 34"',
      bestFor: 'Living Room, Home Bar, Salon Station, Photo Corner',
      power: '36W',
      priceFrom: 349,
      popular: true,
    },
    {
      size: 'Large',
      cm: '100cm – 110cm',
      inches: '40" – 44"',
      bestFor: 'Wedding Arch, Main Lounge Wall, Cafe Counter, Reception',
      power: '48W',
      priceFrom: 469,
      popular: true,
    },
    {
      size: 'XL Statement',
      cm: '130cm – 150cm',
      inches: '52" – 60"',
      bestFor: 'Wedding Backdrop Wall, Retail Shopfront, Gym Centerpiece',
      power: '60W',
      priceFrom: 629,
    },
    {
      size: 'Supersize Mega',
      cm: '175cm – 200cm+',
      inches: '70" – 80"+',
      bestFor: 'Nightclub, Festival Stage, Multi-line Business Slogan',
      power: '80W–120W',
      priceFrom: 899,
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
          Size & Cost Guide
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white">
          Transparent Australian <span className="bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-300 bg-clip-text text-transparent">Neon Pricing</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2">
          No hidden fees. Every sign includes free touch dimmer, mounting hardware, 12V AU power pack, and free insured delivery.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {sizeGuides.map((guide, idx) => (
          <div
            key={idx}
            className={`rounded-2xl p-5 flex flex-col justify-between border transition-all ${
              guide.popular
                ? 'bg-slate-900 border-pink-500/50 ring-1 ring-pink-500/30 shadow-lg shadow-pink-500/10'
                : 'bg-slate-900/60 border-slate-800'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-base">{guide.size}</span>
                {guide.popular && (
                  <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-pink-500 text-white">
                    Popular
                  </span>
                )}
              </div>

              <div>
                <div className="text-xs font-semibold text-pink-400">{guide.cm}</div>
                <div className="text-[11px] text-slate-500">{guide.inches}</div>
              </div>

              <div className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-slate-400 block text-[10px] uppercase font-bold mb-0.5">Recommended For:</strong>
                {guide.bestFor}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-800 space-y-2">
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Starting from</span>
                <span className="text-xl font-black text-white">{formatAUD(guide.priceFrom)}</span>
              </div>
              <button
                onClick={onScrollToStudio}
                className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-pink-600 hover:text-white text-slate-300 text-xs font-bold transition-all"
              >
                Design This Size
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quote Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm sm:text-base">Have specific dimensions, font style or custom artwork?</h4>
            <p className="text-xs text-slate-400">Our Melbourne sign engineers will create exact architectural CAD proofs.</p>
          </div>
        </div>

        <button
          onClick={onOpenQuoteModal}
          className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-pink-500 to-purple-600 text-white whitespace-nowrap shadow-md shadow-pink-500/20 hover:shadow-pink-500/40 transition-all shrink-0"
        >
          Request Custom Proof
        </button>
      </div>
    </section>
  );
};
