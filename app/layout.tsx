import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AI-агент для селлеров | Расчет реальной маржи по каждой фразе",
  description: "Первая AI-платформа с расчетом реальной маржинальности каждой рекламной фразы. Снижение ДРР на 30%, рост прибыли на 170%. Полная юнит-экономика + автоматизация.",
  keywords: "селлер маркетплейс, маржинальность wildberries, юнит экономика, ДРР, реклама ozon, аналитика маркетплейсов, AI оптимизация",
  openGraph: {
    title: "Управляйте маржинальностью 500+ SKU из одного окна",
    description: "AI-платформа для селлеров, которые считают деньги, а не надеются на удачу",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
