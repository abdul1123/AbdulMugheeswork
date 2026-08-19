import React, { useState, useEffect } from 'react';
import { ShoppingBag, Sparkles, Phone, MessageSquare, ShieldCheck, Truck, Menu, X, ChevronRight, Zap } from 'lucide-react';
import { formatAUD } from '../utils/pricing';
import { CartItem } from '../types';

interface HeaderProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onOpenQuoteModal: () => void;
  onScrollToStudio: () => void;
  onScrollToCatalog: () => void;
  onScrollToSignage: () => void;
  onScrollToReviews: () => void;
  onScrollToFaq: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cart,
  onOpenCart,
  onOpenQuoteModal,
  onScrollToStudio,
  onScrollToCatalog,
  onScrollToSignage,
  onScrollToReviews,
  onScrollToFaq,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  const announcements = [
    '🇦🇺 100% Handcrafted in Melbourne • 2-Year Warranty Guaranteed',
    '⚡ Free Express Insured Delivery Across Australia',
    '✨ Free Touch Dimmer Controller Included with Every Neon Sign',
    '🎨 Custom Logo or Artwork? Free 3D Mockup in 2 Hours',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.priceAUD * item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0b0f19]/90 backdrop-blur-md border-b border-slate-800/80 transition-all">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-pink-900/40 via-purple-900/40 to-blue-900/40 border-b border-pink-500/20 text-xs py-2 px-4 text-center font-medium text-pink-200/90 flex items-center justify-center gap-2 overflow-hidden">
        <span className="inline-block w-2 h-2 rounded-full bg-pink-400 animate-ping"></span>
        <span className="transition-opacity duration-500">
          {announcements[announcementIndex]}
        </span>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 text-left group"
              id="brand-logo-button"
            >
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 via-purple-600 to-cyan-400 p-[2px] shadow-lg shadow-pink-500/20 group-hover:shadow-pink-500/40 transition-all duration-300">
                <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-pink-400 fill-pink-400/20 group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-pink-200 bg-clip-text text-transparent">
                    NEON’S NEST
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-300 border border-pink-500/30">
                    AU
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium tracking-wide">
                  Melbourne Handcrafted Signs
                </p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 font-medium text-sm text-slate-300">
            <button
              onClick={onScrollToStudio}
              className="px-3.5 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-all flex items-center gap-1.5 text-pink-300 font-semibold"
              id="nav-custom-studio"
            >
              <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
              Custom Text Studio
            </button>

            <button
              onClick={onScrollToCatalog}
              className="px-3.5 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-all"
              id="nav-shop-catalog"
            >
              Best Sellers
            </button>

            <button
              onClick={onScrollToSignage}
              className="px-3.5 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-all"
              id="nav-business-signage"
            >
              3D & Business Signs
            </button>

            <button
              onClick={onOpenQuoteModal}
              className="px-3.5 py-2 rounded-lg hover:text-cyan-300 hover:bg-cyan-950/30 transition-all text-cyan-400 font-medium"
              id="nav-upload-logo"
            >
              Upload Logo / Get Quote
            </button>

            <button
              onClick={onScrollToReviews}
              className="px-3.5 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-all"
              id="nav-reviews"
            >
              Reviews (4.9★)
            </button>

            <button
              onClick={onScrollToFaq}
              className="px-3.5 py-2 rounded-lg hover:text-white hover:bg-slate-800/60 transition-all"
              id="nav-faq"
            >
              FAQ
            </button>
          </nav>

          {/* Right Actions: Phone/Quote CTA + Cart */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenQuoteModal}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-md shadow-pink-500/25 hover:shadow-pink-500/40 transition-all transform active:scale-95"
              id="header-free-mockup-btn"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Free 2hr Mockup
            </button>

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:border-pink-500/50 text-slate-200 hover:text-white transition-all flex items-center gap-2 group"
              aria-label="Shopping Cart"
              id="header-cart-button"
            >
              <ShoppingBag className="w-5 h-5 text-slate-300 group-hover:text-pink-400 transition-colors" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-pink-500 text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-[#0b0f19] animate-bounce">
                  {totalCartCount}
                </span>
              )}
              {cartSubtotal > 0 && (
                <span className="hidden md:inline text-xs font-semibold text-pink-300">
                  {formatAUD(cartSubtotal)}
                </span>
              )}
            </button>

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              id="mobile-menu-toggle"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0e1424] border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <div className="grid grid-cols-1 gap-2 text-sm font-medium">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onScrollToStudio();
              }}
              className="w-full text-left px-4 py-3 rounded-xl bg-pink-500/10 text-pink-300 border border-pink-500/30 font-semibold flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-400" />
                Custom Text Neon Studio
              </span>
              <ChevronRight className="w-4 h-4 text-pink-400" />
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onScrollToCatalog();
              }}
              className="w-full text-left px-4 py-3 rounded-xl bg-slate-800/50 text-slate-200 hover:bg-slate-800 flex items-center justify-between"
            >
              <span>Best Selling Signs (Weddings, Bars, Home)</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onScrollToSignage();
              }}
              className="w-full text-left px-4 py-3 rounded-xl bg-slate-800/50 text-slate-200 hover:bg-slate-800 flex items-center justify-between"
            >
              <span>3D Acrylic & Channel Letters</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full text-left px-4 py-3 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-cyan-400" />
                Upload Logo / Custom Artwork Quote
              </span>
              <ChevronRight className="w-4 h-4 text-cyan-400" />
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onScrollToReviews();
              }}
              className="w-full text-left px-4 py-3 rounded-xl bg-slate-800/50 text-slate-200 hover:bg-slate-800 flex items-center justify-between"
            >
              <span>Customer Reviews (4.9★ on Google)</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onScrollToFaq();
              }}
              className="w-full text-left px-4 py-3 rounded-xl bg-slate-800/50 text-slate-200 hover:bg-slate-800 flex items-center justify-between"
            >
              <span>FAQs & Melbourne Workshop</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs text-slate-400 px-2">
              <span className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-pink-400" /> Free AU Shipping
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> 2-Yr Warranty
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
