import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

const faqs = [
  {
    question: "Apakah berasnya putih karena pemutih?",
    answer:
      "Tidak. Putihnya beras kami alami karena proses penggilingan modern yang membersihkan kulit ari dengan sempurna. Dijamin bebas bahan kimia.",
  },
  {
    question: "Satu karung itu isinya pas 5kg atau 5 liter?",
    answer:
      "Kami menggunakan timbangan digital (kilogram). Jadi isinya PASTI 5kg. Kalau dikonversi ke liter, 5kg beras itu sekitar 6 sampai 6,5 liter (tergantung jenis beras).",
  },
  {
    question: "Bisa bayar di tempat (COD)?",
    answer:
      "Bisa banget! Untuk area kecamatan sekitar, silakan pesan via WA, barang sampai baru bayar ke kurir kami.",
  },
  {
    question: "Kalau dimasak nasinya cepat basi gak?",
    answer:
      "Selama cara mencuci dan memasaknya benar, beras kami tahan lama. Tips: cuci beras maksimal 3x bilas agar vitaminnya tidak hilang dan nasi tidak cepat berlendir.",
  },
  {
    question: "Ada harga khusus buat warung makan?",
    answer:
      "Ada dong. Untuk pembelian rutin minimal 25kg per minggu, kami kasih harga grosir spesial. Chat admin aja ya!",
  },
];

const FAQ = () => {
  return (
    <section className="container mx-auto px-4 py-12 md:py-24 max-w-3xl">
      <div className="text-center mb-10 space-y-4">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-sans">
          Pertanyaan Umum
        </h2>
        <p className="text-muted-foreground font-sans">
          Hal yang sering ditanyakan pelanggan baru kami.
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            {/* trigger pertanyaan */}
            <AccordionTrigger className="text-left font-sans font-medium text-lg">
              {faq.question}
            </AccordionTrigger>

            {/* content jawaban */}
            <AccordionContent className="text-muted-foreground font-sans leading-relaxed">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

export default FAQ;
