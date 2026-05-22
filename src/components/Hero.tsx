/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowDown, MapPin, Sparkles, Truck, Coffee } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (id: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen bg-gradient-to-br from-rempah-950 via-rempah-900 to-rempah-950 pt-24 pb-16 flex items-center overflow-hidden"
    >
      {/* Decorative Javanese Batik Background Grid */}
      <div className="absolute inset-0 bg-batik-grid pointer-events-none" />

      {/* Radiant Glow Behind Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 right-0 w-[400px] h-[300px] bg-red-800/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Animated Spices Decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden hidden sm:block">
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 left-[10%] opacity-20 text-gold-400 font-serif text-sm"
        >
          🌿 Kayu Manis & Cengkeh
        </motion.div>
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-40 left-[8%] opacity-30 text-gold-300 font-serif text-sm border border-gold-500/20 px-3 py-1 rounded-full bg-rempah-950/40 backdrop-blur-xs"
        >
          🍛 Kuah Kaldu Legit
        </motion.div>
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-40 right-[10%] opacity-20 text-gold-400 font-serif text-sm"
        >
          🌶️ Cabai Rempah Wangi
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content: Text and CTA */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-rempah-800 to-rempah-950 border border-gold-500/30 px-3.5 py-1.5 rounded-full mb-6"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
              </span>
              <span className="text-gold-400 text-xs font-semibold uppercase tracking-wider font-sans">
                Authentic Pati Recipe • 100% Halal
              </span>
            </motion.div>

            {/* Title / Headline Styled with Elegance */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif font-black tracking-tight text-white space-y-2 leading-tight"
            >
              <span className="block text-4xl sm:text-5xl md:text-6xl text-gold-100 italic font-medium">Sego Gandul</span>
              <span className="block text-5xl sm:text-6xl md:text-7.5xl text-gold-500 font-serif tracking-wide leading-none select-none filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                MAK NYUS
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-lg sm:text-xl md:text-2xl text-rempah-100 font-medium tracking-wide mt-6 max-w-2xl mx-auto lg:mx-0 italic border-l-4 border-gold-500 pl-4 py-1.5"
            >
              &ldquo;Kuah Rempahnya, Berasa Pulang Kampung!&rdquo;
            </motion.p>

            {/* CTA action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8"
            >
              <button
                id="cta-order-now"
                onClick={() => onScrollToSection('order-builder-section')}
                className="w-full sm:w-auto bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-rempah-950 font-sans font-extrabold text-base px-8 py-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-gold-500/20 active:translate-y-0 cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>Pesan Sekarang</span>
                <ChevronRight size={18} className="stroke-3" />
              </button>

              <button
                id="cta-view-menu"
                onClick={() => onScrollToSection('menu-section')}
                className="w-full sm:w-auto bg-rempah-800/80 hover:bg-rempah-700/90 text-white font-sans font-bold text-base px-8 py-4 rounded-xl border border-gold-500/20 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 cursor-pointer flex items-center justify-center space-x-2 backdrop-blur-xs"
              >
                <span>Lihat Daftar Menu</span>
              </button>
            </motion.div>

            {/* The Three Visual Info Badges exactly from the clients image! */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-rempah-800/60 max-w-3xl mx-auto lg:mx-0"
            >
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="bg-gold-500/10 text-gold-400 p-2.5 rounded-xl border border-gold-500/20 mb-2">
                  <Sparkles size={18} />
                </div>
                <h4 className="font-sans font-bold text-rempah-100 text-sm">Rempah & Daging Sapi</h4>
                <p className="font-sans text-xs text-rempah-400">Rempah Melimpah & Daging Sapi Empuk</p>
              </div>

              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="bg-gold-500/10 text-gold-400 p-2.5 rounded-xl border border-gold-500/20 mb-2">
                  <Truck size={18} />
                </div>
                <h4 className="font-sans font-bold text-rempah-100 text-sm">Layanan Flexibel</h4>
                <p className="font-sans text-xs text-rempah-400">Dine In • Take Away • Delivery</p>
              </div>

              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="bg-gold-500/10 text-gold-400 p-2.5 rounded-xl border border-gold-500/20 mb-2">
                  <MapPin size={18} />
                </div>
                <h4 className="font-sans font-bold text-rempah-100 text-sm">Pati, Jawa Tengah</h4>
                <p className="font-sans text-xs text-rempah-400">Cita Rasa Otentik Asli Pati</p>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Content: High-Resolution Display of generated visual */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[400px] sm:max-w-[460px] aspect-[3/4]"
            >
              {/* Spinning/pulsing background gold circle pattern */}
              <div className="absolute inset-0 bg-gradient-to-tr from-gold-500 to-red-600 rounded-3xl opacity-20 filter blur-xl scale-95" />
              
              {/* Premium Card Container matching poster vibes */}
              <div className="relative h-full w-full bg-rempah-950 border-4 border-gold-500/70 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-3 flex flex-col justify-between group">
                
                {/* Visual Image container with banana-leaf rounded style */}
                <div className="relative flex-1 rounded-2xl overflow-hidden bg-rempah-900 border border-gold-500/30">
                  {/* Outer Spices Overlay items for visual context */}
                  <div className="absolute top-3 left-3 bg-rempah-900/90 backdrop-blur-xs text-gold-400 border border-gold-500/30 text-[11px] font-bold px-2.5 py-1 rounded-full z-10">
                    Freshly Cooked 🍛
                  </div>

                  {/* Steaming elements floating on top of the image (Very realistic!) */}
                  <div className="absolute inset-x-0 bottom-1/3 h-24 flex justify-around pointer-events-none z-10">
                    <div className="w-1.5 h-16 bg-white/10 rounded-full animate-steam-slow filter blur-md" />
                    <div className="w-2.5 h-20 bg-white/8 rounded-full animate-steam-fast filter blur-lg" />
                    <div className="w-1.5 h-14 bg-white/12 rounded-full animate-steam-slow filter blur-md" />
                  </div>

                  <img
                    src="/src/assets/images/regenerated_image_1779382541100.jpg"
                    alt="Sego Gandul Mak Nyus Original"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                  />

                  {/* Dark-to-transparent protective gradient */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-rempah-950 via-rempah-950/40 to-transparent" />
                </div>

                {/* Lower Card Plate: Price label like physical blackboard menu */}
                <div className="mt-4 pt-1 pb-2 px-3 text-center border-t border-rempah-800">
                  <span className="font-serif text-lg text-gold-400 italic block">Paket Favorit Sego Gandul</span>
                  <div className="flex items-center justify-between mt-2 font-sans bg-rempah-900/60 p-2 rounded-xl border border-rempah-800">
                    <span className="text-sm font-semibold text-rempah-200">Nasi Gandul Komplit</span>
                    <span className="text-base font-bold text-gold-400 font-mono">Rp 33.000,-</span>
                  </div>
                </div>
              </div>

              {/* Decorative Leaf Graphic Vector */}
              <div className="absolute -bottom-6 -left-6 bg-emerald-800 text-gold-400 p-3 rounded-full border-2 border-gold-500 shadow-xl z-20 flex items-center justify-center animate-bounce">
                <span className="font-sans text-xs font-bold px-1 text-white">Best Seller! 🔥</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Anchor indicator clicking down to make visitors scroll */}
        <div className="flex justify-center mt-12 sm:mt-16">
          <button
            onClick={() => onScrollToSection('menu-section')}
            className="flex flex-col items-center text-rempah-400 hover:text-gold-400 transition-colors cursor-pointer group"
          >
            <span className="font-sans text-xs uppercase tracking-widest font-semibold mb-2">Ke Daftar Menu</span>
            <div className="bg-rempah-800 p-2.5 rounded-full border border-gold-600/20 group-hover:bg-rempah-700 transition-colors">
              <ArrowDown size={14} className="animate-bounce" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
