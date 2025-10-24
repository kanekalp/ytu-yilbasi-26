// components/EmailForm.js
'use client'

import { motion } from 'framer-motion';

export default function EmailForm({ variant = "web" }) {

  const formContent = (
    <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-6 sm:p-8 text-center text-[var(--color-dark-blue)]">
      <h2 className="text-3xl sm:text-4xl font-lobster text-[var(--color-dark-blue)]">
        Bu Yılbaşı, Birine Anonim Bir Tebessüm Gönder!
      </h2>
      <p className="mt-3 text-base sm:text-lg text-[var(--color-dark-blue)]/80 max-w-xl mx-auto font-sans">
        Kimden geldiği bilinmeyen, tamamen sana ait çizim ve yazılarla dolu bir mektup, rastgele bir YTÜ öğrencisine yeni yıl neşesi taşıyacak.
      </p>
      <form className="mt-6 flex flex-col sm:flex-row gap-2 max-w-lg mx-auto">
        <input 
          type="email" 
          placeholder="Giriş bağlantısı almak için e-postanı gir" 
          required
          className="flex-grow px-4 py-3 rounded-md border-0 bg-white text-[var(--color-dark-blue)] ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[var(--color-brand-red)] transition-shadow font-sans"
        />
        <button 
          type="submit" 
          className="bg-[var(--color-brand-red)] text-white font-bold px-5 py-3 rounded-md hover:bg-[var(--color-brand-red)]/90 transition-colors transform hover:scale-105"
          aria-label="Gönder"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5 mx-auto">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </form>
    </div>
  );

  if (variant === "web") {
    return (
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut", delay: 1.0 }}
        className="w-full"
      >
        {formContent}
      </motion.div>
    );
  }

  return (
    <div className="w-full">
      {formContent}
    </div>
  );
}