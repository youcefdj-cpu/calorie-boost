"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Send,
  ChevronDown,
} from "lucide-react";

const faqs = [
  {
    q: "ما هي طرق الدفع المتاحة؟",
    a: "نقبل الدفع عند الاستلام نقداً. نوصل طلبك إلى باب منزلك وتدفع عند الاستلام.",
  },
  {
    q: "كم يستغرق التوصيل؟",
    a: "يستغرق التوصيل من 24 إلى 48 ساعة حسب منطقتك. نوصل إلى Tiaret والمناطق المجاورة.",
  },
  {
    q: "هل المنتجات طبيعية 100%؟",
    a: "نعم، جميع منتجاتنا طبيعية وعضوية 100%، خالية من المواد الحافظة والإضافات الصناعية.",
  },
  {
    q: "هل يمكن إرجاع المنتج؟",
    a: "نعم، يمكن إرجاع المنتج خلال 7 أيام من الاستلام إذا كان في حالة جيدة.",
  },
  {
    q: "كيف أتواصل معكم للاستشارة؟",
    a: "يمكنك التواصل معنا عبر واتساب على الرقم 0781 37 95 06 للحصول على استشارة مجانية.",
  },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen pt-24">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">
            اتصل بنا
          </h1>
          <p className="text-gray-400">
            نحن هنا للإجابة على استفساراتك ومساعدتك
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4 rounded-2xl border border-honey-500/10 bg-dark-card p-6">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-honey-400" />
                <div>
                  <h3 className="mb-1 font-bold text-white">العنوان</h3>
                  <p className="text-sm text-gray-400">
                    Rue Ain Guessma, Tiaret, Algeria
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-honey-500/10 bg-dark-card p-6">
                <Phone className="mt-1 h-6 w-6 shrink-0 text-honey-400" />
                <div>
                  <h3 className="mb-1 font-bold text-white">الهاتف</h3>
                  <p className="text-sm text-gray-400" dir="ltr">
                    0781 37 95 06
                  </p>
                </div>
              </div>

              <a
                href="https://wa.me/213781379506?text=مرحباً%20كالوري%20بوست"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-honey-500/10 bg-dark-card p-6 transition-colors hover:bg-dark-card-hover"
              >
                <MessageCircle className="mt-1 h-6 w-6 shrink-0 text-[#25D366]" />
                <div>
                  <h3 className="mb-1 font-bold text-white">واتساب</h3>
                  <p className="text-sm text-gray-400">
                    تواصل معنا مباشرة عبر واتساب
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-honey-500/10 bg-dark-card p-6">
                <Clock className="mt-1 h-6 w-6 shrink-0 text-honey-400" />
                <div>
                  <h3 className="mb-1 font-bold text-white">ساعات العمل</h3>
                  <p className="text-sm text-gray-400">
                    السبت - الخميس: 9:00 صباحاً - 9:00 مساءً
                  </p>
                  <p className="text-sm text-gray-400">الجمعة: مغلق</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-honey-500/10 bg-dark-card p-8"
            >
              <h2 className="mb-6 text-2xl font-bold text-white">
                أرسل لنا رسالة
              </h2>

              <div className="mb-4">
                <label className="mb-2 block text-sm text-gray-400">
                  الاسم
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  required
                  className="w-full rounded-xl border border-honey-500/10 bg-dark-base px-4 py-3 text-white outline-none transition-colors focus:border-honey-500/50"
                  placeholder="اسمك الكريم"
                />
              </div>

              <div className="mb-4">
                <label className="mb-2 block text-sm text-gray-400">
                  البريد الإلكتروني (اختياري)
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-honey-500/10 bg-dark-base px-4 py-3 text-white outline-none transition-colors focus:border-honey-500/50"
                  placeholder="بريدك الإلكتروني"
                />
              </div>

              <div className="mb-6">
                <label className="mb-2 block text-sm text-gray-400">
                  الرسالة
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  required
                  rows={5}
                  className="w-full resize-none rounded-xl border border-honey-500/10 bg-dark-base px-4 py-3 text-white outline-none transition-colors focus:border-honey-500/50"
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-honey-500 py-4 font-bold text-white transition-all hover:bg-honey-400"
              >
                <Send className="h-5 w-5" />
                {submitted ? "تم الإرسال ✓" : "إرسال الرسالة"}
              </motion.button>
            </form>
          </motion.div>
        </div>

        <section className="mt-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 text-center text-3xl font-bold text-white"
          >
            الأسئلة
            <span className="text-gradient"> الشائعة</span>
          </motion.h2>

          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl border border-honey-500/10 bg-dark-card overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="flex w-full items-center justify-between p-5 text-right"
                >
                  <span className="font-bold text-white">{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-honey-400 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5">
                    <p className="text-gray-400">{faq.a}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
