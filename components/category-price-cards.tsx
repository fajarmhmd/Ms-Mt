"use client";

import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    title: "Interior",
    slug: "interior",
    image: "/kitcen.png",
    pricePerMeter: 3500000,
    desc: "Interior custom: kitchen set, wardrobe, panel dinding, kabinet dan built-in furniture dengan finishing premium.",
  },
  {
    title: "Exterior",
    slug: "exterior",
    image: "/cat-exterior.png",
    pricePerMeter: 2800000,
    desc: "Exterior & outdoor build: fasad, kanopi, storage luar ruang dan elemen tahan cuaca.",
  },
  {
    title: "Renovasi",
    slug: "renovasi",
    image: "/cat-renovasi.png",
    pricePerMeter: 4200000,
    desc: "Renovasi total & parsial mulai dari bongkar, desain ulang, hingga finishing detail.",
  },
];

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID").format(n);
}

export default function CategoryPriceCards() {
  return (
    <section className="w-full bg-gradient-to-b from-white to-gray-50 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-sm font-semibold text-blue-700 tracking-wider uppercase mb-3">
              Kategori Layanan
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
              Pilih Jenis Pekerjaan
              <br className="hidden sm:block" />
              Sesuai Kebutuhan Anda
            </h2>
          </div>

          <p className="text-gray-600 max-w-md text-sm sm:text-base leading-relaxed">
            Estimasi harga menggunakan standar biaya per meter terbaru dan dapat
            disesuaikan material serta kompleksitas desain.
          </p>
        </div>

        {/* grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/kategori/${c.slug}`}
              className="block group"
            >
              <div className="relative rounded-[28px] bg-white border border-gray-200 shadow-sm hover:shadow-2xl transition duration-500 overflow-hidden cursor-pointer">

                {/* image */}
                <div className="relative h-60 overflow-hidden">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* pill title */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-xs font-semibold text-gray-900 shadow-md">
                      {c.title}
                    </div>
                  </div>
                </div>

                {/* content */}
                <div className="p-7 flex flex-col gap-6">
                  <p className="text-sm text-gray-600 leading-relaxed min-h-[72px]">
                    {c.desc}
                  </p>

                  {/* price */}
                  <div className="rounded-2xl bg-gray-900 text-white p-5 flex items-end justify-between">
                    <div>
                      <div className="text-xs uppercase tracking-wide text-white/70 mb-1">
                        Mulai dari
                      </div>
                      <div className="text-2xl font-bold tracking-tight">
                        Rp {formatRupiah(c.pricePerMeter)}
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-white/80">
                      / meter
                    </div>
                  </div>

                  <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 transition">
                    Lihat Produk →
                  </div>
                </div>

              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
