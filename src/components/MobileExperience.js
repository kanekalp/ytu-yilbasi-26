// components/MobileExperience.js
'use client'

import { AnimatePresence, motion } from "framer-motion";
import Logo from "@/assets/logo.svg";
import Snowfall from "react-snowfall";
import { useState, useMemo, useEffect } from 'react';
import Ortabahce from "@/components/Ortabahce";
import EmailForm from "@/components/EmailForm";
import CountdownTimer from "@/components/CountdownTimer";
import Footer from "@/components/Footer";
import Lottie from "lottie-react";
import loginAnimation from "@/assets/login.json";
import drawingAnimation from "@/assets/drawing.json";
import sendingAnimation from "@/assets/sending.json";
import useSnowflakeImages from "@/hooks/useSnowflakeImages";

export default function MobileExperience({ snowCount }) {
  const snowflakeImages = useSnowflakeImages();
  
  const enableIntroSlidesOverride = true; 

  const [hasSeenIntro, setHasSeenIntro] = useState(false);
  const [[page, direction], setPage] = useState([0, 0]);
  const [isDragging, setIsDragging] = useState(false);
  const [showIntro, setShowIntro] = useState(false);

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


  const paginate = (newPage) => {
    const nextPage = Math.max(0, Math.min(newPage, 4));
    if (page === 4 && nextPage < 4) return; 
    
    if (nextPage !== page) {
      setPage([nextPage, nextPage > page ? 1 : -1]);
      if (nextPage === 4 && showIntro) {
         localStorage.setItem('hasSeenYTUIntro', 'true');
      }
    }
  };
  
  const cardContentVariants = {
      enter: (direction) => ({ y: direction > 0 ? 30 : -30, opacity: 0, scale: 0.95 }),
      center: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut", delay: 0.1 } },
      exit: (direction) => ({ y: direction < 0 ? 30 : -30, opacity: 0, scale: 0.95, transition: { duration: 0.3, ease: "easeIn" } }),
  };

  const pages = [
    <div key="hero" className="w-full h-full flex flex-col items-center justify-start relative overflow-hidden"> 
      <Snowfall
              images={snowflakeImages} 
              snowflakeCount={snowCount}
              radius={[5, 20]}
              opacity={[0.6, 0.8]}
              className="absolute inset-0 z-15 pointer-events-none"
            />      
      <Logo className="w-40 sm:w-48 drop-shadow-md z-40 mt-16 sm:mt-20" /> 
      <Ortabahce className="absolute z-10 bottom-0 left-1/2 -translate-x-1/2 w-[350%] max-w-none translate-y-[10%]" /> 
      <div className="absolute bottom-24 sm:bottom-28 text-center text-[var(--color-dark-blue)]/70 animate-bounce z-30"> 
        <span className="font-sans text-sm">Yukarı Kaydır</span>
        <svg xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mx-auto">
          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
        </svg>
      </div>
    </div>,

    <div key="card1" className="w-full h-full flex items-center justify-center p-8 overflow-hidden relative bg-white/80 backdrop-blur-md">
        <motion.div 
            className="relative z-10 flex flex-col items-center justify-center text-center"
            custom={direction} variants={cardContentVariants} initial="enter" animate="center" exit="exit"
        >
            <Lottie className="w-48 h-48 opacity-90 mb-6" animationData={loginAnimation} />
            <div>
            <h2 className="text-4xl font-lobster text-[var(--color-brand-red)]">E-posta ile Giriş Yap</h2>
            <p className="mt-4 text-lg font-sans text-[var(--color-dark-blue)]/90">Sadece öğrenci e-postan ile sisteme giriş yap ve tuval sayfasına geçiş bağlantını al.</p>
            <button onClick={() => paginate(page + 1)} className="mt-8 bg-[var(--color-brand-red)] text-white font-semibold px-6 py-2 rounded-md hover:bg-[var(--color-brand-red)]/90 transition-colors">Devam Et</button>
            <p className="mt-2 text-xs font-sans text-[var(--color-dark-blue)]/60">veya aşağı kaydır</p>
            </div>
        </motion.div>
    </div>,

     <div key="card2" className="w-full h-full flex items-center justify-center p-8 overflow-hidden relative bg-white/80 backdrop-blur-md">
        <motion.div 
            className="relative z-10 flex flex-col items-center justify-center text-center"
            custom={direction} variants={cardContentVariants} initial="enter" animate="center" exit="exit"
        >
            <Lottie className="w-48 h-48 opacity-90 mb-6" animationData={drawingAnimation} />
            <div>
            <h2 className="text-4xl font-lobster text-[var(--color-brand-red)]">Çiz, Yaz, Karala! Mektup Senin Eserin.</h2>
            <p className="mt-4 text-lg font-sans text-[var(--color-dark-blue)]/90">Tuval sayfasında istediğin mektubu hazırlayabilirsin. Bu bir içten yeni yıl dileği olabilir...</p>
            <button onClick={() => paginate(page + 1)} className="mt-8 bg-[var(--color-brand-red)] text-white font-semibold px-6 py-2 rounded-md hover:bg-[var(--color-brand-red)]/90 transition-colors">Devam Et</button>
             <p className="mt-2 text-xs font-sans text-[var(--color-dark-blue)]/60">veya aşağı kaydır</p>
            </div>
        </motion.div>
    </div>,
    
    <div key="card3" className="w-full h-full flex items-center justify-center p-8 overflow-hidden relative bg-white/80 backdrop-blur-md">
        <motion.div 
            className="relative z-10 flex flex-col items-center justify-center text-center"
            custom={direction} variants={cardContentVariants} initial="enter" animate="center" exit="exit"
        >
            <Lottie className="w-48 h-48 opacity-90 mb-6" animationData={sendingAnimation} />
            <div>
            <h2 className="text-4xl font-lobster text-[var(--color-brand-red)]">Geri Sayım Başlasın!</h2>
            <p className="mt-4 text-lg font-sans text-[var(--color-dark-blue)]/90">Mektubunu tamamladığında, onu anonim olarak büyük havuza gönder...</p>
            <button onClick={() => paginate(page + 1)} className="mt-8 bg-[var(--color-brand-red)] text-white font-semibold px-6 py-2 rounded-md hover:bg-[var(--color-brand-red)]/90 transition-colors">Devam Et</button>
             <p className="mt-2 text-xs font-sans text-[var(--color-dark-blue)]/60">veya aşağı kaydır</p>
            </div>
        </motion.div>
    </div>,
    
    <div 
      key="final" 
      className="w-full h-full flex flex-col items-center justify-start relative overflow-hidden" 
    >
      <Snowfall
              images={snowflakeImages} 
              snowflakeCount={snowCount}
              radius={[5, 20]}
              opacity={[0.6, 0.8]}
              className="absolute inset-0 z-15 pointer-events-none"
            />      
      <Ortabahce className="absolute z-10 bottom-0 left-1/2 -translate-x-1/2 w-[350%] max-w-none translate-y-[10%]" /> 
      <div className="w-full max-w-md px-4 pt-16 space-y-4 z-20 flex-grow flex flex-col justify-center"> 
          <EmailForm variant="mobile" />
          <CountdownTimer variant="mobile" /> 
      </div>
      <div className="w-full z-20 mt-auto">
          <Footer variant="mobile" /> 
      </div>
    </div>
  ];

  const slideVariants = {
    enter: (direction) => ({ y: direction > 0 ? "100%" : "-100%" }),
    center: { y: 0 },
    exit: (direction) => ({ y: direction < 0 ? "100%" : "-100%" }),
  };

  const handleDragStart = () => {
      if (page === pages.length - 1 && !showIntro) return;
      setIsDragging(true);
  };

  const handleDragEnd = (event, info) => {
    setIsDragging(false); 
    if (page === pages.length - 1 && !showIntro) return; 

    const offset = info.offset.y;
    const velocity = info.velocity.y;
    const swipeThreshold = 80;
    const velocityThreshold = 400;

    if (offset < -swipeThreshold || velocity < -velocityThreshold) {
      if (page < pages.length - 1) paginate(page + 1);
    } else if (offset > swipeThreshold || velocity > velocityThreshold) {
      if (page > 0) paginate(page - 1);
    }
  };


  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <AnimatePresence>
         {(page === 0 || page === 4 || !showIntro) && (
            <motion.div 
               key="background-gradient"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.5 }}
               className="absolute inset-0 bg-gradient-to-b from-[var(--color-light-blue)] via-[var(--color-light-blue)/0.5] to-sky-100 z-0" 
            />
         )}
      </AnimatePresence>
      <Snowfall 
        images={snowflakeImages} 
        snowflakeCount={snowCount} 
        className={`absolute inset-0 pointer-events-none z-10`} 
      />

      {showIntro ? (
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={page} 
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            drag={page === pages.length - 1 ? false : "y"} 
            dragConstraints={{ top: 0, bottom: 0 }}
            onDragStart={handleDragStart} 
            onDragEnd={handleDragEnd}
            className="absolute inset-0 z-20 cursor-grab active:cursor-grabbing"
          >
            {pages[page]}
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="absolute inset-0 z-20">
            {pages[pages.length - 1]}
        </div>
      )}

      {showIntro && page < pages.length - 1 && (
        <motion.div 
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col space-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: isDragging ? 1 : 0 }} 
          transition={{ duration: 0.2 }}
        >
          {pages.map((_, i) => {
             const isActive = i === page;
             const isLightBg = page > 0 && page < 4;
             const activeColor = isLightBg ? 'bg-[var(--color-dark-blue)]' : 'bg-white';
             const inactiveColor = isLightBg ? 'bg-[var(--color-dark-blue)]/50' : 'bg-white/50';
             
             return (
                <button
                  key={i}
                  onClick={() => paginate(i)} 
                  disabled={i === pages.length - 1} 
                  className={`w-2 h-2 rounded-full transition-all ${
                    isActive ? `${activeColor} scale-125 shadow-md` : inactiveColor
                  }`}
                  aria-label={`Go to page ${i + 1}`}
                />
             );
          })}
        </motion.div>
      )}

    </div>
  );
};