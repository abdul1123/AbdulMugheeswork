import React, { useState } from 'react';
import { Star, CheckCircle, Quote, Sparkles } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/neonData';

export const CustomerReviews: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'wedding' | 'business' | 'home' | 'bar'>('all');

  const filteredReviews = CUSTOMER_REVIEWS.filter(r => {
    if (activeFilter === 'all') return true;
    return r.category === activeFilter;
  });

  return (
    <section id="customer-reviews" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          Verified Australian Customer Stories
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white">
          Rated <span className="text-amber-400">4.9/5 Stars</span> Across Australia
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2">
          Real feedback from wedding couples, hospitality venues, salon owners, and interior stylists.
        </p>

        {/* Aggregate badge */}
        <div className="flex items-center justify-center gap-2 mt-4 text-xs text-slate-300">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400" />
            ))}
          </div>
          <span className="font-bold">4.9 out of 5</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400">850+ Melbourne & National Reviews</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-center gap-2 mb-8 overflow-x-auto pb-2">
        {[
          { id: 'all', label: 'All Reviews' },
          { id: 'wedding', label: 'Weddings & Engagements' },
          { id: 'business', label: 'Businesses & Salons' },
          { id: 'bar', label: 'Bars & Pubs' },
          { id: 'home', label: 'Home & Gaming' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id as any)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeFilter === tab.id
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReviews.map((review) => (
          <div
            key={review.id}
            className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-slate-700 transition-all shadow-lg"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex text-amber-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] text-slate-500">{review.date}</span>
              </div>

              {/* Sign ordered chip */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-pink-300 font-medium">
                <Sparkles className="w-3 h-3 text-pink-400" />
                <span>Ordered: "{review.signText}" ({review.signColor})</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                "{review.text}"
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-white flex items-center gap-1.5">
                  <span>{review.author}</span>
                  {review.verified && (
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" title="Verified Customer" />
                  )}
                </div>
                <div className="text-[11px] text-slate-500">{review.location}</div>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Verified Buyer
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
