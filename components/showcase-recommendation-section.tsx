"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID").format(n);
}

/* ================= DATA ================= */

const renovasi = {
  title: "Program Renovasi Hunian",
  subtitle:
    "Upgrade dapur, kamar, dan area utama dengan sistem kerja terukur, material pilihan, dan tim berpengalaman.",
  price: 12500000,
  image: "/cat-renovasi.png",
  bullets: [
    "Survey & pengukuran lokasi",
    "RAB & timeline transparan",
    "Material standar premium",
    "Quality control finishing",
  ],
};

const products = [
  {
    id: 1,
    name: "Kitchen Set Custom",
    image: "/cat-interior.png",
    size: "per meter",
    price: 3500000,
    originalPrice: 4200000,
    discount: 17,
    voucher: 5,
  },
  {
    id: 2,
    name: "Lemari Sliding",
    image: "/cat-interior.png",
    size: "per meter",
    price: 2750000,
    originalPrice: 3200000,
    discount: 14,
    voucher: 5,
  },
  {
    id: 3,
    name: "Canopy Minimalis",
    image: "/cat-exterior.png",
    size: "per m²",
    price: 850000,
    originalPrice: 990000,
    discount: 14,
    voucher: 3,
  },
  {
    id: 4,
    name: "Pintu Aluminium",
    image: "/cat-exterior.png",
    size: "per unit",
    price: 2100000,
    originalPrice: 2500000,
    discount: 16,
    voucher: 4,
  },

  /* ===== TAMBAHAN ===== */

  {
    id: 5,
    name: "Backdrop TV Panel",
    image: "/cat-interior.png",
    size: "per meter",
    price: 2400000,
    originalPrice: 2900000,
    discount: 18,
    voucher: 5,
  },
  {
    id: 6,
    name: "Pager Besi Minimalis",
    image: "/cat-exterior.png",
    size: "per meter",
    price: 780000,
    originalPrice: 920000,
    discount: 15,
    voucher: 3,
  },
];


/* ================= COMPONENT ================= */

export default function ShowcaseRecommendationSection() {
  const [page, setPage] = useState(0);
  const [lock, setLock] = useState(false);
  const timer = useRef<NodeJS.Timeout | null>(null);

  /* cards per view responsive */
  const perView = useMemo(() => {
    if (typeof window === "undefined") return 1;
    if (window.innerWidth >= 1280) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }, []);

  const pages = Math.ceil(products.length / perView);

  const next = () => {
    if (lock) return;
    setLock(true);
    setPage((p) => (p + 1) % pages);
  };

  const prev = () => {
    if (lock) return;
    setLock(true);
    setPage((p) => (p - 1 + pages) % pages);
  };

  /* unlock after anim */
  useEffect(() => {
    const t = setTimeout(() => setLock(false), 500);
    return () => clearTimeout(t);
  }, [page]);

  /* auto slide — STANDARD SPEED */
useEffect(() => {
  timer.current = setInterval(next, 6000);

  return () => {
    if (timer.current) {
      clearInterval(timer.current);
    }
  };
}, [pages]);


  const translate = `-${page * 100}%`;

  return (
    <section className="w-full bg-gradient-to-b from-white to-gray-50 py-14">
      <div className="max-w-7xl mx-auto px-4">

        {/* ===== HEADER ===== */}
        <div className="mb-8">
          <div className="text-xs font-semibold tracking-widest text-blue-700 uppercase mb-3">
            Highlight Penawaran
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Rekomendasi Produk
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">

          {/* ================= RENOVASI CARD — SAME HEIGHT ================= */}
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm flex flex-col">

            <div className="relative h-44">
              <Image
                src={renovasi.image}
                alt="Renovasi"
                fill
                className="object-cover rounded-t-2xl"
              />
            </div>

            <div className="p-5 flex flex-col flex-1">

              <div className="text-xs font-semibold text-blue-700 mb-2 uppercase tracking-wide">
                Penawaran Renovasi
              </div>

              <h3 className="font-bold text-lg text-gray-900">
                {renovasi.title}
              </h3>

              <p className="text-sm text-gray-600 mt-2">
                {renovasi.subtitle}
              </p>

              <div className="mt-4 space-y-2 text-sm">
                {renovasi.bullets.map((b) => (
                  <div key={b} className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-600 mt-1" />
                    {b}
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-5">
                <div className="text-xs text-gray-500">Mulai dari</div>
                <div className="text-xl font-extrabold">
                  Rp {formatRupiah(renovasi.price)}
                </div>

                <button className="mt-3 w-full bg-blue-700 hover:bg-blue-800 text-white py-2.5 rounded-xl font-semibold transition">
                  Konsultasi & Survey
                </button>
              </div>
            </div>
          </div>

          {/* ================= SLIDER ================= */}
          <div className="lg:col-span-2 overflow-hidden">

            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(${translate})` }}
            >
              {Array.from({ length: pages }).map((_, pageIndex) => (
                <div key={pageIndex} className="min-w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 pr-1">
                  {products
                    .slice(
                      pageIndex * perView,
                      pageIndex * perView + perView
                    )
                    .map((p) => (
                      <ProductCard key={p.id} {...p} />
                    ))}
                </div>
              ))}
            </div>

            {/* controls */}
            <div className="flex gap-3 mt-5">
              <button
                onClick={prev}
                className="w-11 h-11 rounded-full border border-gray-300 bg-white hover:bg-gray-50 flex items-center justify-center"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-11 h-11 rounded-full border border-gray-300 bg-white hover:bg-gray-50 flex items-center justify-center"
              >
                <ChevronRight size={18} />
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
