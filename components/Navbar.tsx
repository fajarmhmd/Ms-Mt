"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Search, ShoppingCart } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const menus = [
    { label: "Custom Layanan", href: "/custom" },
    { label: "Promo Layanan", href: "/promo" },
    { label: "Kategori Produk", href: "/kategori" },
    { label: "Lokasi Marketing", href: "/showroom" },
  ];

  return (
    <header className="w-full sticky top-0 z-50">
      {/* TOP PROMO BAR */}
      <div className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white text-xs md:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-2 text-center">
          <span className="opacity-95">
            Dapatkan penawaran khusus interior pertamamu
          </span>
          <span className="underline font-semibold cursor-pointer hover:opacity-80 transition">
            Konsultasi Sekarang
          </span>
        </div>
      </div>

      {/* MAIN NAV */}
      <div className="bg-white/95 backdrop-blur border-b border-gray-200 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* LEFT — LOGOS (FIX: always show both on mobile & desktop) */}
            <Link href="/" className="flex items-center group">
              <div className="p-1.5 rounded-xl bg-gray-50 group-hover:bg-gray-100 transition">
                <Image
                  src="/logo-inisial.png"
                  alt="Logo Inisial"
                  width={36}
                  height={36}
                  className="object-contain"
                  priority
                />
              </div>

              {/* FIX: show also on mobile, just smaller */}
              <Image
                src="/logo-full.png"
                alt="Logo Full"
                width={130}
                height={36}
className="object-contain opacity-90 group-hover:opacity-100 transition w-[100px] sm:w-[130px]"
                priority
              />
            </Link>

            {/* CENTER — MENU DESKTOP */}
            <nav className="hidden lg:flex items-center gap-3 text-sm font-medium">
              {menus.map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  className="px-4 py-2 rounded-xl text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition"
                >
                  {m.label}
                </Link>
              ))}
            </nav>

            {/* RIGHT — ACTIONS */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* search */}
              <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 transition">
                <Search size={20} className="text-gray-700" />
              </button>

              {/* cart */}
              <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 transition relative">
                <ShoppingCart size={20} className="text-gray-700" />
                <span className="absolute -top-1 -right-1 text-[10px] bg-blue-700 text-white rounded-full px-1.5 py-0.5">
                  0
                </span>
              </button>

              {/* login button */}
              <button className="bg-blue-700 hover:bg-blue-800 active:scale-[0.98] text-white px-4 md:px-5 py-2 rounded-xl text-sm font-semibold transition shadow-sm hover:shadow-md whitespace-nowrap">
                Daftar / Masuk
              </button>

              {/* MOBILE MENU BUTTON */}
              <button
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 transition"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {open && (
        <div className="fixed inset-0 z-50">
          {/* overlay */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* drawer */}
          <div className="absolute right-0 top-0 h-full w-80 max-w-[92vw] bg-white shadow-2xl p-6 flex flex-col gap-6 animate-in slide-in-from-right duration-300">
            {/* header — FIX: show BOTH logos */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-xl bg-gray-50">
                  <Image
                    src="/logo-inisial.png"
                    alt="Logo"
                    width={32}
                    height={32}
                    priority
                  />
                </div>
                <Image
                  src="/logo-full.png"
                  alt="Logo Full"
                  width={120}
                  height={32}
                  className="object-contain"
                  priority
                />
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center"
                aria-label="Close menu"
              >
                <X />
              </button>
            </div>

            {/* login */}
            <button className="bg-blue-700 hover:bg-blue-800 text-white py-2.5 rounded-xl font-semibold shadow-sm hover:shadow-md transition">
              Daftar / Masuk
            </button>

            {/* quick actions */}
            <div className="flex gap-3">
              <button className="flex-1 border border-gray-200 rounded-xl py-2.5 flex items-center justify-center gap-2 hover:bg-gray-50 transition">
                <Search size={18} /> Cari
              </button>
              <button className="flex-1 border border-gray-200 rounded-xl py-2.5 flex items-center justify-center gap-2 hover:bg-gray-50 transition">
                <ShoppingCart size={18} /> Keranjang
              </button>
            </div>

            {/* menus — FIX: hover like button, not underline */}
            <nav className="flex flex-col gap-2 border-t pt-4">
              {menus.map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  className="px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 hover:text-gray-900 text-base font-medium transition"
                  onClick={() => setOpen(false)}
                >
                  {m.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
