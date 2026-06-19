"use client";

import { Minus, Plus, Trash2, MessageCircle, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Sheet } from "@/components/ui/sheet";
import { useCartStore } from "@/lib/store/cartStore";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const getWhatsAppMessage = useCartStore((state) => state.getWhatsAppMessage);
  const clearCart = useCartStore((state) => state.clearCart);

  const totalPrice = getTotalPrice();
  const whatsappUrl = `https://wa.me/213781379506?text=${getWhatsAppMessage()}`;

  return (
    <Sheet open={open} onOpenChange={onOpenChange} title="سلة التسوق">
      <div className="flex h-full flex-col">
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6">
            <ShoppingBag className="h-16 w-16 text-honey-500/40" />
            <p className="text-lg text-gray-400">سلة التسوق فارغة</p>
            <button
              onClick={() => onOpenChange(false)}
              className="rounded-full bg-honey-500 px-6 py-2 text-sm font-bold text-white transition-all hover:bg-honey-400"
            >
              تصفح المنتجات
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 px-4 py-6">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    className="flex gap-4 rounded-xl border border-honey-500/10 bg-dark-card p-4"
                  >
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-dark-base">
                      <span className="text-2xl">
                        {item.product.category === "honey" && "🍯"}
                        {item.product.category === "nuts" && "🥜"}
                        {item.product.category === "oats" && "🌾"}
                        {item.product.category === "bio" && "🌿"}
                        {item.product.category === "recipes" && "📋"}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-white">
                            {item.product.name}
                          </h4>
                          <p className="text-xs text-gray-400">
                            {item.product.price} د.ج / قطعة
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-gray-500 transition-colors hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-honey-500/30 text-honey-400 transition-colors hover:bg-honey-500/20"
                          >
                            <Minus className="h-3 w-3" />
                          </motion.button>
                          <span className="w-6 text-center text-sm font-bold text-white">
                            {item.quantity}
                          </span>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-honey-500/30 text-honey-400 transition-colors hover:bg-honey-500/20"
                          >
                            <Plus className="h-3 w-3" />
                          </motion.button>
                        </div>
                        <span className="text-sm font-bold text-honey-400">
                          {item.product.price * item.quantity} د.ج
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="border-t border-honey-500/10 px-4 py-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-lg text-gray-300">المجموع</span>
                <span className="text-2xl font-bold text-honey-400">
                  {totalPrice} د.ج
                </span>
              </div>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#25D366] py-4 text-lg font-bold text-white transition-all hover:bg-[#22c35e] hover:shadow-[0_0_30px_rgba(37,211,102,0.3)]"
              >
                <MessageCircle className="h-5 w-5" />
                اطلب الآن عبر واتساب
              </motion.a>

              <p className="mt-3 text-center text-xs text-gray-500">
                الدفع عند الاستلام - توصيل سريع
              </p>

              <button
                onClick={clearCart}
                className="mt-4 w-full text-center text-sm text-gray-500 transition-colors hover:text-red-400"
              >
                تفريغ السلة
              </button>
            </div>
          </>
        )}
      </div>
    </Sheet>
  );
}
