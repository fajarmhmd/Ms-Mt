"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

// kata yang dianimasikan (Modulo Space tetap diam)
const dynamicWords = ["Renovasi", "Interior", "Exterior"];

// slider images
const slides = [
  "/hero1.jpg",
  "/hero2.jpg",
  "/hero3.jpg",
  "/hero4.jpg",
];

export default function HeroTypingSection() {
  /* ================= TYPING EFFECT ================= */
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = dynamicWords[wordIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setIsDeleting(true), 1100);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setIsDeleting(false);
          setWordIndex((i) => (i + 1) % dynamicWords.length);
        }
      }
    }, isDeleting ? 45 : 75);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  /* ================= IMAGE SLIDER — BOTH MOVE TOGETHER ================= */
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const nextSlide = () => {
    setDirection(1);
    setIndex((i) => (i + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  };

  // auto slide — bergerak bersamaan
  useEffect(() => {
    const id = setInterval(nextSlide, 4000);
    return () => clearInterval(id);
  }, []);

  const leftIndex = index;
  const rightIndex = (index + 1) % slides.length;

  // animasi geser saja — dua card sinkron
  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
    }),
    center: { x: 0 },
    exit: (dir: number) => ({
      x: dir > 0 ? "-100%" : "100%",
    }),
  };

const transition = {
  duration: 0.6,
  ease: [0.4, 0, 0.2, 1] as const,
};

  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 py-14 md:py-20 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center
">
        {/* ================= LEFT ================= */}
        <div className="space-y-7">
          <div className="inline-flex items-center gap-2 bg-white border border-blue-100 rounded-full px-5 py-2.5 shadow-sm">
            <span className="text-sm font-semibold text-blue-700 tracking-wide">
              Modulo Space
            </span>
            <span className="text-blue-400">|</span>
            <span className="text-sm font-semibold text-blue-600 min-w-[100px]">
              {text}
            <span className="text-blue-600 animate-pulse">|</span>

            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl xl:text-7xl
 font-bold leading-[1.05] tracking-tight text-gray-900">
            Wujudkan
            <br />
            Interior Hunian
            <br />
            Impianmu
          </h1>

          <p className="text-gray-600 text-lg max-w-xl leading-relaxed">
            Kami membantu menciptakan ruang yang fungsional, efisien dan
            berkualitas dengan pendekatan desain modern dan pengerjaan
            profesional.
          </p>

<div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
            <Link
              href="/custom"
              className="bg-blue-700 hover:bg-blue-800 text-white px-7 py-3.5 rounded-2xl font-semibold shadow-md hover:shadow-xl transition active:scale-[0.98]"
            >
              Custom Interior
            </Link>

            <Link
              href="/produk"
              className="px-7 py-3.5 rounded-2xl font-semibold border border-blue-200 text-blue-700 bg-white hover:bg-blue-50 transition"
            >
              Cari Furniture
            </Link>
          </div>
        </div>

        {/* ================= RIGHT — SYNC SLIDE ================= */}
<div className="hidden md:block">
          <div className="grid grid-cols-2 gap-6">
            {/* card kiri */}
            <div className="relative h-[300px] lg:h-[440px]
 rounded-3xl overflow-hidden shadow-xl bg-gray-200">
<AnimatePresence custom={direction} mode="sync">
                <motion.div
                  key={leftIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={transition}
                  className="absolute inset-0"
                >
                  <Image
                    src={slides[leftIndex]}
                    alt="Slide"
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* card kanan */}
            <div className="relative h-[440px] rounded-3xl overflow-hidden shadow-xl bg-gray-200">
<AnimatePresence custom={direction} mode="sync">
                <motion.div
                  key={rightIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={transition}
                  className="absolute inset-0"
                >
                  <Image
                    src={slides[rightIndex]}
                    alt="Slide"
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* controls */}
          <div className="mt-8 flex gap-3">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-blue-700 text-white shadow-lg hover:bg-blue-800 hover:shadow-xl flex items-center justify-center transition"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-blue-700 text-white shadow-lg hover:bg-blue-800 hover:shadow-xl flex items-center justify-center transition"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
