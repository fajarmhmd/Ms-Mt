"use client";

import Link from "next/link";

export default function NavbarInterior() {
  return (
    <>
      <div className="bg-gradient-to-r from-red-600 to-red-500 text-white text-sm text-center py-2">
        Dapatkan penawaran khusus interior pertamamu.
        <span className="underline ml-2 cursor-pointer">
          Konsultasi Sekarang
        </span>
      </div>

      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">

            <div className="flex items-center gap-2 font-bold text-lg">
              MORE Custom Interior
            </div>

            <div className="hidden lg:flex gap-8 text-sm font-medium text-gray-700">
              <Link href="/">Home</Link>
              <Link href="#">MORE Custom</Link>
              <Link href="#">Portfolio Interior</Link>
              <Link href="#">Kategori Interior</Link>
              <Link href="#">Cara Kerja</Link>
              <Link href="#">Layanan Kami</Link>
              <Link href="#">Tentang Kami</Link>
            </div>

            <button className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm">
              Konsultasi Gratis
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
