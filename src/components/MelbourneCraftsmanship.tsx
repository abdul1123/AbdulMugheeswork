import React from 'react';
import { ShieldCheck, Truck, Zap, Sparkles, Award, CheckCircle2, Clock, ThumbsUp } from 'lucide-react';

export const MelbourneCraftsmanship: React.FC = () => {
  const pillars = [
    {
      icon: <Award className="w-6 h-6 text-pink-400" />,
      title: '100% Melbourne Made',
      desc: 'All signs are traced, bent, and wired on-site in our Craigieburn workshop. Zero drop-shipping or unvetted overseas agents.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
      title: '2-Year Full Warranty',
      desc: 'Complete peace of mind. We stand by our Australian craftsmanship with full replacement and repair coverage.',
    },
    {
      icon: <Truck className="w-6 h-6 text-purple-400" />,
      title: 'Free Express AU Delivery',
      desc: 'Shipped fully insured in heavy-duty custom foam packaging via StarTrack & AusPost Express with live tracking.',
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-400" />,
      title: 'SAA Certified 12V Safe',
      desc: 'Runs on safe 12V low-voltage. 85% less power consumption than antique neon, zero buzz, and cool to touch.',
    },
    {
      icon: <Sparkles className="w-6 h-6 text-emerald-400" />,
      title: 'Free Dimmer Included',
      desc: 'Every sign includes a complimentary touch brightness controller to dial your ambience from 10% nightlight to 100% glow.',
    },
    {
      icon: <Clock className="w-6 h-6 text-blue-400" />,
      title: 'Fast 7–10 Day Dispatch',
      desc: 'Fastest turnaround in Australia. Priority 3-day rush production available for upcoming weddings and event dates.',
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Award className="w-3.5 h-3.5 text-pink-400" />
          The Neon’s Nest Difference
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white">
          Why Over 1,200+ Australians Choose <span className="bg-gradient-to-r from-pink-400 via-purple-300 to-cyan-300 bg-clip-text text-transparent">Neon’s Nest</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2">
          From backyard bars and wedding aisles to high-street retail brands, our signs are engineered for brilliance and longevity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pillars.map((pillar, idx) => (
          <div
            key={idx}
            className="bg-slate-900/60 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all duration-200 hover:bg-slate-900/90 flex gap-4"
          >
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 shrink-0 self-start">
              {pillar.icon}
            </div>
            <div>
              <h3 className="font-bold text-white text-base mb-1">{pillar.title}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{pillar.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison table vs cheap alternatives */}
      <div className="mt-12 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 overflow-x-auto">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ThumbsUp className="w-5 h-5 text-pink-400" />
          How We Compare to Generic Marketplace Signs
        </h3>
        
        <table className="w-full text-left text-xs sm:text-sm min-w-[540px]">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="pb-3 font-semibold">Feature / Specification</th>
              <th className="pb-3 font-bold text-pink-400">Neon’s Nest (Melbourne)</th>
              <th className="pb-3 font-semibold text-slate-500">Cheap Marketplace Imports</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            <tr>
              <td className="py-3 font-medium">Workshop Origin</td>
              <td className="py-3 font-bold text-emerald-400">Craigieburn, Melbourne VIC</td>
              <td className="py-3 text-slate-500">Unknown overseas drop-shippers</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">LED Tubing Quality</td>
              <td className="py-3 font-bold text-emerald-400">High-grade anti-yellowing Silicone</td>
              <td className="py-3 text-slate-500">Brittle PVC plastic (cracks easily)</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">Acrylic Backing</td>
              <td className="py-3 font-bold text-emerald-400">5mm–6mm Cast Acrylic (Crystal Clear)</td>
              <td className="py-3 text-slate-500">Thin 2mm flex plastic (scratches)</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">Warranty</td>
              <td className="py-3 font-bold text-emerald-400">2-Year Full Australian Warranty</td>
              <td className="py-3 text-slate-500">30 days or no response</td>
            </tr>
            <tr>
              <td className="py-3 font-medium">Free Dimmer Controller</td>
              <td className="py-3 font-bold text-emerald-400">Included Free (Touch Dimmer)</td>
              <td className="py-3 text-slate-500">$30–$50 extra upsell</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};
