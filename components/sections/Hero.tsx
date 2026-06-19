"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const floatingHexagons = [
  { top: "10%", left: "5%", size: 60, delay: 0, duration: 6 },
  { top: "20%", right: "10%", size: 40, delay: 1, duration: 5 },
  { top: "60%", left: "8%", size: 50, delay: 2, duration: 7 },
  { top: "70%", right: "5%", size: 35, delay: 0.5, duration: 5.5 },
  { top: "40%", left: "50%", size: 45, delay: 1.5, duration: 6.5 },
  { top: "80%", left: "50%", size: 30, delay: 3, duration: 5 },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 honey-gradient opacity-20" />

      <div className="absolute inset-0 bg-gradient-to-b from-dark-base/30 via-transparent to-dark-base" />

      {floatingHexagons.map((hex, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            top: hex.top,
            left: hex.left,
            right: hex.right,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: hex.duration,
            repeat: Infinity,
            delay: hex.delay,
            ease: "easeInOut",
          }}
        >
          <svg
            width={hex.size}
            height={hex.size}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon
              points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25"
              fill="rgba(245,166,35,0.15)"
              stroke="rgba(245,166,35,0.3)"
              strokeWidth="1"
            />
          </svg>
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="mb-4 text-5xl font-bold leading-tight text-white md:text-7xl">
            كالوري
            <span className="text-gradient"> بوست</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mb-8 max-w-2xl text-lg text-honey-100 md:text-xl"
        >
          تهتم بتوفير كل ما هو مفيد للجسم وذو قيمة غذائية عالية
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Link
            href="/shop"
            className="group flex items-center gap-2 rounded-full bg-honey-500 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-honey-400 hover:shadow-[0_0_40px_rgba(245,166,35,0.4)]"
          >
            تصفح منتجاتنا
            <ArrowLeft className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-base to-transparent" />
    </section>
  );
}
