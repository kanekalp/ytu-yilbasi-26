// components/ui/EntryCard.js
'use client'

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function EntryCard({ variant = "web" }) {

  const formContent = (
    <div className="bg-white/95 backdrop-blur-sm rounded-lg sm:rounded-xl shadow-2xl p-4 sm:p-6 lg:p-8 text-center text-[var(--color-dark-blue)]">
      <h2 className="text-xl min-[400px]:text-2xl sm:text-3xl lg:text-4xl font-lobster text-[var(--color-dark-blue)] leading-tight">
        Bu Yılbaşı, Bir Yıldızlı'ya Anonim Bir Tebessüm Gönder!
      </h2>
      
      <p className="mt-2 sm:mt-3 text-sm min-[400px]:text-base sm:text-lg text-[var(--color-dark-blue)]/80 max-w-xl mx-auto font-sans leading-snug sm:leading-relaxed">
        Hazırladığın anonim mektup rastgele bir YTÜ öğrencisine ulaşsın, sana da başka birinden sürpriz bir mektup gelsin! Başlamak için okul e-postanla giriş yap.
      </p>
      
      <div className="mt-4 sm:mt-6 lg:mt-8 max-w-xs mx-auto">
        <Link href="/questions">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-[var(--color-brand-red)] text-white font-bold px-4 sm:px-6 py-2.5 sm:py-3 rounded-md hover:bg-[var(--color-brand-red)]/90 transition-colors transform text-base sm:text-lg"
          >
            YTÜ E-postası ile Giriş Yap
          </motion.button>
        </Link>
      </div>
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