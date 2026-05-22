/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS, EXTRA_LAUK } from '../data';
import { MenuItem, ExtraLauk, CartItem } from '../types';
import { ShoppingBag, ChevronRight, Check, Trash2, Heart, MessageCircle } from 'lucide-react';

interface OrderDrawerOrSectionProps {
  selectedItem: MenuItem | null;
  onAddToCart: (item: CartItem) => void;
  promoCodeApplied: boolean;
  onApplyPromoCode: (code: string) => void;
}

export default function OrderDrawerOrSection({
  selectedItem,
  onAddToCart,
  promoCodeApplied,
  onApplyPromoCode,
}: OrderDrawerOrSectionProps) {
  // Configured default state variables
  const [activeMenu, setActiveMenu] = useState<MenuItem>(MENU_ITEMS[0]);
  const [selectedExtras, setSelectedExtras] = useState<ExtraLauk[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  
  // Checkout detail variables
  const [name, setName] = useState('');
  const [dineType, setDineType] = useState<'dine-in' | 'take-away' | 'delivery'>('dine-in');
  const [tableNumber, setTableNumber] = useState('');
  const [address, setAddress] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [orderCompleted, setOrderCompleted] = useState(false);

  // Sync selected item from external click
  useEffect(() => {
    if (selectedItem) {
      setActiveMenu(selectedItem);
      // Optional: scroll instantly into view safely
      const element = document.getElementById('order-builder-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [selectedItem]);

  // Helper inside to format Currency to Indonesia Rupiah
  const formatRupiah = (num: number) => {
    return 'Rp ' + num.toLocaleString('id-ID');
  };

  const handleToggleExtra = (extra: ExtraLauk) => {
    if (selectedExtras.some((item) => item.id === extra.id)) {
      setSelectedExtras(selectedExtras.filter((item) => item.id !== extra.id));
    } else {
      setSelectedExtras([...selectedExtras, extra]);
    }
  };

  // Computations
  const basePrice = activeMenu.price * quantity;
  const extrasPrice = selectedExtras.reduce((sum, item) => sum + item.price, 0) * quantity;
  const subtotal = basePrice + extrasPrice;
  const discountAmount = promoCodeApplied ? subtotal * 0.2 : 0;
  const finalTotal = subtotal - discountAmount;

  const handleApplyLocalCode = () => {
    if (couponCode.toUpperCase() === 'GANDUL20') {
      onApplyPromoCode('GANDUL20');
    } else {
      alert('Kode promo tidak valid!');
    }
  };

  const handleAddPlateToCart = () => {
    const newItem: CartItem = {
      id: `${activeMenu.id}-${selectedExtras.map((e) => e.id).sort().join('-')}-${notes}`,
      menuItem: activeMenu,
      quantity,
      selectedExtras,
      notes: notes.trim()
    };
    onAddToCart(newItem);
    
    // Success feedback and reset selections
    setOrderCompleted(true);
    setTimeout(() => {
      setOrderCompleted(false);
      setSelectedExtras([]);
      setQuantity(1);
      setNotes('');
    }, 2500);
  };

  // Direct checkout WhatsApp action
  const handleCheckoutViaWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Mohon isi nama pemesan terlebih dahulu.');
      return;
    }
    if (dineType === 'dine-in' && !tableNumber.trim()) {
      alert('Mohon isi nomor meja makan Anda.');
      return;
    }
    if (dineType === 'delivery' && !address.trim()) {
      alert('Mohon isi alamat pengiriman lengkap.');
      return;
    }

    // Compile message text format
    let typeMessage = '';
    if (dineType === 'dine-in') {
      typeMessage = `🍽️ Makan di Tempat (Meja: ${tableNumber})`;
    } else if (dineType === 'take-away') {
      typeMessage = `🥡 Bawa Pulang (Take Away - Daun Pisang)`;
    } else {
      typeMessage = `🛵 Antar ke Rumah (Delivery)\n📍 Alamat: ${address}`;
    }

    const extrasText = selectedExtras.length > 0 
      ? `\n   + Tambahan: ${selectedExtras.map(e => e.name).join(', ')}` 
      : '';

    const messageText = `Halo Sego Gandul Mak Nyus! 🍛

Saya ingin memesan hidangan legendaris hangat:
---------------------------------------------
👩‍💻 Nama Pemesan: ${name}
${typeMessage}

📋 Rincian Pesanan:
- ${quantity}x ${activeMenu.name} (${formatRupiah(activeMenu.price)}) ${extrasText}
${notes ? `   * Catatan: "${notes}"` : ''}

💵 Biaya:
- Subtotal: ${formatRupiah(subtotal)}
${promoCodeApplied ? `- Diskon Promo 20%: -${formatRupiah(discountAmount)}` : ''}
==============================
⚠️ Total Tagihan: ${formatRupiah(finalTotal)}

Terima kasih, mohon diproses ya Mak! 🙏`;

    // WhatsApp API URL construction
    const encodedText = encodeURIComponent(messageText);
    const phoneNumber = '6281234567890'; // official WhatsApp listed
    const waUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedText}`;
    
    window.open(waUrl, '_blank');
  };

  return (
    <section id="order-builder-section" className="py-20 bg-parchment relative">
      <div className="absolute inset-0 bg-batik-grid opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-rempah-900 bg-gold-100/60 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-rempah-200"
          >
            Piring Kustom Interaktif
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-rempah-950 mt-1"
          >
            Sajikan Sego Gandul Kustom Anda
          </motion.h2>
          <div className="w-16 h-1 bg-gold-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-rempah-700 mt-4 text-base sm:text-lg">
            Gunakan simulator sajian kami untuk menyusun piring kustom Anda. Tambahkan aneka lauk tradisional legendaris lalu pesan instan via WhatsApp!
          </p>
        </div>

        {/* Builder Container layout splitting Left Selection & Right Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Choices Block */}
          <div className="lg:col-span-7 space-y-8 bg-white p-6 sm:p-8 rounded-3xl border border-rempah-100 shadow-sm">
            
            {/* Step 1: Base Portions */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="bg-rempah-900 text-white font-sans font-bold text-sm w-6 h-6 rounded-full flex items-center justify-center">1</span>
                <span className="font-sans font-extrabold text-base text-rempah-950 uppercase tracking-wider">Pilih Jenis Sego Gandul</span>
              </div>
              
              {/* Radio Grid selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MENU_ITEMS.map((item) => {
                  const isActive = activeMenu.id === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setActiveMenu(item)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center space-x-3.5 relative ${
                        isActive
                          ? 'border-gold-500 bg-gold-100/10 shadow-sm'
                          : 'border-rempah-100 hover:border-rempah-300'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isActive ? 'border-gold-600 bg-gold-500' : 'border-neutral-300'
                      }`}>
                        {isActive && <Check size={10} className="text-rempah-950 stroke-[4]" />}
                      </div>
                      <div>
                        <span className="font-sans font-bold text-sm text-rempah-950 block">{item.name}</span>
                        <span className="font-mono text-xs font-bold text-rempah-500">{formatRupiah(item.price)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Extras customizations */}
            <div className="space-y-4 pt-4 border-t border-rempah-100">
              <div className="flex items-center space-x-2">
                <span className="bg-rempah-900 text-white font-sans font-bold text-sm w-6 h-6 rounded-full flex items-center justify-center">2</span>
                <span className="font-sans font-extrabold text-base text-rempah-950 uppercase tracking-wider">Lauk Tambahan (Kustomisasi Bebas)</span>
              </div>
              <p className="text-xs text-rempah-500">Anda dapat memilih lebih dari satu lauk tambahan sesuka Anda</p>
              
              {/* Extras Checker Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {EXTRA_LAUK.map((extra) => {
                  const isChecked = selectedExtras.some((item) => item.id === extra.id);
                  return (
                    <div
                      key={extra.id}
                      onClick={() => handleToggleExtra(extra)}
                      className={`p-3 rounded-xl border-2 transition-all cursor-pointer text-center relative flex flex-col justify-between h-20 ${
                        isChecked
                          ? 'border-gold-500 bg-gold-500/5'
                          : 'border-rempah-100 hover:border-rempah-200'
                      }`}
                    >
                      <span className="font-sans font-semibold text-[11px] sm:text-xs text-rempah-950 block leading-tight">
                        {extra.name}
                      </span>
                      <span className="font-mono text-xs font-bold text-gold-600 block">
                        +{formatRupiah(extra.price).replace('Rp', '').trim()}
                      </span>
                      {isChecked && (
                        <div className="absolute top-1 right-1 bg-gold-500 rounded-full p-0.5">
                          <Check size={8} className="text-rempah-950 stroke-[4]" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Logistics details & customer settings */}
            <form onSubmit={handleCheckoutViaWhatsApp} className="space-y-4 pt-4 border-t border-rempah-100">
              <div className="flex items-center space-x-2">
                <span className="bg-rempah-900 text-white font-sans font-bold text-sm w-6 h-6 rounded-full flex items-center justify-center">3</span>
                <span className="font-sans font-extrabold text-base text-rempah-950 uppercase tracking-wider">Data Pengiriman & Metode</span>
              </div>

              {/* Service tabs selection list */}
              <div className="flex bg-rempah-100 p-1.5 rounded-2xl gap-2 border border-rempah-200">
                {(['dine-in', 'take-away', 'delivery'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setDineType(type)}
                    className={`flex-1 font-sans font-bold text-xs py-3 rounded-xl transition-all cursor-pointer text-center capitalize ${
                      dineType === type
                        ? 'bg-white text-rempah-950 shadow-xs'
                        : 'text-rempah-500 hover:text-rempah-800'
                    }`}
                  >
                    {type.replace('-', ' ')}
                  </button>
                ))}
              </div>

              {/* Inputs block based on Dining method selected */}
              <div className="grid grid-cols-1 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-bold text-rempah-900 uppercase tracking-wider font-sans mb-1.5">
                    Nama Pemesan *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Budi Santoso"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-rempah-50 border border-rempah-200 rounded-xl px-4 py-3 text-sm text-rempah-900 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all font-sans"
                  />
                </div>

                {dineType === 'dine-in' && (
                  <div>
                    <label className="block text-xs font-bold text-rempah-900 uppercase tracking-wider font-sans mb-1.5">
                      Nomor Meja Anda *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Meja 08"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="w-full bg-rempah-50 border border-rempah-200 rounded-xl px-4 py-3 text-sm text-rempah-900 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all font-sans"
                    />
                  </div>
                )}

                {dineType === 'delivery' && (
                  <div>
                    <label className="block text-xs font-bold text-rempah-900 uppercase tracking-wider font-sans mb-1.5">
                      Alamat Pengantaran Lengkap *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Tulis alamat jalan, nomor rumah, RT/RW, kelurahan..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-rempah-50 border border-rempah-200 rounded-xl px-4 py-3 text-sm text-rempah-900 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all font-sans"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-rempah-900 uppercase tracking-wider font-sans mb-1.5">
                    Catatan Masakan (Opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Kuah dipisah, tambah bawang goreng, pedas"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-rempah-50 border border-rempah-200 rounded-xl px-4 py-3 text-sm text-rempah-900 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all font-sans"
                  />
                </div>
              </div>
            </form>
          </div>

          {/* Right Column: Visualized Plate Plate Summary / Pricing */}
          <div className="lg:col-span-5 space-y-6 sticky top-24">
            
            {/* Visual plate block */}
            <div className="bg-rempah-900 rounded-3xl p-6 border-2 border-gold-500/40 shadow-xl text-white overflow-hidden relative">
              <div className="absolute inset-0 bg-batik-grid opacity-[0.04]" />
              
              {/* Outer soft vignette gradient */}
              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-rempah-950 via-rempah-950/20 to-transparent pointer-events-none" />

              <h3 className="font-serif text-lg font-bold text-gold-400 border-b border-rempah-800 pb-3 mb-4 text-center">
                Visual Sajian Piring Anda
              </h3>

              {/* Stack Plate Visualizer */}
              <div className="flex flex-col items-center justify-center my-6 relative min-h-48">
                {/* Banana leaf background base shape circle */}
                <div className="w-44 h-44 bg-emerald-800/80 rounded-full border-4 border-emerald-950 shadow-inner flex items-center justify-center relative transform hover:scale-105 transition-transform duration-300">
                  
                  {/* Subtle leaf ribs representation */}
                  <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/20 rounded-full" />
                  
                  {/* Rice centerpiece */}
                  <div className="w-24 h-24 bg-white/95 rounded-full shadow-lg flex flex-col items-center justify-center text-center p-2 relative">
                    <span className="font-sans text-[10px] font-black text-rempah-950 uppercase select-none tracking-wide">
                      Nasi Putih
                    </span>
                    <span className="font-serif text-[9px] text-rempah-900">Hangat</span>
                  </div>

                  {/* Sliced beef indicators */}
                  <div className="absolute top-2 left-6 bg-amber-800 text-white rounded-full px-2 py-0.5 text-[8px] font-bold shadow-md">
                    Daging Sapi
                  </div>

                  {/* Floating items indicators */}
                  {selectedExtras.map((extra, idx) => {
                    const positions = [
                      'absolute -top-1 -right-3',
                      'absolute -bottom-2 -left-2',
                      'absolute -bottom-2 -right-3',
                      'absolute -left-4 top-12',
                      'absolute -right-4 top-12',
                      'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
                    ];
                    return (
                      <div
                        key={extra.id}
                        className={`${positions[idx % positions.length]} bg-gold-500 text-rempah-950 rounded-full px-2 py-0.5 text-[8.5px] font-black tracking-wide shadow-md`}
                      >
                        +{extra.name.replace('Sapi', '').replace('Bacem', '').trim()}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Pricing lists details */}
              <div className="space-y-3.5 border-t border-rempah-850 pt-4 font-sans text-sm text-rempah-100">
                <div className="flex items-center justify-between">
                  <span className="text-rempah-300">Paket Utama ({quantity}x)</span>
                  <span className="font-mono">{formatRupiah(basePrice)}</span>
                </div>

                {selectedExtras.length > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-rempah-300">Lauk Tambahan (x{quantity})</span>
                    <span className="font-mono">+{formatRupiah(extrasPrice)}</span>
                  </div>
                )}

                {/* Promo Code input in the billing details */}
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="Kode Kupon Promo"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 bg-rempah-950 text-white border border-rempah-850 rounded-xl px-3.5 py-2 text-xs focus:outline-none placeholder:text-rempah-600 font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleApplyLocalCode}
                    className="bg-gold-500 hover:bg-gold-400 text-rempah-950 font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
                  >
                    Terapkan
                  </button>
                </div>

                {promoCodeApplied && (
                  <div className="flex items-center justify-between text-emerald-400 bg-emerald-900/20 p-2.5 rounded-xl border border-emerald-500/20 text-xs">
                    <span className="font-semibold">Potongan Diskon Promo (20%)</span>
                    <span className="font-mono font-bold">-{formatRupiah(discountAmount)}</span>
                  </div>
                )}

                <div className="flex items-end justify-between border-t border-rempah-800 pt-4">
                  <div>
                    <span className="text-xs uppercase font-bold text-rempah-400 tracking-wider block">Total Pembayaran</span>
                    <span className="font-serif italic text-xs text-gold-400">Belum termasuk ongkir jika delivery</span>
                  </div>
                  <span className="font-mono text-2xl font-black text-gold-400">
                    {formatRupiah(finalTotal)}
                  </span>
                </div>
              </div>

              {/* Quantity selector inside Plate summary */}
              <div className="flex items-center justify-between bg-rempah-950/80 p-3.5 border border-rempah-800 rounded-2xl mt-5">
                <span className="text-xs text-rempah-200 font-sans font-bold uppercase">Jumlah Porsi</span>
                <div className="flex items-center space-x-3 text-sm">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-full border border-rempah-800 flex items-center justify-center font-bold text-white hover:bg-rempah-800 transition-all cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-sans font-extrabold text-white text-base w-6 text-center">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-full border border-rempah-800 flex items-center justify-center font-bold text-white hover:bg-rempah-800 transition-all cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Primary Dual Actions Block */}
              <div className="grid grid-cols-1 gap-3.5 mt-6">
                
                {/* Instant Order WhatsApp Checkout Trigger */}
                <button
                  type="submit"
                  onClick={handleCheckoutViaWhatsApp}
                  className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-sans font-black text-base py-4 px-6 rounded-2xl shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2 cursor-pointer border border-emerald-400/20"
                >
                  <MessageCircle size={18} className="fill-current animate-pulse" />
                  <span>Kirim Pesanan Sekarang (WA)</span>
                </button>

                {/* Optional basket saving functionality */}
                <button
                  type="button"
                  onClick={handleAddPlateToCart}
                  className="w-full bg-rempah-800 hover:bg-rempah-700 text-rempah-100 font-sans font-bold text-sm py-3.5 px-6 rounded-2xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer border border-rempah-700/50"
                >
                  <ShoppingBag size={14} className="text-gold-400" />
                  <span>Masukkan ke Keranjang Belanja</span>
                </button>

              </div>
            </div>

            {/* Success Animation Feedback Overlay */}
            <AnimatePresence>
              {orderCompleted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-emerald-950 text-emerald-400 p-4 rounded-2xl border border-emerald-500/20 flex items-center space-x-2.5 shadow-md justify-center text-sm font-sans"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span>Sajian berhasil ditambahkan ke keranjang belanja Anda!</span>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  );
}
