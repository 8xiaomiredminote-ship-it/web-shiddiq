"use client" // WAJIB ada di baris paling atas untuk animasi

import Image from "next/image";
import { motion } from "motion/react"; // Memanggil library animasi

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden">
      
      {/* 1. NAVBAR */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 shadow-sm px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">Q</div>
          <span className="text-xl font-bold text-green-800 tracking-tight">QuranAcademy</span>
        </div>
        <div className="hidden md:flex gap-8 font-medium text-sm text-gray-600">
          <a href="#" className="hover:text-green-600 transition">Beranda</a>
          <a href="#program" className="hover:text-green-600 transition">Program</a>
          <a href="#biaya" className="hover:text-green-600 transition">Biaya</a>
          <a href="#kontak" className="hover:text-green-600 transition">Kontak</a>
        </div>
        <button className="bg-green-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition">
          Mulai Belajar
        </button>
      </nav>

      {/* 2. HERO SECTION DENGAN ANIMASI */}
      <section className="relative pt-40 pb-20 px-6 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          
          {/* Animasi Muncul dari Kiri */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-6 text-center md:text-left"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight">
              Kuasai Baca Al-Qur'an <span className="text-green-600">Mudah & Cepat.</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
              Bimbingan intensif privat secara online dengan metode yang menyenangkan untuk semua usia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-green-200"
              >
                Daftar Kelas Sekarang
              </motion.button>
              <button className="border-2 border-gray-200 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition">
                Lihat Kurikulum
              </button>
            </div>
          </motion.div>

          {/* Animasi Gambar Muncul Perlahan */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative w-full h-[350px] md:h-[500px] bg-green-100 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white"
          >
             <div className="absolute inset-0 flex items-center justify-center text-green-800 font-medium">
                [Pasang Gambar Anak Mengaji di Sini]
             </div>
          </motion.div>
        </div>
      </section>

      {/* 3. FEATURES DENGAN EFEK HOVER */}
      <section id="program" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold mb-4"
          >
            Kenapa Memilih QuranAcademy?
          </motion.h2>
          <div className="w-20 h-1 bg-green-500 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Guru Bersertifikat", desc: "Pengajar profesional lulusan pesantren & universitas ternama." },
            { title: "Waktu Fleksibel", desc: "Bebas tentukan jadwal sesuai ketersediaan waktu Anda." },
            { title: "Private 1-on-1", desc: "Satu guru satu murid agar fokus dan progres lebih cepat." }
          ].map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="p-10 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-green-600 text-white rounded-2xl flex items-center justify-center mb-6 text-xl font-bold">
                {index + 1}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}