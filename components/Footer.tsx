"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Youtube,
  Phone,
  Mail,
  Clock,
  MapPin,
} from "lucide-react";

/* ================= DATA LOGO ================= */

const paymentLogos = [
  "bca.webp","bri.webp","btn.webp","bri.webp",
  "visa.png","atm-bersama.png","qris.png","ovo.png",
];

const shippingLogos = [
  "jne.png","jnt.png","sicepat.png",
  "anteraja.png","pos.png","ninja.png",
];

/* ================= LOGO BOX ================= */

function LogoBox({ src }: { src: string }) {
  return (
    <div className="bg-white rounded-xl p-3 h-14 flex items-center justify-center shadow-sm hover:shadow-md transition">
      <Image
        src={src}
        alt=""
        width={90}
        height={36}
        className="object-contain max-h-8 w-auto"
      />
    </div>
  );
}

/* ================= FOOTER ================= */

export default function Footer() {
  return (
    <footer className="bg-[#334E7E] text-white">

      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* ===== TOP GRID ===== */}
        <div className="grid lg:grid-cols-3 gap-12">

          {/* ===== LEFT — BRAND ===== */}
          <div>

            {/* LOGO — 2 IMAGE */}
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/logo-inisial.png"
                alt="Logo"
                width={48}
                height={48}
              />
              <Image
                src="/logo-full.png"
                alt="Modulo Space"
                width={160}
                height={40}
                className="object-contain"
              />
            </div>

            <div className="flex items-start gap-3 text-sm opacity-90">
              <MapPin size={18} className="mt-1 shrink-0" />
              <p>
                Jl. Contoh Interior No.33, Kota Anda,<br/>
                Jawa Timur 60226
              </p>
            </div>

            {/* SOCIAL */}
            <div className="flex gap-3 mt-6">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <div key={i} className="w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 transition flex items-center justify-center">
                  <Icon size={18} />
                </div>
              ))}
            </div>

            {/* INFO */}
            <div className="space-y-3 mt-6 text-sm">

              <div className="flex items-center gap-3">
                <Clock size={16} />
                Senin–Minggu (09:00–21:00)
              </div>

              <div className="flex items-center gap-3">
                <Phone size={16} />
                +62 811-3084-2365
              </div>

              <div className="flex items-center gap-3">
                <Mail size={16} />
                hello@modulospace.id
              </div>

            </div>
          </div>

          {/* ===== RIGHT — PAYMENT + SHIPPING ===== */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-10">

            {/* PAYMENT */}
            <div>
              <h3 className="font-bold text-lg mb-5">
                Metode Pembayaran
              </h3>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {paymentLogos.map((p) => (
                  <LogoBox key={p} src={`/payments/${p}`} />
                ))}
              </div>
            </div>

            {/* SHIPPING */}
            <div>
              <h3 className="font-bold text-lg mb-5">
                Jasa Pengiriman
              </h3>

              <div className="grid grid-cols-3 gap-3">
                {shippingLogos.map((s) => (
                  <LogoBox key={s} src={`/shipping/${s}`} />
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* ===== LINKS ===== */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-14">

          <div>
            <h4 className="font-bold mb-4">Modulo Space</h4>
            <ul className="space-y-3 text-sm opacity-90">
              <li><Link href="#">Tentang Kami</Link></li>
              <li><Link href="#">Program Mitra</Link></li>
              <li><Link href="#">Desain Interior</Link></li>
              <li><Link href="#">Artikel</Link></li>
              <li><Link href="#">Karir</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Bantuan</h4>
            <ul className="space-y-3 text-sm opacity-90">
              <li><Link href="#">Cara Belanja</Link></li>
              <li><Link href="#">Pembayaran & Cicilan</Link></li>
              <li><Link href="#">Jasa Rakit</Link></li>
              <li><Link href="#">Syarat & Ketentuan</Link></li>
            </ul>
          </div>

        </div>

      </div>

      {/* ===== BOTTOM BAR ===== */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between gap-4 text-sm opacity-90">
          <div>© 2026 Modulo Space</div>
          <div>Hak Cipta Dilindungi</div>
        </div>
      </div>

    </footer>
  );
}
