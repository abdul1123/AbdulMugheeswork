import React, { useState } from 'react';
import { Header } from './components/Header';
import { NeonStudio } from './components/NeonStudio';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SignageSolutions } from './components/SignageSolutions';
import { MelbourneCraftsmanship } from './components/MelbourneCraftsmanship';
import { CustomerReviews } from './components/CustomerReviews';
import { CostEstimator } from './components/CostEstimator';
import { FaqSection } from './components/FaqSection';
import { LogoQuoteModal } from './components/LogoQuoteModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Product, CartItem } from './types';

export default function App() {
  // Shopping cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Modals state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState<boolean>(false);

  // Cart operations
  const handleAddToCart = (item: CartItem) => {
    setCart(prev => {
      // Check if identical item exists
      const existingIdx = prev.findIndex(
        i => i.title === item.title && i.colorName === item.colorName && i.sizeName === item.sizeName && i.dimmerName === item.dimmerName
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx].quantity += item.quantity;
        return updated;
      }
      return [item, ...prev];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Smooth scroll helpers
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f19] text-slate-100 selection:bg-pink-500 selection:text-white">
      {/* Sticky Header */}
      <Header
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        onScrollToStudio={() => scrollToSection('custom-neon-studio')}
        onScrollToCatalog={() => scrollToSection('bestselling-signs')}
        onScrollToSignage={() => scrollToSection('business-signage')}
        onScrollToReviews={() => scrollToSection('customer-reviews')}
        onScrollToFaq={() => scrollToSection('faq-section')}
      />

      {/* Main Content Sections */}
      <main className="flex-1 space-y-4">
        {/* Interactive Custom Neon Studio */}
        <NeonStudio
          onAddToCart={handleAddToCart}
          onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        />

        {/* Pre-made Trending Catalog with live color previews */}
        <ProductCatalog
          onSelectProduct={(prod) => setSelectedProduct(prod)}
          onAddToCart={handleAddToCart}
          onOpenStudio={() => scrollToSection('custom-neon-studio')}
        />

        {/* 3D Acrylic & Commercial Signage Services */}
        <SignageSolutions
          onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          onScrollToStudio={() => scrollToSection('custom-neon-studio')}
        />

        {/* Melbourne Workshop Craftsmanship & Trust Badges */}
        <MelbourneCraftsmanship />

        {/* Customer Reviews & Stories (4.9 Stars) */}
        <CustomerReviews />

        {/* Size Guide & Transparent Pricing Breakdown */}
        <CostEstimator
          onScrollToStudio={() => scrollToSection('custom-neon-studio')}
          onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        />

        {/* FAQs */}
        <FaqSection onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer
        onScrollToStudio={() => scrollToSection('custom-neon-studio')}
        onScrollToCatalog={() => scrollToSection('bestselling-signs')}
        onScrollToSignage={() => scrollToSection('business-signage')}
        onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        onScrollToFaq={() => scrollToSection('faq-section')}
      />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Upload Logo / Custom Quote Request Modal */}
      <LogoQuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />

      {/* Sliding Shopping Bag Drawer & Checkout Simulator */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
