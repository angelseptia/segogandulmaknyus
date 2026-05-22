/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Instagram, CheckCircle2, MessageCircle, ExternalLink } from 'lucide-react';

export default function ContactSection() {
  const socialInfo = [
    {
      id: 'addr-1',
      title: 'Lokasi Warung Utama',
      value: 'Jl. Pemuda No. 45, Pati, Jawa Tengah',
      subValue: 'Dekat Alun-Alun Kota Pati',
      icon: <MapPin size={22} className="text-gold-500" />
    },
    {
      id: 'wa-1',
      title: 'WhatsApp Order Mandiri',
      value: '0812-3456-7890',
      subValue: 'Respon Cepat Jam Kerja (08:00 - 21:00)',
      icon: <Phone size={22} className="text-emerald-500" />
    },
    {
      id: 'ig-1',
      title: 'Instagram Resmi',
      value: '@SegoGandulMakNyus',
      subValue: 'Ikuti Promo Menarik Setiap Bulannya',
      icon: <Instagram size={22} className="text-pink-500" />
    }
  ];

  const deliveryPartners = [
    {
      name: 'GoFood',
      color: 'hover:bg-emerald-50',
      borderColor: 'border-emerald-200/50',
      textColor: 'text-emerald-600',
      badgeColor: 'bg-emerald-500/10'
    },
    {
      name: 'GrabFood',
      color: 'hover:bg-green-50',
      borderColor: 'border-green-200/50',
      textColor: 'text-green-600',
      badgeColor: 'bg-green-500/10'
    },
    {
      name: 'ShopeeFood',
      color: 'hover:bg-orange-50',
      borderColor: 'border-orange-200/50',
      textColor: 'text-orange-600',
      badgeColor: 'bg-orange-500/10'
    }
  ];

  return (
    <section id="contact-section" className="py-20 bg-white relative">
      <div className="absolute inset-0 bg-batik-grid opacity-[0.02] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Grid layout splitting Contact info & Partner Apps info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Details Left Block */}
          <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-rempah-950 bg-gold-100/60 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-rempah-200">
                Hubungi Kami
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-rempah-950 mt-1 leading-tight">
                Mau Langsung Makan?
              </h2>
              <p className="font-sans text-rempah-700 text-sm sm:text-base mt-2.5 max-w-lg">
                Silahkan hubungi kontak resmi kami di bawah ini atau kunjungi langsung kedai kami yang bersih, nyaman, dan sejuk di Pati.
              </p>
            </div>

            {/* List details */}
            <div className="space-y-6 my-6">
              {socialInfo.map((info) => (
                <div
                  key={info.id}
                  className="flex items-start space-x-4 bg-rempah-50/50 p-4 rounded-2xl border border-rempah-100 hover:border-gold-500/30 transition-all cursor-pointer group"
                >
                  <div className="bg-white p-3 rounded-xl border border-rempah-100 shadow-sm group-hover:scale-105 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-rempah-950 text-sm leading-tight">
                      {info.title}
                    </h4>
                    <span className="text-sm font-sans font-extrabold text-rempah-950 block mt-1 tracking-wide">
                      {info.value}
                    </span>
                    <span className="text-xs text-rempah-400 block mt-0.5">
                      {info.subValue}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct action message bubble */}
            <div className="bg-emerald-950 text-white p-6 rounded-3xl border border-emerald-500/20 relative shadow-lg overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-800/20 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-serif font-bold text-gold-400 text-lg">Konsultasi Acara / Katering</h4>
                  <p className="font-sans text-xs text-rempah-105 mt-1">
                    Kami menerima pesanan partai besar (katering) untuk khitanan, pernikahan, arisan keluarga, syukuran, dan ulang tahun.
                  </p>
                </div>
                <button
                  onClick={() => window.open('https://wa.me/6281234567890', '_blank')}
                  className="flex-shrink-0 bg-emerald-550 hover:bg-emerald-600 border border-emerald-400 text-white p-3 rounded-2xl shadow-md transition-colors cursor-pointer"
                  title="Hubungi Katering"
                >
                  <MessageCircle size={20} className="fill-current" />
                </button>
              </div>
            </div>
          </div>

          {/* Delivery App Rights Block */}
          <div className="lg:col-span-6 bg-parchment p-8 sm:p-10 rounded-4xl border border-gold-500/10 shadow-sm flex flex-col justify-between relative overflow-hidden">
            {/* Subtle Batik Grid Overlay */}
            <div className="absolute inset-0 bg-batik-grid opacity-[0.03] pointer-events-none" />

            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-rempah-950 bg-white px-3 py-1.5 rounded-full inline-block mb-3 border border-rempah-100 font-sans shadow-xs">
                Pesan Melalui Aplikasi Online
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-rempah-950 mt-1 leading-tight">
                Tersedia di Platform Pengantaran Favorit Anda
              </h3>
              <p className="font-sans text-rempah-700 text-sm mt-3 leading-relaxed">
                Malas keluar rumah karena panas atau sibuk kerja? Jangan kuatir, keriangan kuah rempah Sego Gandul Mak Nyus dapat Anda pesan langsung di ponsel melalui mitra pengantaran online kami:
              </p>

              {/* Badges partners app indicators */}
              <div className="space-y-4 mt-8">
                {deliveryPartners.map((partner) => (
                  <div
                    key={partner.name}
                    className={`bg-white border border-rempah-100 rounded-2xl p-4.5 flex items-center justify-between transition-all cursor-pointer ${partner.color}`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2.5 rounded-full ${partner.badgeColor}`}>
                        <CheckCircle2 size={16} className={partner.textColor} />
                      </div>
                      <div>
                        <span className="font-sans font-extrabold text-rempah-950 text-sm sm:text-base">
                          {partner.name}
                        </span>
                        <span className="text-xs text-rempah-400 block mt-0.5">
                          Tulis di pencarian: “Sego Gandul Mak Nyus”
                        </span>
                      </div>
                    </div>
                    <span className="font-sans text-xs font-bold text-rempah-500 flex items-center space-x-1 hover:text-gold-600">
                      <span>Buka App</span>
                      <ExternalLink size={12} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quality Promise */}
            <div className="mt-8 pt-6 border-t border-rempah-200 text-center relative z-10">
              <span className="font-serif italic text-rempah-600 text-sm inline-block">
                Sego Gandul dibungkus rapi dengan kertas dilapisi daun pisang segar untuk menjaga keaslian temperatur & aromanya tetap prima!
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
