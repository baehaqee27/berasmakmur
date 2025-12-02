# 🌾 Toko Beras Makmur - Modern Landing Page

![Project Screenshot](/public/images/hero-beras.jpg)
_(Ganti link gambar di atas dengan screenshot website kamu nanti)_

Website landing page modern untuk UMKM Toko Beras, dibangun menggunakan **Next.js 14 (App Router)** dan **Shadcn UI**. Project ini fokus pada performa, aksesibilitas, dan tampilan estetis dengan dukungan Dark Mode.

🔗 **Live Demo:** [toko-beras-makmur.vercel.app](https://toko-beras-makmur.vercel.app) _(Ganti dengan link Vercel kamu)_

## 🚀 Teknologi yang Digunakan

Project ini dibangun dengan tech stack modern:

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [Shadcn UI](https://ui.shadcn.com/) (berbasis Radix UI)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) (Scroll reveal & transitions)
- **Forms:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) (Validation)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Notification:** [Sonner](https://sonner.emilkowal.ski/) (Toast notifications)
- **Theme:** [Next-themes](https://github.com/pacocoursey/next-themes) (Dark/Light mode)

## ✨ Fitur Utama

- **🎨 Modern UI/UX:** Desain bersih dengan font _Space Grotesk_, background pattern, dan layout responsif.
- **📱 Mobile Friendly:** Menu navigasi responsif menggunakan komponen _Sheet_ (Sidebar menu).
- **🌙 Dark Mode:** Mendukung mode gelap dan terang secara otomatis.
- **🛒 Katalog Produk:** Tampilan grid produk dengan status stok dan badge "Best Seller".
- **💬 Testimoni Carousel:** Slider interaktif untuk ulasan pelanggan.
- **❓ FAQ Accordion:** Bagian tanya jawab dengan animasi _collapse_ yang halus.
- **✉️ Contact Form:** Formulir kontak fungsional dengan validasi real-time dan notifikasi sukses.
- **🔍 SEO Optimized:** Metadata dinamis dan Open Graph untuk sharing link yang menarik.

## 📂 Struktur Project

```bash
├── app/
│   ├── contact/       # Halaman Contact (Form)
│   ├── sections/      # Bagian-bagian landing page (Hero, Features, dll)
│   ├── globals.css    # Global style & Tailwind setup
│   ├── layout.tsx     # Root layout (Provider, Navbar, Footer)
│   └── page.tsx       # Halaman utama
├── components/
│   ├── ui/            # Komponen Shadcn (Button, Card, Sheet, dll)
│   ├── Navbar.tsx     # Navigasi utama
│   ├── Footer.tsx     # Footer website
│   └── FadeIn.tsx     # Wrapper animasi scroll
├── public/
│   └── images/        # Aset gambar project
└── lib/               # Utility functions (cn, utils)
```
