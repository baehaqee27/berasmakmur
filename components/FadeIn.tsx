"use client";

import { motion } from "framer-motion";
import React from "react";

export default function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      // 1. STATE AWAL (Pas di luar layar)
      initial={{ opacity: 0, y: 40 }} // Gw tambahin jarak y jadi 40 biar naiknya lebih kerasa
      // 2. STATE AKHIR (Pas masuk layar)
      whileInView={{ opacity: 1, y: 0 }}
      // 3. ATURAN VIEWPORT (Ini kuncinya!)
      viewport={{
        once: false, // <--- GANTI JADI FALSE (Biar animasi jalan terus tiap masuk/keluar)
        amount: 0.3, // <--- Artinya: Kalau 30% elemen udah nongol, baru animasi jalan (biar ga kedip2 di pinggir)
      }}
      // 4. DURASI & EASE
      transition={{ duration: 0.6, delay: delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
