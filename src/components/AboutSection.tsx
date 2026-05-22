/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { BENEFITS } from '../data';
import { Sparkles, Flame, FlameKindling, ChefHat, Compass, ShoppingBag, CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  // Simple mapping function to translate string to actual Lucide component
  const getIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Sparkles size={24} className="text-gold-600" />;
      case 'FlameKindling':
        return <FlameKindling size={24} className="text-gold-600" />;
      case 'ChefHat':
        return <ChefHat size={24} className="text-gold-600" />;
      case 'Compass':
        return <Compass size={24} className="text-gold-600" />;
      case 'ShoppingBag':
        return <ShoppingBag size={24} className="text-gold-600" />;
      default:
        return <CheckCircle2 size={24} className="text-gold-600" />;
    }
  };

  return (
    <section id="about-section" className="py-20 bg-rempah-50 relative overflow-hidden">
      {/* Decorative leaf/herb subtle layout */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-rempah-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-rempah-600 bg-rempah-100 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-rempah-200"
          >
            Sajian Asli Pati Jawa Tengah
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-rempah-950 mt-1"
          >
            Kenapa Harus Sego Gandul Mak Nyus?
          </motion.h2>
          <div className="w-16 h-1 bg-gold-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-rempah-700 mt-4 text-base sm:text-lg">
            Kami menjaga warisan rasa tradisional Indonesia dengan ketelitian bumbu yang khas, segar, dan komitmen pelayanan terbaik untuk santapan Anda.
          </p>
        </div>

        {/* Benefits Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white hover:bg-rempah-50/50 p-6 sm:p-8 rounded-2xl shadow-sm border border-rempah-100 hover:border-gold-500/30 hover:shadow-md transition-all duration-300 flex flex-col justify-between group cursor-pointer relative overflow-hidden"
            >
              {/* Top-Right Decorative Corner Batik Line */}
              <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none opacity-5 group-hover:opacity-10 transition-opacity">
                <svg viewBox="0 0 100 100" className="w-full h-full fill-gold-600">
                  <path d="M100,0 L0,100 L100,100 Z" />
                </svg>
              </div>

              <div>
                {/* Icon wrapper */}
                <div className="bg-gold-100/70 p-3.5 rounded-xl inline-flex items-center justify-center mb-5 group-hover:bg-gold-500 transition-colors duration-300">
                  <div className="group-hover:scale-110 transition-transform duration-300 group-hover:text-white">
                    {getIcon(benefit.iconName)}
                  </div>
                </div>

                <h3 className="font-sans font-extrabold text-rempah-950 text-lg sm:text-xl mb-3 group-hover:text-gold-700 transition-colors">
                  {benefit.title}
                </h3>
                
                <p className="font-sans text-rempah-700 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              {/* Read Action Line Accent */}
              <div className="w-full h-1 bg-gold-400/20 group-hover:bg-gold-500 transition-colors duration-300 mt-6 rounded-full" />
            </motion.div>
          ))}
        </div>

        {/* Interactive Feature: "Fun-fact" banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-rempah-900 to-rempah-800 rounded-3xl p-8 sm:p-10 border border-gold-500/20 text-white relative overflow-hidden shadow-xl"
        >
          {/* Subtle Batik Grid Overlay */}
          <div className="absolute inset-0 bg-batik-grid pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl text-center md:text-left">
              <span className="text-gold-400 font-serif italic text-base block mb-1">Tahukah Anda?</span>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white">
                Kenapa Dinamakan &ldquo;Sego Gandul&rdquo;?
              </h3>
              <p className="font-sans text-rempah-200 text-sm sm:text-base mt-2 leading-relaxed">
                Konon dahulu, penjualnya menjajakan nasi ini dalam bakul bambu yang digantung pada sebilah pikulan bambu. Saat berjalan, bakul-bakul tersebut bergantungan melayang (Jawa: <span className="text-gold-400 italic font-semibold">gandul-gandul</span>). Itulah mengapa kuliner khas Pati ini dikenal hingga kini sebagai Sego Gandul!
              </p>
            </div>
            
            <div className="flex-shrink-0 bg-gold-500/10 text-gold-400 px-6 py-4 rounded-2xl border border-gold-500/20 text-center">
              <div className="font-serif font-black text-4xl">100%</div>
              <div className="font-sans text-xs uppercase font-extrabold tracking-wider text-rempah-100 mt-1">
                Resep Warisan Pati
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
