/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import TestimonialsSection from './components/TestimonialsSection';
import PromoSection from './components/PromoSection';
import OrderDrawerOrSection from './components/OrderDrawerOrSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { MenuItem, CartItem } from './types';

export default function App() {
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCodeApplied, setPromoCodeApplied] = useState(false);

  // Smooth anchor section scroll helper
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handler: When user selects a menu card to customize
  const handleSelectMenuItem = (item: MenuItem) => {
    setSelectedMenuItem(item);
    handleScrollToSection('order-builder-section');
  };

  // Cart operations
  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prevItems) => {
      // Check if item with exactly same menu ID & same extras list already exists in basket
      const existingIdx = prevItems.findIndex((item) => item.id === newItem.id);
      if (existingIdx > -1) {
        const updated = [...prevItems];
        updated[existingIdx].quantity += newItem.quantity;
        return updated;
      }
      return [...prevItems, newItem];
    });
  };

  const handleUpdateCartQuantity = (id: string, qty: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const handleApplyPromoCodeGlobal = (code: string) => {
    if (code.toUpperCase() === 'GANDUL20') {
      setPromoCodeApplied(true);
    }
  };

  // Dynamic calculations
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div id="app-root-container" className="min-h-screen bg-parchment text-rempah-950 font-sans selection:bg-gold-500 selection:text-rempah-950">
      
      {/* Sticky Primary Header Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Sections Stack */}
      <main>
        
        {/* Section 1: Hero Visual Accent Area */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* Section 2: Why Choose Us Section */}
        <AboutSection />

        {/* Section 3: Food Items & Prices Section */}
        <MenuSection onSelectItem={handleSelectMenuItem} />

        {/* Section 4: Interactive Customizer portion */}
        <OrderDrawerOrSection
          selectedItem={selectedMenuItem}
          onAddToCart={handleAddToCart}
          promoCodeApplied={promoCodeApplied}
          onApplyPromoCode={handleApplyPromoCodeGlobal}
        />

        {/* Section 5: Weekly Promo Coupon */}
        <PromoSection
          onScrollToSection={handleScrollToSection}
          onApplyPromoCode={handleApplyPromoCodeGlobal}
        />

        {/* Section 6: Customer Reviews */}
        <TestimonialsSection />

        {/* Section 7: Contact Locations and Deliveries partners */}
        <ContactSection />

      </main>

      {/* Closing Aesthetic Footer */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Slide-out cart overlay drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        promoCodeApplied={promoCodeApplied}
        onApplyPromoCode={handleApplyPromoCodeGlobal}
      />

    </div>
  );
}
