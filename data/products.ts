import type { Product } from '@tokoqu/shared/types'

/**
 * Catalog data. Interns/owners edit this list to manage the storefront.
 * `image` is an optional URL — when empty the card shows a category-icon tile.
 * Demo photos come from Unsplash; swap them for the client's own product shots.
 */
const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`

export const products: Product[] = [
  {
    id: 'f1',
    name: 'Kaos Katun Premium',
    description: 'Cotton combed 30s, unisex. Adem dan nyaman untuk dipakai harian.',
    price: 95000,
    category: 'Atasan',
    image: img('photo-1521572163474-6864f9cf17ab'),
    available: true,
  },
  {
    id: 'f2',
    name: 'Kemeja Linen',
    description: 'Bahan linen adem dan ringan. Cocok untuk acara santai maupun semi formal.',
    price: 185000,
    category: 'Atasan',
    image: img('photo-1596755094514-f87e34085b2c'),
    available: true,
  },
  {
    id: 'f3',
    name: 'Sweater Rajut',
    description: 'Rajutan tebal yang hangat, jahitan rapi, tidak mudah melar.',
    price: 215000,
    category: 'Atasan',
    image: img('photo-1576566588028-4147f3842f27'),
    available: true,
  },
  {
    id: 'f4',
    name: 'Celana Chino',
    description: 'Potongan slim, bahan stretch yang nyaman bergerak.',
    price: 175000,
    category: 'Bawahan',
    image: img('photo-1473966968600-fa801b869a1a'),
    available: true,
  },
  {
    id: 'f5',
    name: 'Celana Jeans Denim',
    description: 'Denim premium, warna indigo klasik, awet dipakai bertahun-tahun.',
    price: 245000,
    category: 'Bawahan',
    image: img('photo-1542272604-787c3835535d'),
    available: false,
  },
  {
    id: 'f6',
    name: 'Topi Bucket',
    description: 'Bahan twill, nyaman dipakai, melindungi dari panas matahari.',
    price: 65000,
    category: 'Aksesoris',
    image: img('photo-1576871337622-98d48d1cf531'),
    available: true,
  },
  {
    id: 'f7',
    name: 'Jam Tangan Kasual',
    description: 'Desain minimalis, tali kulit asli, tahan air ringan.',
    price: 320000,
    category: 'Aksesoris',
    image: img('photo-1524805444758-089113d48a6d'),
    available: true,
  },
  {
    id: 'f8',
    name: 'Sneakers Putih',
    description: 'Sol empuk, ringan, cocok untuk aktivitas sehari-hari.',
    price: 350000,
    category: 'Sepatu',
    image: img('photo-1542291026-7eec264c27ff'),
    available: true,
  },
  {
    id: 'f9',
    name: 'Tote Bag Kanvas',
    description: 'Tebal, muat banyak, sablon eksklusif. Ramah lingkungan.',
    price: 75000,
    category: 'Tas',
    image: img('photo-1544816155-12df9643f363'),
    available: true,
  },
  {
    id: 'f10',
    name: 'Ransel Harian',
    description: 'Banyak sekat, ada slot laptop, bahan anti air.',
    price: 285000,
    category: 'Tas',
    image: img('photo-1553062407-98eeb64c6a62'),
    available: true,
  },
]
