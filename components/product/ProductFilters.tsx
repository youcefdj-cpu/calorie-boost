"use client";

import { motion } from "framer-motion";
import { categoryTranslations } from "@/lib/data/products";

interface ProductFiltersProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function ProductFilters({
  categories,
  activeCategory,
  onCategoryChange,
}: ProductFiltersProps) {
  return (
    <div className="mb-8 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onCategoryChange("all")}
        className={`shrink-0 rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
          activeCategory === "all"
            ? "bg-honey-500 text-white shadow-[0_0_20px_rgba(245,166,35,0.3)]"
            : "border border-honey-500/20 bg-dark-card text-gray-300 hover:border-honey-500/40 hover:text-white"
        }`}
      >
        الكل
      </motion.button>
      {categories.map((category) => (
        <motion.button
          key={category}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onCategoryChange(category)}
          className={`shrink-0 rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
            activeCategory === category
              ? "bg-honey-500 text-white shadow-[0_0_20px_rgba(245,166,35,0.3)]"
              : "border border-honey-500/20 bg-dark-card text-gray-300 hover:border-honey-500/40 hover:text-white"
          }`}
        >
          {categoryTranslations[category] || category}
        </motion.button>
      ))}
    </div>
  );
}
