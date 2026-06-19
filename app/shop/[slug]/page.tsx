"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  Minus,
  Plus,
  ArrowRight,
  ShieldCheck,
  Truck,
  RefreshCw,
  Heart,
} from "lucide-react";
import { products } from "@/lib/data/products";
import { useCartStore } from "@/lib/store/cartStore";
import ProductCard from "@/components/product/ProductCard";

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const product = products.find((p) => p.slug === slug);
  const relatedProducts = products
    .filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-white">
            المنتج غير موجود
          </h1>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-honey-400 hover:text-honey-300"
          >
            <ArrowRight className="h-4 w-4" />
            العودة إلى المتجر
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
  };

  return (
    <div className="min-h-screen pt-24">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-8 flex items-center gap-2 text-sm text-gray-400">
          <Link href="/" className="hover:text-honey-400">
            الرئيسية
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-honey-400">
            المتجر
          </Link>
          <span>/</span>
          <span className="text-white">{product.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-honey-500/10 bg-dark-card">
              <div className="flex h-full items-center justify-center">
                <div className="hexagon-bg flex h-48 w-48 items-center justify-center rounded-3xl">
                  <span className="text-7xl">
                    {product.category === "honey" && "🍯"}
                    {product.category === "nuts" && "🥜"}
                    {product.category === "oats" && "🌾"}
                    {product.category === "bio" && "🌿"}
                    {product.category === "recipes" && "📋"}
                  </span>
                </div>
              </div>

              {product.badges.length > 0 && (
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  {product.badges.map((badge) => (
                    <span
                      key={badge}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold ${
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h1 className="mb-2 text-4xl font-bold text-white md:text-5xl">
              {product.name}
            </h1>

            <p className="mb-6 text-lg text-gray-400">{product.description}</p>

            <div className="mb-8 flex items-center gap-4">
              <span className="text-4xl font-bold text-honey-400">
                {product.price} د.ج
              </span>
              {product.inStock ? (
                <span className="rounded-full bg-organic/20 px-3 py-1 text-xs font-bold text-organic">
                  متوفر
                </span>
              ) : (
                <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-bold text-red-400">
                  غير متوفر
                </span>
              )}
            </div>

            <div className="mb-8 flex items-center gap-4">
              <span className="text-sm text-gray-400">الكمية:</span>
              <div className="flex items-center gap-3">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-honey-500/30 text-honey-400 transition-colors hover:bg-honey-500/20"
                >
                  <Minus className="h-4 w-4" />
                </motion.button>
                <span className="w-10 text-center text-xl font-bold text-white">
                  {quantity}
                </span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-honey-500/30 text-honey-400 transition-colors hover:bg-honey-500/20"
                >
                  <Plus className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-3 rounded-2xl bg-honey-500 py-4 text-lg font-bold text-white transition-all hover:bg-honey-400 hover:shadow-[0_0_40px_rgba(245,166,35,0.3)]"
            >
              <ShoppingCart className="h-5 w-5" />
              أضف للسلة - {product.price * quantity} د.ج
            </motion.button>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center gap-2 rounded-xl border border-honey-500/10 bg-dark-card/50 p-4 text-center">
                <ShieldCheck className="h-6 w-6 text-honey-400" />
                <span className="text-xs text-gray-400">جودة مضمونة</span>
              </div>
              <div className="flex flex-col items-center gap-2 rounded-xl border border-honey-500/10 bg-dark-card/50 p-4 text-center">
                <Truck className="h-6 w-6 text-honey-400" />
                <span className="text-xs text-gray-400">توصيل سريع</span>
              </div>
              <div className="flex flex-col items-center gap-2 rounded-xl border border-honey-500/10 bg-dark-card/50 p-4 text-center">
                <RefreshCw className="h-6 w-6 text-honey-400" />
                <span className="text-xs text-gray-400">إرجاع مجاني</span>
              </div>
            </div>
          </motion.div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-24">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 text-2xl font-bold text-white md:text-3xl"
            >
              منتجات مشابهة
            </motion.h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-honey-500/10 bg-dark-base/95 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-xs text-gray-400">المجموع</p>
            <span className="text-xl font-bold text-honey-400">
              {product.price * quantity} د.ج
            </span>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="flex items-center gap-2 rounded-xl bg-honey-500 px-6 py-3 font-bold text-white"
          >
            <ShoppingCart className="h-5 w-5" />
            أضف للسلة
          </motion.button>
        </div>
      </div>
    </div>
  );
}
