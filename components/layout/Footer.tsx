import Link from "next/link";
import { MapPin, Phone, MessageCircle, Globe, Music2, Hexagon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-honey-500/10 bg-dark-card">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Hexagon className="h-6 w-6 fill-honey-500 text-honey-500" />
              <span className="text-xl font-bold text-white">
                Calorie Boost
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              كالوري بوست — وجهتك الأولى للمنتجات الطبيعية والعضوية عالية الجودة.
              نهتم بتوفير كل ما هو مفيد للجسم وذو قيمة غذائية عالية.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold text-white">روابط سريعة</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-gray-400 transition-colors hover:text-honey-400"
                >
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="text-sm text-gray-400 transition-colors hover:text-honey-400"
                >
                  المتجر
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-gray-400 transition-colors hover:text-honey-400"
                >
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold text-white">معلومات الاتصال</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-honey-400" />
                <span>Rue Ain Guessma, Tiaret, Algeria</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="h-4 w-4 shrink-0 text-honey-400" />
                <span dir="ltr">0781 37 95 06</span>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-honey-400" />
                <a
                  href="https://wa.me/213781379506?text=مرحباً%20كالوري%20بوست"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 transition-colors hover:text-honey-400"
                >
                  واتساب: 0781 37 95 06
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://facebook.com/profile.php?id=61573751300241"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-dark-base text-gray-400 transition-colors hover:bg-honey-500 hover:text-white"
              >
                <Globe className="h-5 w-5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-dark-base text-gray-400 transition-colors hover:bg-honey-500 hover:text-white"
              >
                <Music2 className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-honey-500/10 py-6">
        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Calorie Boost. جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
