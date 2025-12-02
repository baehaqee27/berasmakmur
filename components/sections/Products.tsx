import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { ShoppingCart } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { Badge } from "../ui/badge";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Pandan Wangi Premium",
    description: "Wangi pandan alami, tekstur pulen,tanpa pemutih",
    price: "Rp. 85.000",
    weight: "5kg",
    tag: "best Seller",
    image: "/images/pandanwangi.jpg",
  },
  {
    id: 2,
    name: "Rojolele Super",
    description: "Bulir bulat, pulen sedang, cocok untuk nasi goreng.",
    price: "Rp 78.000",
    weight: "5kg",
    tag: "Terlaris",
    image: "/images/rojolelesuper.jpg",
  },
  {
    id: 3,
    name: "Beras Merah Organik",
    description: "Kaya serat, rendah gula, cocok untuk diet & diabetes.",
    price: "Rp 95.000",
    weight: "2kg",
    tag: "Sehat",
    image: "/images/berasmerah.jpg",
  },
  {
    id: 4,
    name: "Setra Ramos (IR64)",
    description: "Nasi ambyar (pera), cocok untuk rumah makan padang.",
    price: "Rp 65.000",
    weight: "5kg",
    tag: null,
    image: "/images/setraramos.webp",
  },
];

const Products = () => {
  return (
    <section className="container mx-auto px-4 py-12 md:py-24" id="katalog">
      {/* header section */}
      <div className="flex flex-col items-center text-center mb-12 space-y-4">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-sans">
          Pilihan Beras Terbaik
        </h2>
        <p className="max-w-[700px] text-muted-foreground md:text-xl font-sans">
          Kami memilih gabah langsung dari petani lokal untuk menjaga kualitas
          dan kesegaran beras.
        </p>
      </div>
      {/* grid produk */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <Card
            key={item.id}
            className="flex flex-col justify-between overflow-hidden border-2 transition-all hover:border-primary"
          >
            {/* bagian gambar placeholder */}
            <div
              className={`aspect-square w-full relative bg-muted flex items-center justify-center overflow-hidden`}
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform hover:scale-105" // Efek zoom dikit pas hover
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Optimasi loading
                />
              ) : (
                <span className="text-muted-foreground/50 font-mono font-bold text-4xl">
                  IMG
                </span>
              )}
              {/* badge tag best seller */}
              {item.tag && (
                <Badge className="absolute top-3 right-3" variant="secondary">
                  {item.tag}
                </Badge>
              )}
            </div>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="font-sans text-xl">
                    {item.name}
                  </CardTitle>
                  <span className="text-xs font-mono text-muted-foreground mt-1 block">
                    Berat: {item.weight}
                  </span>
                </div>
              </div>
              <CardDescription className="mt-2 text-sm line-clamp-2">
                {item.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-sans text-primary">
                {item.price}
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full gap-2 font-sans" asChild>
                <Link
                  href={`https://wa.me/6281234567890?text=Halo, saya mau pesan ${item.name}`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Pesan Sekarang
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Products;
