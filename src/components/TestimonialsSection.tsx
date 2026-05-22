/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Star, Quote, Heart } from 'lucide-react';

export default function TestimonialsSection() {
  return (
    <section id="testimonial-section" className="py-20 bg-rempah-50 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-rempah-100 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-rempah-600 bg-rempah-100 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-rempah-200"
          >
            Review Jujur Pelanggan
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-rempah-950 mt-1"
          >
            Kata Mereka Yang Sudah Coba
          </motion.h2>
          <div className="w-16 h-1 bg-gold-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-rempah-700 mt-4 text-base sm:text-lg">
            Kepuasan cita rasa kuliner Jawa adalah kebahagiaan terbesar kami. Temukan pengalaman berkesan dari para pelanggan setia kami.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-rempah-100 shadow-sm relative group hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              {/* Back Quote watermark */}
              <div className="absolute top-6 right-6 text-gold-500/10 pointer-events-none group-hover:text-gold-500/15 transition-colors">
                <Quote size={56} className="fill-current" />
              </div>

              <div>
                {/* Visual Stars */}
                <div className="flex items-center space-x-1 mb-5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-gold-500 fill-gold-500" />
                  ))}
                  <span className="text-xs text-gold-600 font-bold ml-1.5">{testimonial.rating}.0</span>
                </div>

                {/* Actual review message */}
                <p className="font-sans text-rempah-700 text-sm sm:text-base leading-relaxed italic mb-6">
                  &ldquo;{testimonial.comment}&rdquo;
                </p>
              </div>

              {/* Reviewer Profile metadata */}
              <div className="flex items-center space-x-4 pt-4 border-t border-rempah-50 mt-auto">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border-2 border-gold-500/20"
                />
                <div>
                  <h4 className="font-sans font-bold text-rempah-950 text-sm leading-tight">
                    {testimonial.name}
                  </h4>
                  <span className="text-xs text-rempah-400 block mt-0.5">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Highlight Badge Summary */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-rempah-600 bg-white px-6 py-4 rounded-2xl border border-rempah-100 max-w-2xl mx-auto shadow-xs"
        >
          <span className="flex items-center space-x-1.5 font-sans font-bold">
            <Heart size={16} className="text-red-500 fill-red-500" />
            <span>4.9 / 5 Rating Google Business</span>
          </span>
          <span className="hidden sm:inline text-rempah-200">|</span>
          <span className="font-sans">1,000+ porsi terjual setiap minggunya</span>
        </motion.div>

      </div>
    </section>
  );
}
