"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Droplets, Nut, Wheat, Leaf, ScrollText, Soup } from "lucide-react";
import { categories } from "@/lib/data/products";

const iconMap: Record<string, React.ReactNode> = {
  Droplets: <Droplets className="h-8 w-8" />,
  Nut: <Nut className="h-8 w-8" />,
  Wheat: <Wheat className="h-8 w-8" />,
  Leaf: <Leaf className="h-8 w-8" />,
  ScrollText: <ScrollText className="h-8 w-8" />,
};

const allCategories = [
  ...categories,
  { id: "spices", name: "توابل", icon: "Soup" },
];

export default function Categories() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            تسوق حسب
            <span className="text-gradient"> الفئة</span>
          </h2>
          <p className="text-gray-400">
            اكتشف مجموعتنا المتنوعة من المنتجات الطبيعية
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {allCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={`/shop?category=${category.id}`}
                className="hexagon-bg flex flex-col items-center justify-center gap-3 px-4 py-8 text-center transition-all hover:-translate-y-1"
              >
                <div className="text-honey-400">
                  {iconMap[category.icon] || <Leaf className="h-8 w-8" />}
                </div>
                <span className="text-sm font-bold text-white">
                  {category.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
