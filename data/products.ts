import type { Product } from "@tokoqu/shared/types";

/**
 * Catalog data. Interns/owners edit this list to manage the storefront.
 * `image` is an optional URL — when empty the card shows a category-icon tile.
 * Demo photos come from Unsplash; swap them for the client's own product shots.
 */
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`;

export const products: Product[] = [
  {
    id: "f1",
    name: "Potong Rambut Reguler",
    description: "Potong rambut standar dengan hasil rapi dan presisi.",
    price: 15000,
    category: "Layanan",
    image: img("photo-1599351431202-1e0f0137899a"),
    available: true,
  },
  {
    id: "f2",
    name: "Potong Rambut Premium",
    description:
      "Potong rambut detail termasuk styling, pijat ringan, dan pomade.",
    price: 25000,
    category: "Layanan",
    image: img("photo-1585747860715-2ba37e788b70"),
    available: true,
  },
  {
    id: "f3",
    name: "Potong Rambut Anak",
    description: "Layanan potong rambut khusus anak, nyaman dan sabar.",
    price: 12000,
    category: "Layanan",
    image: img("photo-1622286342621-4bd786c2447c"),
    available: true,
  },
  {
    id: "f4",
    name: "Cukur Jenggot & Kumis",
    description:
      "Rapikan jenggot dan kumis untuk tampilan maskulin yang bersih.",
    price: 10000,
    category: "Layanan",
    image: img("photo-1503951914875-452162b0f3f1"),
    available: true,
  },
  {
    id: "f5",
    name: "Keramas",
    description: "Pencucian rambut menyeluruh sebelum atau sesudah potong.",
    price: 5000,
    category: "Layanan",
    image: "",
    available: true,
  },
  {
    id: "f6",
    name: "Hair Styling",
    description: "Penataan rambut dengan produk premium sesuai bentuk wajah.",
    price: 10000,
    category: "Layanan",
    image: "",
    available: true,
  },
  {
    id: "f7",
    name: "Creambath Rambut",
    description: "Perawatan rambut dengan pijatan relaksasi kepala.",
    price: 30000,
    category: "Layanan",
    image: img("photo-1560869713-7d0a29430803"),
    available: true,
  },
  {
    id: "f8",
    name: "Paket Grooming Lengkap",
    description:
      "Potong, keramas, cukur jenggot, dan creambath. Tampil maksimal.",
    price: 40000,
    category: "Layanan",
    image: img("photo-1621605815971-fbc98d665033"),
    available: true,
  },
  {
    id: "f9",
    name: "Pomade Water Based",
    description: "Pomade premium yang mudah dibilas. Hold kuat sepanjang hari.",
    price: 45000,
    category: "Produk",
    image: img("photo-1597354984706-fac992d9306f"),
    available: true,
  },
  {
    id: "f10",
    name: "Hair Tonic",
    description: "Menyegarkan kulit kepala dan mencegah rambut rontok.",
    price: 35000,
    category: "Produk",
    image: img("photo-1608248543803-ba4f8c70ae0b"),
    available: true,
  },
];
