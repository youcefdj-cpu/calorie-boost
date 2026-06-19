import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Calorie Boost | كالوري بوست - منتجات طبيعية وعضوية",
  description:
    "تهتم بتوفير كل ما هو مفيد للجسم وذو قيمة غذائية عالية. عسل طبيعي، مكسرات، شوفان، زيت أركان، ووصفات صحية.",
  keywords:
    "عسل, مكسرات, شوفان, زيت أركان, منتجات طبيعية, عضوي, Tiaret, Algeria, كالوري بوست",
  openGraph: {
    title: "Calorie Boost | كالوري بوست",
    description: "منتجات طبيعية وعضوية عالية الجودة",
    siteName: "Calorie Boost",
    locale: "ar_DZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-dark-base font-arabic text-white antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
