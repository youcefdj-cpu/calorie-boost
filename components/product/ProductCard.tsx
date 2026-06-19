"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/lib/data/products";
import { useCartStore } from "@/lib/store/cartStore";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-2xl border border-honey-500/10 bg-dark-card transition-all duration-300 hover:border-honey-500/30 hover:shadow-[0_0_30px_rgba(245,166,35,0.15)]"
    >
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-dark-base">
          <div className="flex h-full items-center justify-center">
            <div className="hexagon-bg flex h-24 w-24 items-center justify-center rounded-2xl">
              <span className="text-3xl">
                {product.category === "honey" && "🍯"}
                {product.category === "nuts" && "🥜"}
                {product.category === "oats" && "🌾"}
                {product.category === "bio" && "🌿"}
                {product.category === "recipes" && "📋"}
              </span>
            </div>
          </div>

          {product.badges.length > 0 && (
            <div className="absolute top-3 right-3 flex flex-col gap-1">
              {product.badges.map((badge) => (
                <span
                  key={badge}
                  className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                    badge === "الأكثر مبيعاً"
                      ? "bg-honey-500 text-white"
                      : badge === "جديد"
                      ? "bg-blue-500 text-white"
                      : badge === "عضوي"
                      ? "bg-organic text-white"
                      : "bg-dark-card text-gray-300"
                  }`}
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/shop/${product.slug}`}>
          <h3 className="mb-1 text-lg font-bold text-white transition-colors group-hover:text-honey-400">
            {product.name}
          </h3>
        </Link>

        <p className="mb-3 text-sm text-gray-400">
          250g - {product.price} د.ج
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-honey-400">
            {product.price} د.ج
          </span>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => addItem(product)}
            className="flex items-center gap-2 rounded-full bg-honey-500 px-4 py-2 text-sm font-bold text-white transition-all hover:bg-honey-400 hover:shadow-[0_0_20px_rgba(245,166,35,0.3)]"
          >
            <ShoppingCart className="h-4 w-4" />
            أضف للسلة
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
