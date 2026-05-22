/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, ExtraLauk, Testimonial, BenefitItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'gandul-original',
    name: 'Nasi Gandul Original',
    price: 28000,
    description: 'Nasi putih hangat disajikan di atas daun pisang berselimut siraman kuah gandul rempah melimpah dengan potongan daging sapi empuk khas Pati.',
    badge: 'Popular ⭐',
    category: 'utama',
    image: '/src/assets/images/regenerated_image_1779382541100.jpg', // Main appetizing photo we generated
  },
  {
    id: 'gandul-jeroan',
    name: 'Sego Gandul Jeroan',
    price: 26000,
    description: 'Pecinta jeroan merapat! Perpaduan kuah bumbu rempah legit dengan aneka jeroan sapi pilihan (babat, paru, usus) yang bersih dan empuk.',
    category: 'utama',
    image: '/src/assets/images/regenerated_image_1779384396469.jpg', // Upgraded realistic display photo
  },
  {
    id: 'gandul-komplit',
    name: 'Sego Gandul Komplit',
    price: 33000,
    description: 'Kombinasi sempurna petualangan kuliner Jawa! Irisan daging sapi empuk, jeroan komplit, setengah butir telur pindang legit, dan kerupuk.',
    badge: 'Best Seller 🔥',
    category: 'utama',
    image: '/src/assets/images/regenerated_image_1779382541100.jpg',
  },
  {
    id: 'gandul-super',
    name: 'Sego Gandul Super Mak Nyus',
    price: 38000,
    description: 'Porsi super melimpah bagi penikmat sejati! Porsi dobel daging sapi, jeroan melimpah, telur pindang utuh, kuah kental gurih, sate tempe basah, dan emping.',
    badge: 'Rekomendasi Chef 🌟',
    category: 'utama',
    image: '/src/assets/images/regenerated_image_1779384403090.jpg', // Upgraded premium platter photo
  }
];

export const EXTRA_LAUK: ExtraLauk[] = [
  { id: 'extra-telur-pindang', name: 'Telur Pindang Utuh', price: 6000 },
  { id: 'extra-paru', name: 'Paru Goreng Sapi', price: 8000 },
  { id: 'extra-babat', name: 'Babat Bacem Rempah', price: 7000 },
  { id: 'extra-tempe', name: 'Tempe Goreng Bacem', price: 4000 },
  { id: 'extra-kerupuk', name: 'Kerupuk Udang Ekstra', price: 3000 },
  { id: 'extra-kuah', name: 'Ekstra Kuah Rempah', price: 2000 }
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'rempah-pilihan',
    title: 'Rempah Pilihan Khas Jawa',
    description: 'Kami menggunakan lebih dari 15 macam rempah-rempah tradisional khas Jawa asli pilihan yang diracik segar secara manual setiap pagi hari.',
    iconName: 'Sparkles'
  },
  {
    id: 'daging-empuk',
    title: 'Daging Sapi Empuk & Gurih',
    description: 'Hanya menggunakan bagian daging sapi berkualitas, dimasak lambat (slow-cooked) berjam-jam hingga seratnya sangat lembut dan bumbu meresap sempurna.',
    iconName: 'FlameKindling'
  },
  {
    id: 'kuah-kaya-rasa',
    title: 'Kuah Kaya Rasa, Bikin Nagih',
    description: 'Kuah gandul gurih bersantan kelapa murni, dipadu dengan gula jawa asli dan kaldu sapi pekat, menghasilkan ketebalan cita rasa manis-gurih legendaris.',
    iconName: 'ChefHat'
  },
  {
    id: 'resep-asli-pati',
    title: 'Resep Tradisional Asli Pati',
    description: 'Resep orisinal warisan keluarga turun-temurun dari Pati, Jawa Tengah. Cita rasanya dijamin 100% otentik sama dengan aslinya di kampung halaman.',
    iconName: 'Compass'
  },
  {
    id: 'layanan-lengkap',
    title: 'Tersedia Dine In, Take Away, & Delivery',
    description: 'Nikmati kehangatan langsung di warung berarsitektur joglo kami, bawa pulang dengan kemasan daun pisang higienis, atau pesan online via delivery.',
    iconName: 'ShoppingBag'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'H. Triyono Wibowo',
    role: 'Pecinta Kuliner Jawa (Asal Pati)',
    comment: 'Luar biasa! Kuahnya pekat manis-gurihnya pas banget, daging sapinya super empuk digigit langsung prul. Serasa makan langsung di warung tenda legendaris Pati tempo dulu.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: 'testi-2',
    name: 'Amanda Dian Ayu',
    role: 'Food Blogger & Traveler',
    comment: 'Pesan antar via WhatsApp respons cepat sekali, porsinya pas dan waktu dibuka aroma daun pisangnya masih harum semerbak! Rasa kuah rempahnya sangat kaya dan tebal. Recommended!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: 'testi-3',
    name: 'Rian Prasetyo',
    role: 'Karyawan Swasta',
    comment: 'Warung andalan kalau lagi kangen masakan ibu di kampung. Harganya terjangkau dibanding rasanya yang sangat premium. Tempe bacem dan sambalnya juga juara!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  }
];
