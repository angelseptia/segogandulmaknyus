/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  badge?: string;
  category: 'utama' | 'tambahan';
  image: string;
}

export interface ExtraLauk {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  id: string; // combination of menuId and extra ids to unique-ify
  menuItem: MenuItem;
  quantity: number;
  selectedExtras: ExtraLauk[];
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
