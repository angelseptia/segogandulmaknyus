/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MENU_ITEMS, EXTRA_LAUK } from '../data';
import { MenuItem } from '../types';
import { ShoppingCart, Plus, CheckCircle2, Award } from 'lucide-react';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
}

export default function MenuSection({ onSelectItem }: MenuSectionProps) {
  // Helper to format currency elegantly to Indonesian Rupiah standard format
  const formatRupiah = (num: number) => {
    return 'Rp ' + num.toLocaleString('id-ID');
  };

  return (
    <section id="menu-section" className="py-20 bg-white relative">
      {/* Subtle Javanese Grid Background Motif */}
      <div className="absolute inset-0 bg-batik-grid opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-rempah-600 bg-rempah-50 hover:bg-rempah-100 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-rempah-100"
          >
            Sajian Istimewa Di Meja Anda
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-rempah-950 mt-1"
          >
            Menu Favorit Kami
          </motion.h2>
          <div className="w-16 h-1 bg-gold-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-rempah-700 mt-4 text-base sm:text-lg">
            Pilihlah hidangan Sego Gandul sesuai selera Anda, nikmati keaslian rasa kuah rempahnya yang berkarakter legendaris.
          </p>
        </div>

        {/* List of menus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {MENU_ITEMS.map((item, index) => {
            const isMainDish = item.id === 'gandul-komplit' || item.id === 'gandul-original';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-rempah-50/40 rounded-3xl p-5 sm:p-6 border ${
                  isMainDish
                    ? 'border-gold-500/40 bg-gradient-to-br from-rempah-50/20 to-gold-500/[0.04]'
                    : 'border-rempah-200/50'
                } hover:shadow-lg hover:border-gold-500/50 transition-all duration-300 flex flex-col sm:flex-row gap-6 relative overflow-hidden group`}
              >
                {/* Badge item */}
                {item.badge && (
                  <div className="absolute top-4 left-4 z-15 bg-gradient-to-r from-red-600 to-amber-600 text-white text-[11px] font-extrabold px-3 py-1.2 rounded-full shadow-md flex items-center space-x-1 uppercase tracking-wide">
                    <span>{item.badge}</span>
                  </div>
                )}

                {/* Left Area: Display Photo */}
                <div className="w-full sm:w-44 h-44 rounded-2xl overflow-hidden flex-shrink-0 relative border border-rempah-200 bg-rempah-900 group-hover:shadow-md transition-shadow">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-neutral-900/10 mix-blend-multiply" />
                </div>

                {/* Right Area: Text description & interactive trigger */}
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h3 className="font-serif text-xl font-bold text-rempah-950 group-hover:text-gold-700 transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    
                    <p className="font-sans text-rempah-700 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Actions area: Pricing log and checkout click trigger */}
                  <div className="flex items-center justify-between pt-3 border-t border-rempah-200/60 mt-auto">
                    <div>
                      <span className="text-xs text-rempah-400 font-sans block uppercase font-bold tracking-wider">Harga</span>
                      <span className="font-mono text-xl font-black text-rempah-800">
                        {formatRupiah(item.price)}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectItem(item)}
                      className="bg-rempah-900 hover:bg-rempah-950 text-white font-sans font-bold text-xs px-4 py-2.5 rounded-xl transition-all hover:shadow-md cursor-pointer flex items-center space-x-1.5"
                    >
                      <Plus size={14} className="stroke-3" />
                      <span>Sesuaikan Pesanan</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Small Extra Addition Menu Layout inside the menu cards */}
        <div className="mt-16 bg-rempah-950/95 p-6 sm:p-10 rounded-3xl border border-gold-500/20 text-white relative overflow-hidden shadow-2xl">
          {/* Subtle decoration element */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-gold-400/5 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10">
            <h3 className="font-serif text-2xl font-bold text-gold-400 mb-2 flex items-center space-x-2">
              <Award size={20} />
              <span>Menu Tambahan / Lauk Ekstra</span>
            </h3>
            <p className="font-sans text-rempah-200 text-sm mb-6 max-w-2xl">
              Lengkapi kelezatan sepiring Sego Gandul Anda dengan gorengan bacem, telur pindang utuh, paru paru krispi dan tambahan kuah kental super hangat.
            </p>

            {/* List of extras badges layout */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {EXTRA_LAUK.map((extra) => (
                <div
                  key={extra.id}
                  className="bg-rempah-900 border border-gold-500/20 rounded-2xl p-4 flex flex-col justify-between text-center hover:bg-rempah-800/80 hover:border-gold-500/50 transition-all cursor-pointer group"
                  onClick={() => {
                    // Triggers customize with first menu of list
                    onSelectItem(MENU_ITEMS[0]);
                  }}
                >
                  <span className="font-sans font-semibold text-xs text-rempah-100 group-hover:text-gold-400 transition-colors block mb-2 leading-tight">
                    {extra.name}
                  </span>
                  <span className="font-mono text-sm font-bold text-gold-500 block">
                    +{formatRupiah(extra.price).replace('Rp', '').trim()}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <button
                onClick={() => onSelectItem(MENU_ITEMS[0])}
                className="font-sans text-xs font-extrabold uppercase tracking-widest text-gold-400 hover:text-gold-300 transition-colors cursor-pointer flex items-center space-x-1"
              >
                <span>Sajikan Versi Kustom Anda Sekarang</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
