"use client";

import ProductCard from "@/components/ProductCard";

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID").format(n);
}

/* ===== MOCK — nanti ganti Supabase ===== */

const products = [
  // INTERIOR
  {
    id: "i1",
    name: "Kitchen Set Premium",
    image: "/cat-interior.png",
    size: "per meter",
    price: 3500000,
    originalPrice: 4200000,
    discount: 17,
    voucher: 5,
    category: "Interior",
  },
  {
    id: "i2",
    name: "Wardrobe Sliding",
    image: "/cat-interior.png",
    size: "per meter",
    price: 2750000,
    originalPrice: 3200000,
    discount: 14,
    voucher: 5,
    category: "Interior",
  },

  // EXTERIOR
  {
    id: "e1",
    name: "Canopy Minimalis",
    image: "/cat-exterior.png",
    size: "per m²",
    price: 850000,
    originalPrice: 990000,
    discount: 14,
    voucher: 3,
    category: "Exterior",
  },
  {
    id: "e2",
    name: "Pintu Aluminium",
    image: "/cat-exterior.png",
    size: "per unit",
    price: 2100000,
    originalPrice: 2500000,
    discount: 16,
    voucher: 4,
    category: "Exterior",
  },

  // RENOVASI (paket)
  {
    id: "r1",
    name: "Renovasi Dapur Premium",
    image: "/cat-renovasi.png",
    size: "paket",
    price: 18500000,
    originalPrice: 21000000,
    discount: 12,
    voucher: 10,
    category: "Renovasi",
  },
  {
    id: "r2",
    name: "Renovasi Kamar Tidur",
    image: "/cat-renovasi.png",
    size: "paket",
    price: 14500000,
    originalPrice: 16500000,
    discount: 12,
    voucher: 8,
    category: "Renovasi",
  },
];

export default function RecommendedProductsSection() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* ===== HEADER ===== */}
        <div className="mb-10 sm:mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-widest text-blue-700 uppercase mb-3">
              Pilihan Terbaik
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              Rekomendasi Produk & Paket
            </h2>

            <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              Produk interior, exterior, dan paket renovasi terpopuler dengan
              standar material pilihan dan kualitas pengerjaan profesional.
            </p>
          </div>

          {/* trust badges */}
          <div className="flex flex-wrap gap-2 text-xs font-medium">
            <div className="px-3 py-1 rounded-full bg-gray-100 text-gray-700">
              Terlaris
            </div>
            <div className="px-3 py-1 rounded-full bg-gray-100 text-gray-700">
              Harga Transparan
            </div>
            <div className="px-3 py-1 rounded-full bg-gray-100 text-gray-700">
              Bisa Custom
            </div>
          </div>

        </div>

        {/* ===== GRID ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {products.map((p) => (
            <div key={p.id} className="relative">

              {/* category badge */}
              <div className="absolute z-10 top-3 left-3">
                <div className="bg-white/95 backdrop-blur border border-gray-200 text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm">
                  {p.category}
                </div>
              </div>

              <ProductCard
                name={p.name}
                image={p.image}
                price={p.price}
                originalPrice={p.originalPrice}
                discount={p.discount}
                voucher={p.voucher}
                size={p.size}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
