"use client";

import { motion } from "framer-motion";
import {
  Wallet,
  MessageCircle,
  Truck,
  BadgeCheck,
  Sparkles,
} from "lucide-react";

const items = [
  {
    icon: Wallet,
    title: "Harga Sesuai Budget",
    desc: "Pilihan material dan paket kerja fleksibel menyesuaikan anggaran proyek Anda.",
  },
  {
    icon: MessageCircle,
    title: "Konsultasi Gratis",
    desc: "Diskusi kebutuhan, konsep desain, dan estimasi awal tanpa biaya.",
  },
  {
    icon: Truck,
    title: "Gratis Ongkir Area Tertentu",
    desc: "Gratis biaya pengiriman untuk area layanan utama kami.",
  },
  {
    icon: BadgeCheck,
    title: "Harga Transparan",
    desc: "Semua biaya dijelaskan dengan jelas sejak awal tanpa biaya tersembunyi.",
  },
  {
    icon: Sparkles,
    title: "Desain Interior Kekinian",
    desc: "Kombinasi estetika, fungsi, dan tren terkini yang berpadu harmonis.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* ===== HEADER ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="text-3xl font-semibold tracking-widest text-blue-700 uppercase mb-4">
            Kenapa Harus Pilih Modulo Space?
          </div>

          <h2 className="text-3xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
            Alasan Klien Mempercayakan
            <span className="block">Proyek Interior & Renovasi</span>
          </h2>

          <p className="mt-4 text-gray-600 text-sm sm:text-base">
            Kami menggabungkan kualitas pengerjaan, transparansi biaya,
            dan pendekatan desain modern untuk menghasilkan ruang yang
            fungsional dan bernilai jangka panjang.
          </p>
        </motion.div>

        {/* ===== GRID ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

          {items.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group bg-gray-50 hover:bg-white border border-gray-200 hover:border-blue-200 rounded-2xl p-6 text-center transition shadow-sm hover:shadow-xl"
              >
                {/* icon */}
                <div className="mx-auto mb-5 w-14 h-14 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:scale-110 transition">
                  <Icon size={26} />
                </div>

                <h3 className="font-bold text-gray-900 text-base">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
