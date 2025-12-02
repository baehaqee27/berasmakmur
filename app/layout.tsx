import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { cn } from "@/lib/utils";
import Footer from "@/components/Footer";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  // 1. JUDUL: Polanya enak dibaca user & Google
  title: {
    template: "%s | Toko Beras Makmur", // Nanti halaman lain jadi: "Kontak | Toko Beras Makmur"
    default: "Toko Beras Makmur - Jual Beras Pulen & Premium Langsung Petani", // Judul halaman utama
  },

  // 2. DESKRIPSI: Ini teks abu-abu yang muncul di hasil pencarian Google
  description:
    "Distributor beras berkualitas (Pandan Wangi, Rojolele, Mentik Wangi) langsung dari petani. Tanpa pemutih, timbangan pas, dan gratis ongkir area lokal.",

  // 3. KEYWORDS: Kata kunci biar orang nemu toko lu pas ngetik ini
  keywords: [
    "toko beras",
    "jual beras pulen",
    "supplier beras",
    "beras pandan wangi",
    "beras rojolele",
    "agen beras jepara", // Sesuaikan lokasi lu
    "beras tanpa pemutih",
  ],

  // 4. PENULIS
  authors: [{ name: "Toko Beras Makmur" }],

  // 5. OPEN GRAPH (PENTING): Tampilan pas link disebar di WA/FB/Twitter
  openGraph: {
    title: "Toko Beras Makmur - Jual Beras Pulen & Premium",
    description:
      "Beras pulen langsung dari petani. Tanpa pemutih, timbangan pas. Cek katalog kami sekarang!",
    url: "https://toko-beras-makmur.vercel.app", // Ganti dengan link Vercel lu nanti
    siteName: "Toko Beras Makmur",
    images: [
      {
        url: "/images/hero-beras.jpg", // Pastikan gambar ini ada di folder public/images
        width: 1200,
        height: 630,
        alt: "Toko Beras Makmur",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={cn(
          spaceGrotesk.variable,
          jetbrainsMono.variable,
          "min-h-screen bg-background font-sans antialiased"
        )}
      >
        <ThemeProvider
          attribute={"class"}
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
