import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import Image from "next/image";

type Props = {};

const Hero = (props: Props) => {
  return (
    <section className="relative w-full py-12 md:py-24 lg:py-32 bg-dot-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background pointer-events-none" />
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* bagian teks kiri */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-sans">
                Beras pulen, <br />
                <span className="text-primary">Kualitas Nomor satu</span>
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl font-sans">
                Kami menyediakan berbagai jenis beras pilihan langsung dari
                petani. Tanpa pemutih, tanpa pengawet, wangi alami, dan pasti
                pulen.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size={"lg"} className="gap-2">
                <Link href={"/katalog"}>
                  <ShoppingBag className="w-4 h-4" />
                  Belanja Sekarang
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <Link href="https://wa.me/6281234567890">
                  {" "}
                  {/* Ganti nomor WA lu */}
                  Tanya Stok via WA
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
          {/* bagian gambar kanan */}
          <div className="mx-auto lg:mr-0">
            {/* placeholderr gambar beras */}
            <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] lg:h-[500px] lg:w-[500px] rounded-2xl overflow-hidden shadow-2xl border-white/50">
              <Image
                src="/images/hero.png" // <--- Pastikan nama file sesuai yg di folder public
                alt="Foto Beras Premium"
                fill // Artinya gambar bakal memenuhi kotak pembungkusnya
                className="object-cover" // Biar gambar gak gepeng/penyok
                priority // Tambahin ini khusus buat Hero biar loadingnya diprioritaskan
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
