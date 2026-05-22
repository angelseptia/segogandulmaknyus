/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gift, Copy, CheckCircle2, ShoppingBag } from 'lucide-react';

interface PromoSectionProps {
  onScrollToSection: (id: string) => void;
  onApplyPromoCode: (code: string) => void;
}

export default function PromoSection({ onScrollToSection, onApplyPromoCode }: PromoSectionProps) {
  const [copied, setCopied] = useState(false);
  const promoCode = 'GANDUL20';

  const handleCopyCode = () => {
    navigator.clipboard.writeText(promoCode);
    setCopied(true);
    onApplyPromoCode(promoCode);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClaimPromo = () => {
    onApplyPromoCode(promoCode);
    onScrollToSection('order-builder-section');
  };

  return (
    <section id="promo-section" className="py-16 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-batik-grid opacity-[0.02] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-rempah-900 via-rempah-800 to-rempah-950 rounded-3xl p-8 sm:p-12 border-2 border-gold-500/30 text-white relative shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          {/* Ornamental design accents */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gold-400/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-600/5 rounded-full blur-2xl pointer-events-none" />

          {/* Golden ticket borders */}
          <div className="hidden lg:block absolute left-1/3 top-0 bottom-0 border-r-2 border-dashed border-gold-500/20" />

          {/* Promo Left Area: Main Badge Info */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-gold-500/15 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
              <Gift size={12} className="animate-pulse" />
              <span>Limited Time Deal</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              Promo Minggu Ini!
            </h3>
            
            <p className="font-serif text-lg sm:text-2xl text-gold-400 italic font-medium mt-2">
              &ldquo;Diskon 20% Khusus Pemesanan via WhatsApp&rdquo;
            </p>

            <p className="font-sans text-rempah-200 text-xs sm:text-sm mt-4 leading-relaxed max-w-xl">
              Nikmati keharuman kuah rempah dan keempukan daging Sego Gandul Mak Nyus dengan harga miring. Berlaku untuk semua paket porsi menu utama.
            </p>
          </div>

          {/* Promo Right Area: Interative Coupon Area */}
          <div className="bg-rempah-950/60 p-6 sm:p-8 rounded-2xl border border-gold-500/30 flex flex-col items-center justify-center text-center w-full lg:w-80 relative shadow-inner">
            
            <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-rempah-400 mb-2">
              Salin Kode Promo
            </span>

            {/* Interaction Button Copying code */}
            <div className="flex items-center space-x-2 bg-rempah-900 border border-gold-500/20 px-4 py-3 rounded-xl w-full justify-between mb-4 hover:border-gold-500/40 transition-colors">
              <span className="font-mono font-black text-xl text-gold-400 tracking-wider">
                {promoCode}
              </span>
              <button
                onClick={handleCopyCode}
                className="text-rempah-200 hover:text-gold-400 p-1 rounded-md transition-colors cursor-pointer"
                title="Salin Kode"
              >
                {copied ? <CheckCircle2 size={18} className="text-emerald-400" /> : <Copy size={18} />}
              </button>
            </div>

            {/* Notification when applied */}
            <span className="text-xs text-rempah-300 font-sans mb-5 leading-tight">
              {copied ? 'Kode terpasang & diskon diaktifkan!' : 'Simpan untuk potongan harga langsung'}
            </span>

            {/* Primary Action Button */}
            <button
              onClick={handleClaimPromo}
              className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-rempah-950 font-sans font-black text-sm py-3.5 px-6 rounded-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <ShoppingBag size={14} />
              <span>Klaim Sekarang</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
