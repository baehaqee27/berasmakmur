import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { Card, CardContent } from "../ui/card";
import { Star } from "lucide-react";
import { Avatar } from "../ui/avatar";
import { AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";

const reviews = [
  {
    name: "Bu Siti Warteg",
    role: "Pemilik Warteg Bahari",
    content:
      "Semenjak pakai beras dari sini, pelanggan saya nambah banyak. Nasinya pulen, nggak gampang basi. Top markotop!",
    rating: 5,
    initial: "SW",
  },
  {
    name: "Pak Budi",
    role: "Kepala Rumah Tangga",
    content:
      "Pengiriman cepet banget, pagi pesen sore udah sampe dapur. Istri seneng berasnya wangi pandan asli.",
    rating: 5,
    initial: "PB",
  },
  {
    name: "Mama Dedeh",
    role: "Ibu Rumah Tangga",
    content:
      "Harganya bersaing banget sama pasar, tapi kualitasnya jauh lebih bersih. Nggak ada kutunya sama sekali.",
    rating: 4,
    initial: "MD",
  },
  {
    name: "Kang Asep",
    role: "Pengusaha Catering",
    content:
      "Buat catering hajatan, beras Rojolele-nya juara. Tamu pada muji nasinya enak. Langganan terus pokoknya.",
    rating: 5,
    initial: "KA",
  },
  {
    name: "Rina S.",
    role: "Anak Kost",
    content:
      "Beli yang 2kg pas banget buat anak kost. Praktis tinggal WA, dianterin sampe depan kamar.",
    rating: 5,
    initial: "RS",
  },
];

const Testimonials = () => {
  return (
    <section>
      <div>
        <h2></h2>
        <p></p>
      </div>

      {/* carousel start */}
      <div className="flex justify-center ">
        <Carousel
          opts={{ align: "start" }}
          className="w-full max-w-sm md:max-w-2xl lg:max-w-4xl"
        >
          <CarouselContent>
            {reviews.map((review, index) => (
              // basis 1/2 artinya di layar desktop muncul 2 item, md:basis1/2
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="border-muted shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="flex flex-col gap-4 p-6">
                      {/* bintang rating */}
                      <div className="flex gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                      {/* isi review */}
                      <p className="text-muted-foreground font-sans text-sm italic">
                        "{review.content}"
                      </p>
                      {/* user profile */}
                      <div>
                        <Avatar>
                          <AvatarImage
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${review.name}`}
                          />
                          <AvatarFallback>{review.initial}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold font-sans">
                            {review.name}
                          </p>
                          <p className="text-xs text-muted-foreground font-mono">
                            {review.role}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;
