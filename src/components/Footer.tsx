import React from 'react';
import { Zap, MapPin, Mail, Phone, Clock, ShieldCheck, Heart, ArrowUp } from 'lucide-react';

interface FooterProps {
  onScrollToStudio: () => void;
  onScrollToCatalog: () => void;
  onScrollToSignage: () => void;
  onOpenQuoteModal: () => void;
  onScrollToFaq: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onScrollToStudio,
  onScrollToCatalog,
  onScrollToSignage,
  onOpenQuoteModal,
  onScrollToFaq,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07090f] border-t border-slate-800 text-slate-400 text-xs pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-column footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand & Workshop Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 via-purple-600 to-cyan-400 p-[2px]">
                <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                  <Zap className="w-4 h-4 text-pink-400 fill-pink-400/20" />
                </div>
              </div>
              <div>
                <span className="font-black text-xl text-white tracking-tight">NEON’S NEST</span>
                <span className="text-[10px] font-bold text-pink-400 ml-1.5 uppercase">AUSTRALIA</span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs max-w-sm">
              Australia’s premier artisan workshop for custom LED neon signs, 3D architectural signage, illuminated channel letters, and acrylic lightboxes. Handcrafted with passion in Melbourne.
            </p>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-pink-400 shrink-0" />
                <span>Workshop: Craigieburn, Melbourne VIC 3064, Australia</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>orders@neonsnest.com.au</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Studio Hours: Mon – Sat 8:00 AM – 7:00 PM AEST</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Sign Categories</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={onScrollToStudio} className="hover:text-pink-400 transition-colors">
                  Custom Text Sign Studio
                </button>
              </li>
              <li>
                <button onClick={onScrollToCatalog} className="hover:text-pink-400 transition-colors">
                  Wedding & Event Neons
                </button>
              </li>
              <li>
                <button onClick={onScrollToCatalog} className="hover:text-pink-400 transition-colors">
                  Home Bar & Man Caves
                </button>
              </li>
              <li>
                <button onClick={onScrollToCatalog} className="hover:text-pink-400 transition-colors">
                  Salon & Beauty Signs
                </button>
              </li>
              <li>
                <button onClick={onScrollToSignage} className="hover:text-pink-400 transition-colors">
                  3D Acrylic & Channel Letters
                </button>
              </li>
            </ul>
          </div>

          {/* Services & Custom */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Bespoke Design</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={onOpenQuoteModal} className="hover:text-cyan-400 transition-colors">
                  Upload Brand Logo
                </button>
              </li>
              <li>
                <button onClick={onOpenQuoteModal} className="hover:text-cyan-400 transition-colors">
                  Free 2-Hour 3D Mockup
                </button>
              </li>
              <li>
                <button onClick={onScrollToSignage} className="hover:text-cyan-400 transition-colors">
                  Outdoor Waterproof (IP67)
                </button>
              </li>
              <li>
                <button onClick={onScrollToSignage} className="hover:text-cyan-400 transition-colors">
                  Commercial Signage Installs
                </button>
              </li>
              <li>
                <button onClick={onScrollToFaq} className="hover:text-cyan-400 transition-colors">
                  FAQ & Installation Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Australian Trust Badges */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">The Guarantee</h4>
            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="font-bold text-white flex items-center gap-1.5 text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>2-Year Full Warranty</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Comprehensive Melbourne workshop repair and replacement guarantee.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="font-bold text-white flex items-center gap-1.5 text-xs">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>SAA Certified 12V</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Safe low-voltage power supply tailored for Australian outlets.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Payment Badges */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-xs">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Neon’s Nest Australia (ABN: 48 672 918 204). All rights reserved.</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-slate-400 font-semibold">Payment Methods:</span>
            <div className="flex gap-1.5 text-[10px] font-bold text-slate-300">
              <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">Visa</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">Mastercard</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">Apple Pay</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">Afterpay</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">Zip</span>
            </div>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors ml-2"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
