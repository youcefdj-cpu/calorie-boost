"use client";

import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Truck, PhoneCall } from "lucide-react";

const badges = [
  {
    icon: <Leaf className="h-8 w-8" />,
    title: "100% طبيعي",
    description: "منتجات طبيعية وعضوية خالصة",
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: "أصلي مضمون",
    description: "جودة عالية ومنتجات أصلية 100%",
  },
  {
    icon: <Truck className="h-8 w-8" />,
    title: "توصيل سريع",
    description: "توصيل إلى باب منزلك بسرعة",
  },
  {
    icon: <PhoneCall className="h-8 w-8" />,
    title: "استشارة مجانية",
    description: "نصائح غذائية مجانية من خبرائنا",
  },
];

export default function TrustBadges() {
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center gap-3 rounded-2xl border border-honey-500/10 bg-dark-card/50 p-6 text-center backdrop-blur-sm"
            >
              <div className="text-honey-400">{badge.icon}</div>
              <h3 className="text-lg font-bold text-white">{badge.title}</h3>
              <p className="text-sm text-gray-400">{badge.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
