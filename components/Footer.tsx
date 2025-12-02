import React from "react";
import Link from "next/link";
import { Package2, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Deskripsi */}
          <div className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold font-sans"
            >
              <Package2 className="h-6 w-6" />
              <span>Toko Beras Makmur</span>
            </Link>
            <p className="text-sm text-muted-foreground font-sans">
              Menyediakan beras berkualitas premium untuk kebutuhan keluarga
              Indonesia sejak 2024.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4 font-sans">Menu</h3>
            <ul className="space-y-2 text-sm text-muted-foreground font-sans">
              <li>
                <Link href="/" className="hover:text-primary">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="#katalog" className="hover:text-primary">
                  Katalog Beras
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak (Pake Font Mono biar jelas angkanya) */}
          <div>
            <h3 className="font-bold mb-4 font-sans">Kontak</h3>
            <ul className="space-y-2 text-sm text-muted-foreground font-mono">
              <li>Jl. Raya Pecangaan No. 12</li>
              <li>Jepara, Jawa Tengah</li>
              <li>+62 812-3456-7890</li>
              <li>admin@berasmakmur.com</li>
            </ul>
          </div>

          {/* Sosmed */}
          <div>
            <h3 className="font-bold mb-4 font-sans">Ikuti Kami</h3>
            <div className="flex gap-4">
              <Link
                href="#"
                className="text-muted-foreground hover:text-primary"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-primary"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-primary"
              >
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground font-mono">
          &copy; {new Date().getFullYear()} Toko Beras Makmur. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
