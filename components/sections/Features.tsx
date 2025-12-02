import { Scale, ShieldCheck, Sprout, Truck } from "lucide-react";
import React from "react";

const features = [
  {
    icon: <Sprout className="w-10 h-10 text-primary" />,
    title: "Langsung dari Petani",
    description:
      "Beras diambil langsung dari penggilingan petani lokal, stok selalu baru dan fresh.",
  },
  {
    icon: <Scale className="w-10 h-10 text-primary" />,
    title: "Timbangan Pasti Pas",
    description:
      "Garansi timbangan akurat. Beli 5kg, pasti dapat 5kg. Tidak kurang sebutir pun.",
  },
  {
    icon: <Truck className="w-10 h-10 text-primary" />,
    title: "Gratis Ongkir Lokal",
    description:
      "Khusus area kecamatan sekitar, kami antar sampai masuk ke dapur Anda gratis.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-primary" />,
    title: "Tanpa Pemutih",
    description:
      "Dijamin 100% alami. Tanpa pemutih, tanpa pengawet, dan tanpa pewangi buatan.",
  },
];

const Features = () => {
  return (
    <section className="w-full py-12 md:py-24 bg-slate-100/50 dark:bg-slate-900/50">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center space-y-4 p-4 rounded-lg transition-colors hover:bg-background"
            >
              <div className="p-3 bg-primary/10 rounded-full">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold font-sans">{feature.title}</h3>
              <p className="text-muted-foreground font-sans">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
