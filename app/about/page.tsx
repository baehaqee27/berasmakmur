import FadeIn from "@/components/FadeIn";
import React from "react";

const AboutPage = () => {
  return (
    <>
      <FadeIn>
        <div className="container mx-auto px-4 py-12 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Kolom Teks */}
            <div className="space-y-6">
              <h1 className="text-4xl font-bold font-sans tracking-tight">
                Tentang Toko Beras Makmur
              </h1>
              <div className="text-muted-foreground font-sans space-y-4 text-lg leading-relaxed">
                <p>
                  Berawal dari sebuah kios kecil di pasar tradisional pada tahun
                  2010,
                  <strong>Toko Beras Makmur</strong> kini tumbuh menjadi
                  distributor beras terpercaya yang melayani ribuan keluarga dan
                  usaha kuliner di kota ini.
                </p>
                <p>
                  Misi kami sederhana:{" "}
                  <strong>
                    Menghadirkan nasi hangat terbaik di setiap meja makan.
                  </strong>
                  Kami percaya bahwa beras yang baik bukan hanya soal rasa, tapi
                  juga soal kejujuran timbangan dan kebersihan proses.
                </p>
                <p>
                  Kami bekerja sama langsung dengan kelompok tani di Delanggu
                  dan Cianjur untuk memangkas rantai distribusi, sehingga petani
                  untung, pembeli pun senang.
                </p>
              </div>
            </div>

            {/* Kolom Gambar */}
            <div className="relative aspect-video bg-muted rounded-xl overflow-hidden border-2 flex items-center justify-center">
              <span className="text-muted-foreground font-mono">
                [Foto Gudang/Pemilik Toko]
              </span>
            </div>
          </div>
        </div>
      </FadeIn>
    </>
  );
};

export default AboutPage;
