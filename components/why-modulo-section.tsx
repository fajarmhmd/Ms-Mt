"use client";

import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  MessageSquareHeart,
  Eye,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const items = [
  {
    icon: BadgeDollarSign,
    title: "Harga Sesuai Budget",
    desc: "Skema pengerjaan dan pilihan material fleksibel mengikuti kebutuhan dan anggaran proyek.",
  },
  {
    icon: MessageSquareHeart,
    title: "Konsultasi Gratis",
    desc: "Diskusi konsep, kebutuhan ruang, dan estimasi awal tanpa biaya.",
  },
  {
    icon: ShieldCheck,
    title: "Harga Transparan",
    desc: "Semua biaya dijelaskan dengan jelas sejak awal tanpa komponen tersembunyi.",
  },
  {
    icon: Sparkles,
    title: "Desain Interior Kekinian",
    desc: "Kombinasi estetika, fungsi, dan tren terkini yang berpadu harmonis.",
  },
  {
    icon: Eye,
    title: "Kontrol Kualitas Ketat",
    desc: "Setiap tahap produksi dan instalasi melewati proses quality control.",
  },
];

export default function WhyModuloSection() {
  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* ===== HEADER ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="text-xs font-semibold tracking-widest text-blue-700 uppercase mb-4">
            Value & Keunggulan
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
            Kenapa Harus Memilih
            <span className="block text-blue-700 mt-2">
              Modulo Space
            </span>
          </h2>

          <p className="mt-5 text-gray-600 text-sm sm:text-base leading-relaxed">
            Kami menghadirkan solusi interior, exterior, dan renovasi
            dengan standar pengerjaan profesional, desain modern,
            dan sistem biaya yang transparan.
          </p>
        </motion.div>

        {/* ===== CARDS ===== */}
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
                  duration: 0.55,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative rounded-2xl bg-white border border-gray-200 p-7 text-center shadow-sm hover:shadow-xl transition overflow-hidden"
              >
                {/* glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-blue-50 to-transparent" />

                <div className="relative z-10">

                  <div className="mx-auto mb-5 w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                    <Icon size={26} />
                  </div>

                  <h3 className="font-bold text-gray-900 text-base">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>

                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
