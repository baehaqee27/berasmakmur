import FadeIn from "@/components/FadeIn";
import { Card } from "@/components/ui/card";
import { ChefHat, Gift, Store, Truck } from "lucide-react";
import React from "react";

const services = [
  {
    icon: <Store className="w-10 h-10 text-primary" />,
    title: "Supply Warung & Toko",
    description:
      "Harga khusus untuk Anda yang ingin menjual kembali beras kami. Margin keuntungan menjanjikan.",
  },
  {
    icon: <ChefHat className="w-10 h-10 text-primary" />,
    title: "Mitra Katering & Resto",
    description:
      "Jaminan stok dan konsistensi kualitas beras untuk menjaga cita rasa masakan restoran Anda.",
  },
  {
    icon: <Gift className="w-10 h-10 text-primary" />,
    title: "Paket Sembako/Bansos",
    description:
      "Melayani pengemasan paket beras hemat untuk acara amal, santunan, atau bingkisan lebaran.",
  },
  {
    icon: <Truck className="w-10 h-10 text-primary" />,
    title: "Antar Jemput Gilingan",
    description:
      "Punya gabah sendiri? Kami menyediakan jasa jemput gabah dan giling dengan mesin modern.",
  },
];

const ServicesPage = () => {
  return (
    <>
      <FadeIn>
        <div className="container mx-auto px-4 py-12 md:py-24">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h1 className="text-4xl font-bold font-sans">Layanan Kami</h1>
            <p className="text-muted-foreground text-lg">
              Tidak hanya menjual eceran, kami siap menjadi partner bisnis beras
              Anda.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="flex flex-row items-start gap-4 p-6 hover:shadow-lg transition-shadow"
              >
                <div className="bg-primary/10 p-4 rounded-full shrink-0">
                  {service.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold font-sans">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </FadeIn>
    </>
  );
};

export default ServicesPage;
