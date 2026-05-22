/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { UtensilsCrossed, Heart, MessageCircle, Instagram } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (id: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-rempah-950 text-white relative border-t border-gold-600/20 overflow-hidden">
      {/* Decorative Batik Grid Base */}
      <div className="absolute inset-0 bg-batik-grid opacity-[0.02]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Footer Logo area */}
          <div className="md:col-span-5 space-y-4">
            <div 
              className="flex items-center space-x-2.5 cursor-pointer group"
              onClick={() => onScrollToSection('hero-section')}
            >
              <div className="bg-gold-500 text-rempah-950 p-2 rounded-full shadow-md">
                <UtensilsCrossed size={18} className="stroke-2 animate-spin-slow" />
              </div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white">
                Sego Gandul <span className="text-gold-500 font-sans italic text-sm sm:text-base font-semibold">Mak Nyus</span>
              </span>
            </div>

            <p className="font-sans text-rempah-350 text-sm max-w-sm leading-relaxed">
              Warung Sego Gandul khas Pati orisinal dengan resep tradisional luhur diwariskan turun-temurun sejak puluhan tahun silam.
            </p>

            <span className="font-serif text-gold-400 italic font-medium text-sm block">
              &ldquo;Makan Enak, Perut Kenyang, Hati Gembira&rdquo;
            </span>
          </div>

          {/* Quick anchor scroll area */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-sans font-extrabold text-xs uppercase tracking-widest text-rempah-400">
              Jelajahi Warung
            </h4>
            <div className="flex flex-col space-y-2.5 text-sm font-sans text-rempah-300">
              <button
                onClick={() => onScrollToSection('menu-section')}
                className="text-left hover:text-gold-400 transition-colors cursor-pointer"
              >
                Daftar Menu Favorit
              </button>
              <button
                onClick={() => onScrollToSection('about-section')}
                className="text-left hover:text-gold-400 transition-colors cursor-pointer"
              >
                Kenapa Sego Gandul
              </button>
              <button
                onClick={() => onScrollToSection('testimonial-section')}
                className="text-left hover:text-gold-400 transition-colors cursor-pointer"
              >
                Kata Para Pelanggan
              </button>
              <button
                onClick={() => onScrollToSection('order-builder-section')}
                className="text-left hover:text-gold-400 transition-colors cursor-pointer"
              >
                Piring Kustom Anda
              </button>
            </div>
          </div>

          {/* Business Hours element */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sans font-extrabold text-xs uppercase tracking-widest text-rempah-400">
              Jam Operasional & Pelayanan
            </h4>
            <div className="space-y-1.5 text-sm font-sans text-rempah-300">
              <p className="flex justify-between">
                <span>Senin - Kamis:</span>
                <span className="font-mono text-xs font-bold text-rempah-100">10:00 - 21:00 WIB</span>
              </p>
              <p className="flex justify-between">
                <span>Jumat:</span>
                <span className="font-mono text-xs font-bold text-rempah-100">13:00 - 22:00 WIB</span>
              </p>
              <p className="flex justify-between">
                <span>Sabtu - Minggu:</span>
                <span className="font-mono text-xs font-bold text-gold-400">09:00 - 22:00 WIB</span>
              </p>
              <span className="text-[11px] block text-rempah-500 font-sans italic mt-2.5">
                * Menerima pemesanan katering 3 hari sebelum acara berlangsung.
              </span>
            </div>
          </div>
        </div>

        {/* Outer bottom copyright credits */}
        <div className="border-t border-rempah-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-rempah-400">
          <p>© {currentYear} Sego Gandul Mak Nyus. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex items-center space-x-1">
            <span>Dibuat dengan rasa penuh cinta</span>
            <Heart size={10} className="text-red-500 fill-red-500" />
            <span>untuk Warisan Nusantara</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
