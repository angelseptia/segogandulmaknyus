/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, UtensilsCrossed, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Navbar({ cartCount, onOpenCart, onScrollToSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Menu Favorit', id: 'menu-section' },
    { name: 'Kenapa Kami', id: 'about-section' },
    { name: 'Testimoni', id: 'testimonial-section' },
    { name: 'Promo', id: 'promo-section' },
    { name: 'Kontak', id: 'contact-section' },
  ];

  const handleItemClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-rempah-950/95 backdrop-blur-md py-3 shadow-lg border-b border-gold-600/20'
            : 'bg-gradient-to-b from-rempah-950/80 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Name */}
            <div 
              className="flex items-center space-x-2 cursor-pointer group"
              onClick={() => handleItemClick('hero-section')}
            >
              <div className="bg-gold-500 text-rempah-950 p-2 rounded-full shadow-md group-hover:bg-gold-400 transition-colors">
                <UtensilsCrossed size={20} className="stroke-2" />
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-gold-400 transition-colors block">
                  Sego Gandul <span className="text-gold-500 font-sans italic text-sm sm:text-base font-semibold ml-1">Mak Nyus</span>
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className="font-sans text-sm font-medium text-rempah-100/90 hover:text-gold-400 transition-colors relative py-1 cursor-pointer group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-500 transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </div>

            {/* Actions: Cart and WhatsApp Order Button */}
            <div className="flex items-center space-x-3">
              {/* Interactive Cart Widget Button */}
              <button
                id="cart-btn"
                onClick={onOpenCart}
                className="relative bg-rempah-800 hover:bg-rempah-700 text-white p-2.5 rounded-full border border-gold-600/30 transition-all flex items-center justify-center cursor-pointer group shadow-inner"
                aria-label="Keranjang Belanja"
              >
                <ShoppingBag size={18} className="text-gold-400 group-hover:scale-110 transition-transform" />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1.5 -right-1.5 bg-red-600 text-white font-sans font-bold text-xs w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-rempah-900 shadow-md"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Promo CTA Action */}
              <button
                onClick={() => handleItemClick('order-builder-section')}
                className="hidden lg:flex items-center space-x-1.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-rempah-950 font-sans font-bold text-sm px-4.5 py-2.5 rounded-full transition-all duration-300 transform hover:-translate-y-0.5 shadow-md shadow-gold-600/20 active:translate-y-0 cursor-pointer"
              >
                <PhoneCall size={14} className="animate-pulse" />
                <span>Pesan Sekarang</span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-rempah-100 hover:text-white p-2"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[58px] left-0 w-full bg-rempah-950/98 backdrop-blur-lg z-30 border-b border-gold-600/30 shadow-2xl md:hidden overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className="block w-full text-left font-sans text-base font-semibold text-rempah-100 hover:text-gold-400 py-2.5 border-b border-rempah-900"
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-3">
                <button
                  onClick={() => handleItemClick('order-builder-section')}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-gold-500 to-gold-600 text-rempah-950 font-bold py-3 px-4 rounded-xl transition-all shadow-md cursor-pointer"
                >
                  <PhoneCall size={18} />
                  <span>Pesan Sekarang via WA</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
