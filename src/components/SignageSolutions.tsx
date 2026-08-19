import React from 'react';
import { Layers, Sparkles, Box, ShieldCheck, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { SIGNAGE_SERVICES } from '../data/neonData';

interface SignageSolutionsProps {
  onOpenQuoteModal: () => void;
  onScrollToStudio: () => void;
}

export const SignageSolutions: React.FC<SignageSolutionsProps> = ({
  onOpenQuoteModal,
  onScrollToStudio,
}) => {
  return (
    <section id="business-signage" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Layers className="w-3.5 h-3.5 text-purple-400" />
          Commercial & Architectural Solutions
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white">
          Beyond Neon: Complete <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent">3D Business Signage</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2">
          Fabricated in our Craigieburn workshop for shopfronts, medical clinics, corporate headquarters, and retail chains across Australia.
        </p>
      </div>

      {/* Grid of Signage Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {SIGNAGE_SERVICES.map((service, index) => {
          return (
            <div
              key={service.id}
              className="bg-slate-900/90 border border-slate-800 hover:border-purple-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    {index === 0 && <Zap className="w-6 h-6" />}
                    {index === 1 && <Layers className="w-6 h-6" />}
                    {index === 2 && <Sparkles className="w-6 h-6" />}
                    {index === 3 && <Box className="w-6 h-6" />}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-purple-300 border border-slate-700">
                    {service.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1">{service.title}</h3>
                <div className="text-xs font-semibold text-purple-400 mb-2.5">{service.subtitle}</div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <button
                  onClick={service.id === 'custom-led-neon' ? onScrollToStudio : onOpenQuoteModal}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-purple-950/40 text-slate-200 hover:text-white border border-slate-700 hover:border-purple-500/40 text-xs font-bold transition-all flex items-center justify-center gap-1.5 group"
                >
                  <span>{service.id === 'custom-led-neon' ? 'Customise Online' : 'Get Custom Quote'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Commercial Showcase Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#121626] via-[#1b1932] to-[#121626] border border-purple-500/30 p-8 sm:p-10 overflow-hidden shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-8 space-y-4">
            <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider border border-cyan-500/30">
              Direct Workshop Fabrication
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Need Multi-Site Signage or Professional Installation?
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
              We provide direct installation and trade supply services across Melbourne, Sydney, Brisbane, Gold Coast, Adelaide, and Perth. Send us your architectural plans or vector assets for an itemized estimate.
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-slate-300 pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free 3D Architectural Mockups
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Commercial Trade Discounts
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Certified SAA Electricals
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
            <button
              onClick={onOpenQuoteModal}
              className="py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg shadow-pink-500/25 transition-all text-center"
            >
              Request Commercial Quote
            </button>
            <a
              href="tel:1300000000"
              className="py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider bg-slate-800/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-all text-center"
            >
              Speak to Signage Specialist
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
