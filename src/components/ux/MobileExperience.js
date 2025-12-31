'use client'

import { AnimatePresence, motion } from "framer-motion";
import Logo from "@/assets/logo.svg";
import Snowfall from "react-snowfall";
import { useState, useEffect } from 'react';
import Ortabahce from "@/components/ui/Ortabahce";
import EntryCard from "@/components/ui/EntryCard";
import CountdownTimer from "@/components/ui/CountdownTimer";
import Footer from "@/components/ui/Footer";
import NewYearCelebration from "@/components/ui/NewYearCelebration";
import usePhaseManager, { PHASES } from '@/hooks/usePhaseManager';
import Lottie from "lottie-react";
import loginAnimation from "@/assets/login.json";
import drawingAnimation from "@/assets/drawing.json";
import sendingAnimation from "@/assets/sending.json";
import useSnowflakeImages from "@/hooks/useSnowflakeImages";

export default function MobileExperience({ snowCount }) {
  const snowflakeImages = useSnowflakeImages();
  const { currentPhase, isLoading } = usePhaseManager();
  const enableIntroSlidesOverride = true; 
  const [hasSeenIntro, setHasSeenIntro] = useState(false);
  const [[page, direction], setPage] = useState([0, 0]);
  const [isDragging, setIsDragging] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  const [showIndicators, setShowIndicators] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const introSeen = localStorage.getItem('hasSeenYTUIntro') === 'true';
      setHasSeenIntro(introSeen);
      setShowIntro(enableIntroSlidesOverride || !introSeen); 
      if (!enableIntroSlidesOverride && introSeen) {
        setPage([4, 0]);
      }
    }
  }, [enableIntroSlidesOverride]);

  if (currentPhase === PHASES.NEW_YEAR) {
    return <NewYearCelebration snowflakeImages={snowflakeImages} variant="mobile" />;
  }

  if (isLoading) {
    return (
      <div className="w-screen h-screen bg-[var(--color-light-blue)] flex items-center justify-center">
        <Logo className="w-40 animate-pulse" />
      </div>
    );
  }

  const paginate = (newPage) => {
    const nextPage = Math.max(0, Math.min(newPage, 4));
    if (page === 4 && nextPage < 4) return; 
    
    if (nextPage !== page) {
      setPage([nextPage, nextPage > page ? 1 : -1]);
      setShowIndicators(true);
      setTimeout(() => setShowIndicators(false), 1500);
      if (nextPage === 4 && showIntro) {
        localStorage.setItem('hasSeenYTUIntro', 'true');
      }
    }
  };
  
  const contentVariants = {
    enter: (direction) => ({ 
      y: direction > 0 ? 50 : -50, 
      opacity: 0 
    }),
    center: { 
      y: 0, 
      opacity: 1, 
      transition: { 
        duration: 0.5, 
        ease: [0.25, 0.1, 0.25, 1] 
      } 
    },
    exit: (direction) => ({ 
      y: direction < 0 ? 50 : -50, 
      opacity: 0, 
      transition: { 
        duration: 0.3, 
        ease: [0.25, 0.1, 0.25, 1] 
      } 
    }),
  };

  const infoSlides = [
    {
      animation: loginAnimation,
      title: "Giriş Yap ve Kendini Tanıt",
      description: "Okul e-postanla giriş yap. Mektup macerana başlamadan önce, sana yazacak kişiye ilham vermesi için 3 soruyu yanıtla. Cevapların eşleştirme sonrası e-posta ile sana iletilecek ve tuvale giriş yapabileceksin."
    },
    {
      animation: drawingAnimation,
      title: "Yaratıcılığını Konuştur!",
      description: "Sana iletilen cevaplar eşliğinde tuvalde istediğin ürünü çıkarabilirsin. Bu bir içten yeni yıl dileği, veya finallerle ilgili eğlenceli bir şaka olabilir. Çiz, yaz, karala... Sınır sensin! Unutma, tamamen anonim!"
    },
    {
      animation: sendingAnimation,
      title: "Gönder ve Sürprizi Bekle!",
      description: "Mektubunu tamamladığında gönder. Yeni yıla girildiği an, hazırladığın mektup eşleştiğin kişiye ulaşacak ve sana da başka bir Yıldız'lıdan sürpriz bir mektup gelecek!"
    }
  ];

  const handleDragEnd = (event, info) => {
    setIsDragging(false); 
    if (page === 4) return; 

    const offset = info.offset.y;
    const velocity = info.velocity.y;
    const swipeThreshold = 60;
    const velocityThreshold = 300;

    if (offset < -swipeThreshold || velocity < -velocityThreshold) {
      if (page < 4) paginate(page + 1);
    } else if (offset > swipeThreshold || velocity > velocityThreshold) {
      if (page > 0) paginate(page - 1);
    }
  };

  const handleDragStart = () => {
    setIsDragging(true);
    setShowIndicators(true);
  };

  return (
    <div className={`relative w-screen ${page === 4 ? 'h-auto min-h-screen' : 'h-screen overflow-hidden'} overflow-x-hidden`}>
      <AnimatePresence mode="wait">
        {(page === 0 || page === 4) && (
          <motion.div 
            key="gradient-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-gradient-to-b from-[var(--color-light-blue)] via-[var(--color-light-blue)/0.5] to-sky-100 z-0" 
          />
        )}
        
        {page >= 1 && page <= 3 && (
          <motion.div
            key="white-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-white z-0"
          />
        )}
      </AnimatePresence>

      <div className={`relative z-10 w-full ${page === 4 ? 'min-h-screen' : 'h-full'}`}>
        {showIntro ? (
          <>
            <AnimatePresence mode="wait">
              {page === 0 && (
                <motion.div
                  key="hero"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex flex-col items-center justify-start h-screen overflow-x-hidden"
                  drag="y"
                  dragConstraints={{ top: 0, bottom: 0 }}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                >
                  <Snowfall
                    images={snowflakeImages} 
                    snowflakeCount={snowCount}
                    radius={[5, 15]}
                    opacity={[0.6, 0.8]}
                    className="absolute inset-0 pointer-events-none"
                  />
                  
                  <motion.div
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <Logo className="w-36 h-auto drop-shadow-md mt-12" />
                  </motion.div>
                  
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320%] translate-y-[8%]"
                  >
                    <Ortabahce />
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="absolute bottom-20 text-center text-[var(--color-dark-blue)]/80 z-30"
                  >
                    <motion.span 
                      className="font-sans text-sm font-medium block mb-2"
                      animate={{ 
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        delay: 1.5,
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      Yukarı Kaydır
                    </motion.span>
                    
                    <motion.div className="relative flex flex-col items-center">
                      {[0, 1, 2].map((index) => (
                        <motion.svg 
                          key={index}
                          xmlns="http://www.w3.org/2000/svg" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          strokeWidth={2.5} 
                          stroke="currentColor" 
                          className="w-6 h-6 absolute"
                          animate={{ 
                            y: [-8, -20],
                            opacity: [0.3, 0],
                            scale: [0.8, 1.1]
                          }}
                          transition={{
                            delay: 1.5 + (index * 0.2),
                            duration: 1.2,
                            repeat: Infinity,
                            repeatDelay: 0.4,
                            ease: [0.45, 0, 0.55, 1]
                          }}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                        </motion.svg>
                      ))}
                      
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        strokeWidth={2.5} 
                        stroke="currentColor" 
                        className="w-6 h-6"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                      </svg>
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {page >= 1 && page <= 3 && (
              <div className="absolute inset-0 flex items-center justify-center h-screen">
                <motion.div
                  drag="y"
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={0.1}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  className="w-full h-full flex items-center justify-center px-6 py-8 touch-pan-y"
                >
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={page}
                      custom={direction}
                      variants={contentVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="flex flex-col items-center justify-center text-center max-w-md"
                    >
                      <Lottie 
                        className="w-40 h-40 mb-4" 
                        animationData={infoSlides[page - 1].animation} 
                        loop={true}
                      />
                      
                      <h2 className="text-2xl sm:text-3xl font-lobster text-[var(--color-brand-red)] mb-3 leading-tight px-2">
                        {infoSlides[page - 1].title}
                      </h2>
                      
                      <p className="text-sm sm:text-base font-sans text-[var(--color-dark-blue)]/90 leading-relaxed mb-5 px-4">
                        {infoSlides[page - 1].description}
                      </p>
                      
                      <button 
                        onClick={() => paginate(page + 1)} 
                        className="bg-[var(--color-brand-red)] text-white font-semibold px-8 py-3 rounded-lg hover:bg-[var(--color-brand-red)]/90 active:scale-95 transition-all shadow-md"
                      >
                        Devam Et
                      </button>
                      
                      <p className="mt-3 text-xs font-sans text-[var(--color-dark-blue)]/60">
                        veya aşağı kaydır
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>
            )}

            <AnimatePresence mode="wait">
              {page === 4 && (
                <motion.div
                  key="final"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative min-h-screen overflow-x-hidden"
                >
                  <Snowfall
                    images={snowflakeImages} 
                    snowflakeCount={snowCount}
                    radius={[5, 15]}
                    opacity={[0.6, 0.8]}
                    className="absolute inset-0 pointer-events-none z-5"
                  />
                  
                  <div className="relative min-h-screen">
                    <motion.div
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="absolute top-16 left-0 right-0 z-30 px-4"
                    >
                      <div className="w-full max-w-md mx-auto">
                        <EntryCard variant="mobile" />
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320%] translate-y-[8%] z-10"
                    >
                      <Ortabahce />
                    </motion.div>
                    
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="absolute bottom-24 left-0 right-0 z-20 px-4"
                    >
                      <CountdownTimer variant="mobile" />
                    </motion.div>
                  </div>
                  
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="relative z-40"
                  >
                    <Footer variant="mobile" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <div className="relative min-h-screen overflow-x-hidden">
            <Snowfall
              images={snowflakeImages} 
              snowflakeCount={snowCount}
              radius={[5, 15]}
              opacity={[0.6, 0.8]}
              className="absolute inset-0 pointer-events-none z-5"
            />
            
            <div className="relative min-h-screen">
              <div className="absolute top-16 left-0 right-0 z-30 px-4">
                <div className="w-full max-w-md mx-auto">
                  <EntryCard variant="mobile" />
                </div>
              </div>
              
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320%] translate-y-[8%] z-10">
                <Ortabahce />
              </div>
              
              <div className="absolute bottom-24 left-0 right-0 z-20 px-4">
                <CountdownTimer variant="mobile" />
              </div>
            </div>
            
            <div className="relative z-40">
              <Footer variant="mobile" />
            </div>
          </div>
        )}
      </div>

      {showIntro && page >= 0 && page <= 3 && (
        <motion.div 
          className="fixed right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col space-y-3"
          initial={{ opacity: 0, x: 10 }}
          animate={{ 
            opacity: (isDragging || showIndicators) ? 1 : 0, 
            x: 0 
          }}
          transition={{ duration: 0.3 }}
        >
          {[0, 1, 2, 3].map((i) => {
            const isActive = i === page;
            
            return (
              <motion.button
                key={i}
                onClick={() => paginate(i)}
                animate={{
                  scale: isActive ? 1.25 : 1,
                }}
                transition={{ duration: 0.3 }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  isActive 
                    ? 'bg-[var(--color-brand-red)] shadow-md' 
                    : page >= 1 && page <= 3
                      ? 'bg-[var(--color-dark-blue)]/30 hover:bg-[var(--color-dark-blue)]/50'
                      : 'bg-white/50 hover:bg-white/70'
                }`}
                aria-label={`Go to page ${i + 1}`}
              />
            );
          })}
        </motion.div>
      )}
    </div>
  );
}