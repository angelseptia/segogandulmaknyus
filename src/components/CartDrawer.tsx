/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  promoCodeApplied: boolean;
  onApplyPromoCode: (code: string) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  promoCodeApplied,
  onApplyPromoCode,
}: CartDrawerProps) {
  const [coupon, setCoupon] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [orderMethod, setOrderMethod] = useState<'dine-in' | 'take-away' | 'delivery'>('dine-in');
  const [tableNo, setTableNo] = useState('');
  const [custAddress, setCustAddress] = useState('');

  // Inside currency parser helper
  const formatRupiah = (num: number) => {
    return 'Rp ' + num.toLocaleString('id-ID');
  };

  // Calculations
  const calculateItemPrice = (item: CartItem) => {
    const base = item.menuItem.price;
    const extrasTotal = item.selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
    return (base + extrasTotal) * item.quantity;
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + calculateItemPrice(item), 0);
  };

  const subtotal = calculateSubtotal();
  const discount = promoCodeApplied ? subtotal * 0.2 : 0;
  const grandTotal = subtotal - discount;

  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === 'GANDUL20') {
      onApplyPromoCode('GANDUL20');
    } else {
      alert('Kode promo tidak valid!');
    }
  };

  // Compile batch checkout and trigger outer prompt
  const handleBatchWAOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    if (!customerName.trim()) {
      alert('Mohon isi nama Anda duli!');
      return;
    }
    if (orderMethod === 'dine-in' && !tableNo.trim()) {
      alert('Mohon isi nomor meja makannya.');
      return;
    }
    if (orderMethod === 'delivery' && !custAddress.trim()) {
      alert('Mohon isi alamat pengiriman.');
      return;
    }

    let serviceTypeStr = '';
    if (orderMethod === 'dine-in') {
      serviceTypeStr = `🍽️ Makan di Tempat (Meja: ${tableNo})`;
    } else if (orderMethod === 'take-away') {
      serviceTypeStr = `🥡 Bawa Pulang (Take Away - Daun Pisang)`;
    } else {
      serviceTypeStr = `🛵 Antar ke Rumah (Delivery)\n📍 Alamat: ${custAddress}`;
    }

    let orderRows = '';
    cartItems.forEach((item, index) => {
      const extrasSummary = item.selectedExtras.length > 0 
        ? `\n   + Tambahan: ${item.selectedExtras.map(e => e.name).join(', ')}` 
        : '';
      const itemNotes = item.notes ? `\n   * Catatan: "${item.notes}"` : '';
      orderRows += `${index + 1}. ${item.quantity}x ${item.menuItem.name} (${formatRupiah(item.menuItem.price)})${extrasSummary}${itemNotes}\n`;
    });

    const finalMessage = `Halo Sego Gandul Mak Nyus! 🍛

Saya ingin memesan paket hidangan dari Keranjang Belanja:
---------------------------------------------
👩‍💻 Nama Pemesan: ${customerName}
${serviceTypeStr}

📋 Rapat Pesanan Anda:
${orderRows}
💵 Ringkasan Biaya:
- Subtotal: ${formatRupiah(subtotal)}
${promoCodeApplied ? `- Diskon Kupon 20%: -${formatRupiah(discount)}` : ''}
==============================
⚠️ Total Tagihan: ${formatRupiah(grandTotal)}

Mohon segera diproses ya Mak! Terima Kasih ✨`;

    const encoded = encodeURIComponent(finalMessage);
    const waUrl = `https://api.whatsapp.com/send?phone=6281234567890&text=${encoded}`;
    window.open(waUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Blur Dark Backdrop overlay click closer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 transition-opacity"
          />

          {/* Sidedraw container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-screen w-full max-w-md bg-white z-50 shadow-2xl flex flex-col justify-between"
          >
            {/* Header sidebar drawer */}
            <div className="p-5 border-b border-rempah-100 flex items-center justify-between bg-rempah-950 text-white">
              <div className="flex items-center space-x-2">
                <ShoppingBag size={20} className="text-gold-400" />
                <h3 className="font-serif font-bold text-lg text-white">Keranjang Belanja</h3>
                <span className="bg-red-650 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {cartItems.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-rempah-300 hover:text-white p-1 rounded-full transition-colors cursor-pointer"
                aria-label="Tutup keranjang"
              >
                <X size={20} />
              </button>
            </div>

            {/* Middle Scrolling items area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {cartItems.length === 0 ? (
                <div className="text-center py-16 text-rempah-400 space-y-3 font-sans">
                  <div className="bg-rempah-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-rempah-300 border border-rempah-100 shadow-inner">
                    <ShoppingBag size={26} />
                  </div>
                  <h4 className="font-extrabold text-rempah-950 text-base">Keranjang Anda Kosong</h4>
                  <p className="text-xs text-rempah-400 max-w-xs mx-auto">
                    Pilihlah menu Sego Gandul terlezat dari daftar kami dan sesuaikan lauk pauk sesuka hati Anda.
                  </p>
                  <button
                    onClick={onClose}
                    className="bg-gold-500 hover:bg-gold-400 text-rempah-950 text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
                  >
                    Mulai Belanja
                  </button>
                </div>
              ) : (
                <>
                  {/* Items list */}
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-rempah-50/50 p-4 rounded-2xl border border-rempah-100 flex items-start justify-between gap-3 group relative hover:border-gold-500/20"
                      >
                        <div className="flex-1">
                          <h4 className="font-sans font-bold text-sm text-rempah-950 leading-tight">
                            {item.menuItem.name}
                          </h4>
                          {item.selectedExtras.length > 0 && (
                            <span className="text-[11px] text-rempah-500 block font-sans mt-1">
                              Lauk: {item.selectedExtras.map(e => e.name).join(', ')}
                            </span>
                          )}
                          {item.notes && (
                            <span className="text-[10px] text-amber-700 font-sans italic block mt-0.5">
                              &ldquo;{item.notes}&rdquo;
                            </span>
                          )}

                          <div className="flex items-center space-x-3.5 mt-3">
                            <div className="flex items-center space-x-2.5 bg-white border border-rempah-200 rounded-lg p-1">
                              <button
                                onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                className="w-5 h-5 rounded-md flex items-center justify-center bg-rempah-50 hover:bg-rempah-100 text-rempah-800 text-xs font-bold transition-all cursor-pointer"
                              >
                                <Minus size={10} />
                              </button>
                              <span className="font-mono text-xs font-bold text-rempah-950 w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="w-5 h-5 rounded-md flex items-center justify-center bg-rempah-50 hover:bg-rempah-100 text-rempah-800 text-xs font-bold transition-all cursor-pointer"
                              >
                                <Plus size={10} />
                              </button>
                            </div>
                            <span className="font-mono text-sm font-bold text-rempah-900 block pt-0.5">
                              {formatRupiah(calculateItemPrice(item))}
                            </span>
                          </div>
                        </div>

                        {/* Trash index button */}
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-rempah-400 hover:text-red-600 p-1 rounded-lg transition-colors cursor-pointer"
                          aria-label="Hapus item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Coupon activation widget */}
                  <div className="bg-rempah-100/50 p-4 rounded-2xl border border-rempah-200">
                    <span className="text-[11px] uppercase tracking-wider font-bold text-rempah-500 mb-1.5 block">Klaim Kode Promo</span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Contoh: GANDUL20"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        className="flex-1 bg-white border border-rempah-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-gold-500 font-mono text-rempah-950 focus:outline-none"
                      />
                      <button
                        onClick={handleApplyCoupon}
                        className="bg-rempah-950 hover:bg-rempah-900 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoCodeApplied && (
                      <span className="text-[11.5px] text-emerald-600 font-bold block mt-2 font-sans">
                        ✓ Voucher GANDUL20 aktif: Diskon 20% terpasang!
                      </span>
                    )}
                  </div>

                  {/* Customer Checkout Form block inside Cart drawer */}
                  <div className="space-y-3.5 pt-4 border-t border-rempah-100">
                    <span className="text-xs uppercase tracking-widest font-black text-rempah-950 block">Detail Pengiriman Pesanan</span>
                    
                    {/* Method buttons tag */}
                    <div className="flex bg-rempah-50 p-1 rounded-xl gap-1 border border-rempah-100 text-xs">
                      {(['dine-in', 'take-away', 'delivery'] as const).map((method) => (
                        <button
                          key={method}
                          onClick={() => setOrderMethod(method)}
                          className={`flex-1 font-bold py-2 rounded-lg text-center transition-all cursor-pointer capitalize ${
                            orderMethod === method
                              ? 'bg-white text-rempah-950 shadow-xs'
                              : 'text-rempah-400 hover:text-rempah-600'
                          }`}
                        >
                          {method.replace('-', ' ')}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-2.5">
                      <input
                        type="text"
                        required
                        placeholder="Nama Lengkap Anda *"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-rempah-50/50 border border-rempah-200 rounded-xl px-3 py-2.5 text-xs text-rempah-900 focus:outline-none focus:ring-1 focus:ring-gold-500 font-sans"
                      />

                      {orderMethod === 'dine-in' && (
                        <input
                          type="text"
                          required
                          placeholder="Nomor Meja Saji *"
                          value={tableNo}
                          onChange={(e) => setTableNo(e.target.value)}
                          className="w-full bg-rempah-50/50 border border-rempah-200 rounded-xl px-3 py-2.5 text-xs text-rempah-900 focus:outline-none focus:ring-1 focus:ring-gold-500 font-sans"
                        />
                      )}

                      {orderMethod === 'delivery' && (
                        <textarea
                          required
                          rows={2}
                          placeholder="Alamat Penerima Lengkap *"
                          value={custAddress}
                          onChange={(e) => setCustAddress(e.target.value)}
                          className="w-full bg-rempah-50/50 border border-rempah-200 rounded-xl px-3 py-2.5 text-xs text-rempah-900 focus:outline-none focus:ring-1 focus:ring-gold-500 font-sans"
                        />
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Bottom Total summary and CTA Checkout checkout */}
            {cartItems.length > 0 && (
              <div className="p-5 border-t border-rempah-100 bg-rempah-50/50 space-y-3.5">
                <div className="space-y-1.5 font-sans text-xs">
                  <div className="flex justify-between text-rempah-500">
                    <span>Subtotal</span>
                    <span className="font-mono">{formatRupiah(subtotal)}</span>
                  </div>
                  {promoCodeApplied && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>Diskon Voucher (20%)</span>
                      <span className="font-mono">-{formatRupiah(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-serif text-rempah-950 font-black pt-2 border-t border-rempah-200">
                    <span>Total Pembayaran</span>
                    <span className="font-mono text-gold-600 text-lg">{formatRupiah(grandTotal)}</span>
                  </div>
                </div>

                {/* Final consolidated Button */}
                <button
                  onClick={handleBatchWAOrder}
                  className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-450 hover:to-emerald-550 text-white font-sans font-extrabold text-sm py-4 px-5 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-1.5 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 border border-emerald-400/20"
                >
                  <MessageCircle size={16} className="fill-current animate-pulse" />
                  <span>Kirim Semua via WhatsApp</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
