// components/WebExperience.js

import { motion } from "framer-motion";
import Logo from "@/assets/logo.svg";
import Snowfall from "react-snowfall";
import Ortabahce from "@/components/Ortabahce";
import EmailForm from "@/components/EmailForm";
import CountdownTimer from "@/components/CountdownTimer";
import Footer from "@/components/Footer";
import WavySeparator from "@/components/WavySeparator";

import Lottie from "lottie-react";
import loginAnimation from "@/assets/login.json";
import drawingAnimation from "@/assets/drawing.json";
import sendingAnimation from "@/assets/sending.json";

const reveal = {
    hidden: { y: 50, opacity: 0, scale: 0.95 },
    visible: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function WebExperience({ snowflakeImages, snowCount }) {
  return (
    <main className="overflow-y-auto overflow-x-hidden bg-[var(--color-cream)]">
    <div className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-light-blue)] via-[var(--color-light-blue)/0.5] to-sky-100 z-0" />
      
      <motion.div 
        initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, ease: "easeInOut", delay: 0.2 }}
        className="absolute z-10 bottom-0 left-1/2 -translate-x-1/2 w-[250%] max-w-none lg:w-full translate-y-[35%] lg:translate-y-[45%]"
      >
        <Ortabahce />
      </motion.div>
      
      <Snowfall
        images={snowflakeImages} 
        snowflakeCount={snowCount}
        radius={[5, 20]}
        opacity={[0.6, 0.8]}
        className="absolute inset-0 z-15 pointer-events-none"
      />

      <motion.div
          initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: "easeInOut", delay: 0.8 }}
          className="absolute z-40 left-1/2 -translate-x-1/2 top-[2vh] sm:top-[3vh]" 
      >
          <Logo className="h-16 sm:h-64 md:h-56 w-auto drop-shadow-md" /> 
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: "easeInOut", delay: 1.0 }}
        className="absolute z-30 top-[22vh] sm:top-[24vh] lg:top-[28vh] w-11/12 max-w-4xl left-1/2 -translate-x-1/2" 
      >
        <EmailForm />
      </motion.div>

      <motion.div
          initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: "easeInOut", delay: 1.2 }}
          className="absolute z-30 top-[65vh] sm:top-[68vh] lg:top-[70vh] w-full left-1/2 -translate-x-1/2"
      >
        <CountdownTimer variant="web" />
      </motion.div>

    </div>
    
    <motion.div 
      initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
      variants={{ visible: { opacity: 1, transition: { duration: 0.6, delay: 0.2 } }, hidden: { opacity: 0 } }}
      className="relative z-20 -mt-24"
    >
      <WavySeparator color="#F8F7F2" className="h-24 w-full" />
      <div className="bg-[var(--color-cream)] p-8 lg:p-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-0 sm:pt-12">
          <div className="space-y-16 lg:space-y-20">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={reveal} className="relative bg-white rounded-2xl shadow-xl p-8 sm:p-12">
              <div className="flex justify-center mb-6 md:absolute md:top-2/3 md:-translate-y-[60%] md:right-0 md:z-0 md:mb-0">
                <Lottie className="w-48 h-48 md:w-md md:h-auto" animationData={loginAnimation} />
              </div>
              <div className="text-center md:relative md:z-10 md:w-3/5 md:text-left">
                <h2 className="text-4xl font-lobster text-[var(--color-brand-red)]">E-posta ile Giriş Yap</h2>
                <p className="mt-4 text-lg font-sans text-[var(--color-dark-blue)]/90">Sadece öğrenci e-postan ile sisteme giriş yap ve tuval sayfasına geçiş bağlantını al.</p>
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={reveal} transition={{ ...reveal.visible.transition, delay: 0.2 }} className="relative bg-white rounded-2xl shadow-xl p-8 sm:p-12">
              <div className="flex justify-center mb-6 md:absolute md:top-1/2 md:-translate-y-1/2 md:left-8 md:z-0 md:mb-0">
                <Lottie className="w-48 h-48 md:w-md md:h-auto" animationData={drawingAnimation} />
              </div>
              <div className="text-center md:relative md:z-10 md:w-3/5 md:ml-auto md:text-right">
                <h2 className="text-4xl font-lobster text-[var(--color-brand-red)]">Çiz, Yaz, Karala! Mektup Senin Eserin.</h2>
                <p className="mt-4 text-lg font-sans text-[var(--color-dark-blue)]/90">Tuval sayfasında istediğin mektubu hazırlayabilirsin. Bu bir içten yeni yıl dileği olabilir, veya finallerle ilgili eğlenceli bir şaka olabilir.</p>
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={reveal} transition={{ ...reveal.visible.transition, delay: 0.4 }} className="relative bg-white rounded-2xl shadow-xl p-8 sm:p-12">
              <div className="flex justify-center mb-6 md:absolute md:top-8/15 md:-translate-y-1/2 md:right-0 md:z-0 md:mb-0">
                <Lottie className="w-48 h-48 md:w-md md:h-auto" animationData={sendingAnimation} />
              </div>
              <div className="text-center md:relative md:z-10 md:w-3/5 md:text-left">
                <h2 className="text-4xl font-lobster text-[var(--color-brand-red)]">Geri Sayım Başlasın!</h2>
                <p className="mt-4 text-lg font-sans text-[var(--color-dark-blue)]/90">Mektubunu tamamladığında, onu anonim olarak büyük havuza gönder. Yeni Yıla girdiğimiz an ise büyü başlıyor!</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>

    <Footer variant="web" />
  </main>
);
};