'use client'

import { motion, useReducedMotion } from "framer-motion";
import Logo from "@/assets/logo.svg";
import Snowfall from "react-snowfall";
import Ortabahce from "@/components/ui/Ortabahce";
import EntryCard from "@/components/ui/EntryCard";
import CountdownTimer from "@/components/ui/CountdownTimer";
import Footer from "@/components/ui/Footer";
import WavySeparator from "@/components/ui/WavySeparator";
import NewYearCelebration from "@/components/ui/NewYearCelebration";
import usePhaseManager, { PHASES } from '@/hooks/usePhaseManager';

import Lottie from "lottie-react";
import loginAnimation from "@/assets/login.json";
import drawingAnimation from "@/assets/drawing.json";
import sendingAnimation from "@/assets/sending.json";

const reveal = {
    hidden: { y: 50, opacity: 0, scale: 0.95 },
    visible: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function WebExperience({ snowflakeImages, snowCount }) {
  const shouldReduceMotion = useReducedMotion();
  const { currentPhase, isLoading } = usePhaseManager();

  if (currentPhase === PHASES.NEW_YEAR) {
    return <NewYearCelebration snowflakeImages={snowflakeImages} variant="web" />;
  }

  if (isLoading) {
    return (
      <div className="w-screen h-screen bg-[var(--color-light-blue)] flex items-center justify-center">
        <Logo className="w-40 animate-pulse" />
      </div>
    );
  }

  return (
    <main className="overflow-y-auto overflow-x-hidden bg-[var(--color-cream)]">
      <div className="relative w-full min-h-[600px] h-screen overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-light-blue)] via-[var(--color-light-blue)/0.5] to-sky-100 z-0" />
        
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 0 } : { y: 100, opacity: 0 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
          transition={shouldReduceMotion ? { duration: 0.3 } : { duration: 1.2, ease: "easeInOut", delay: 0.2 }}
          className="absolute z-10 bottom-0 left-1/2 -translate-x-1/2 w-[250%] max-w-none lg:w-full translate-y-[30%] sm:translate-y-[35%] lg:translate-y-[45%]"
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
          initial={shouldReduceMotion ? { opacity: 0 } : { y: 100, opacity: 0 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
          transition={shouldReduceMotion ? { duration: 0.3 } : { duration: 1, ease: "easeInOut", delay: 0.8 }}
          className="absolute z-40 left-1/2 -translate-x-1/2 top-[1vh] min-[400px]:top-[2vh] sm:top-[3vh]" 
        >
          <Logo 
            className="!h-20 min-[400px]:!h-24 sm:!h-32 md:!h-40 lg:!h-44 xl:!h-48 !w-auto drop-shadow-md" 
            style={{ height: '5rem', width: 'auto' }}
          /> 
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { y: 50, opacity: 0 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
          transition={shouldReduceMotion ? { duration: 0.3 } : { duration: 1, ease: "easeInOut", delay: 1.0 }}
          className="absolute z-30 top-[16vh] min-[400px]:top-[17vh] sm:top-[20vh] md:top-[22vh] lg:top-[26vh] w-[94%] sm:w-11/12 max-w-4xl left-1/2 -translate-x-1/2 px-2" 
        >
          <EntryCard />
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { y: 100, opacity: 0 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
          transition={shouldReduceMotion ? { duration: 0.3 } : { duration: 1, ease: "easeInOut", delay: 1.2 }}
          className="absolute z-30 top-[58vh] min-[400px]:top-[60vh] sm:top-[65vh] md:top-[68vh] lg:top-[70vh] w-full left-1/2 -translate-x-1/2"
        >
          <CountdownTimer variant="web" />
        </motion.div>
      </div>
      
      <motion.div 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, amount: 0.1 }}
        variants={{ 
          visible: { opacity: 1, transition: { duration: shouldReduceMotion ? 0.3 : 0.6, delay: shouldReduceMotion ? 0 : 0.2 } }, 
          hidden: { opacity: 0 } 
        }}
        className="relative z-20 -mt-16 sm:-mt-20 md:-mt-24"
      >
        <WavySeparator color="#F8F7F2" className="h-16 sm:h-20 md:h-24 w-full" />
        
        <div className="bg-[var(--color-cream)] p-4 sm:p-6 md:p-8 lg:p-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 md:pt-12">
            <div className="space-y-12 sm:space-y-16 lg:space-y-20">
              
              <motion.div 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true, amount: 0.3 }} 
                variants={shouldReduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : reveal} 
                className="relative bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 lg:p-12"
              >
                <div className="hidden md:flex justify-center md:absolute md:top-1/2 md:-translate-y-1/2 md:right-0 lg:-right-6 md:z-0">
                  <Lottie className="w-64 h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96" animationData={loginAnimation} loop={true} />
                </div>
                
                <div className="text-center md:relative md:z-10 md:w-full lg:w-3/5 md:text-left">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-lobster text-[var(--color-brand-red)] leading-tight">
                    Giriş Yap ve Kendini Tanıt
                  </h2> 
                  <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg font-sans text-[var(--color-dark-blue)]/90 leading-relaxed">
                    Okul e-postanla giriş yap. Mektup macerana başlamadan önce, sana yazacak kişiye ilham vermesi için 3 soruyu yanıtla. Cevapların eşleştirme sonrası e-posta ile sana iletilecek ve tuvale giriş yapabileceksin.
                  </p>
                </div>
              </motion.div>
              
              <motion.div 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true, amount: 0.3 }} 
                variants={shouldReduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : reveal} 
                className="relative bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 lg:p-12"
              >
                <div className="hidden md:flex justify-center md:absolute md:top-1/2 md:-translate-y-1/2 md:-left-2 lg:-left-2 md:z-0">
                  <Lottie className="w-64 h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96" animationData={drawingAnimation} loop={true} />
                </div>
                
                <div className="text-center md:relative md:z-10 md:w-full lg:w-3/5 md:ml-auto md:text-right">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-lobster text-[var(--color-brand-red)] leading-tight">
                    Yaratıcılığını Konuştur!
                  </h2>
                  <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg font-sans text-[var(--color-dark-blue)]/90 leading-relaxed">
                    Sana iletilen cevaplar eşliğinde tuvalde istediğin ürünü çıkarabilirsin. Bu bir içten yeni yıl dileği, veya finallerle ilgili eğlenceli bir şaka olabilir. Çiz, yaz, karala... Sınır sensin! <b>Unutma</b>, tamamen anonim!
                  </p>
                </div>
              </motion.div>

              <motion.div 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true, amount: 0.3 }} 
                variants={shouldReduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : reveal} 
                className="relative bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 lg:p-12"
              >
                <div className="hidden md:flex justify-center md:absolute md:top-1/2 md:-translate-y-1/2 md:right-0 lg:-right-6 md:z-0">
                  <Lottie className="w-64 h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96" animationData={sendingAnimation} loop={true} />
                </div>
                
                <div className="text-center md:relative md:z-10 md:w-full lg:w-3/5 md:text-left">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-lobster text-[var(--color-brand-red)] leading-tight">
                    Gönder ve Sürprizi Bekle!
                  </h2>
                  <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg font-sans text-[var(--color-dark-blue)]/90 leading-relaxed">
                    Mektubunu tamamladığında gönder. Yeni yıla girildiği an, hazırladığın mektup eşleştiğin kişiye ulaşacak ve sana da başka bir Yıldız'lıdan sürpriz bir mektup gelecek!
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      <Footer variant="web" />
    </main>
  );
}