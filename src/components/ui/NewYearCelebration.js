'use client'

import { useEffect, useState, useMemo } from 'react';
import Confetti from 'react-confetti';
import { Fireworks } from '@fireworks-js/react';
import useWindowSize from '@/hooks/useWindowSize';
import Logo from "@/assets/logo.svg";
import Ortabahce from "@/components/ui/Ortabahce";
import Footer from "@/components/ui/Footer";
import Snowfall from "react-snowfall";
import { motion } from "framer-motion";

export default function NewYearCelebration({ snowflakeImages, variant = "web" }) {
  const { width, height } = useWindowSize();
  const [showConfetti, setShowConfetti] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const fireworksOptions = useMemo(() => ({
    rocketsPoint: {
      min: 0,
      max: 100
    },
    hue: {
      min: 0,
      max: 360
    },
    delay: {
      min: isMobile ? 40 : 20,
      max: isMobile ? 80 : 40
    },
    speed: 2,
    acceleration: 1.05,
    friction: 0.95,
    gravity: 1.5,
    particles: isMobile ? 40 : 70,
    trace: 3,
    explosion: isMobile ? 4 : 5,
    autoresize: true,
    brightness: {
      min: 50,
      max: 80
    },
    decay: {
      min: 0.015,
      max: 0.03
    },
    mouse: {
      click: false,
      move: false,
      max: 1
    }
  }), [isMobile]);

  const snowCount = useMemo(() => {
    if (isMobile) return 50;
    if (width < 1024) return 100;
    return 150;
  }, [isMobile, width]);

  const confettiCount = useMemo(() => {
    return isMobile ? 150 : 350;
  }, [isMobile]);

  if (variant === "web") {
    return (
      <main className="relative overflow-x-hidden bg-[#0a1128]">
        <div className="fixed inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1128] via-[#1a2147] to-[#2a3858]" />
          
          <Fireworks
            options={fireworksOptions}
            style={{
              width: '100%',
              height: '100%',
              position: 'absolute',
              top: 0,
              left: 0
            }}
          />
        </div>
        
        <Snowfall
          images={snowflakeImages} 
          snowflakeCount={snowCount}
          radius={[5, 15]}
          opacity={[0.5, 0.7]}
          wind={[-0.5, 1.5]}
          speed={[0.5, 1.5]}
          className="fixed inset-0 z-5 pointer-events-none"
        />

        {showConfetti && (
          <Confetti
            width={width}
            height={height}
            numberOfPieces={confettiCount}
            recycle={false}
            gravity={0.3}
            colors={['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8']}
            className="fixed inset-0 z-10"
          />
        )}

        <div className="relative z-20">
          <div className="relative w-full h-screen">
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
              className="absolute z-40 left-1/2 -translate-x-1/2 top-[1vh] min-[400px]:top-[2vh] sm:top-[3vh]"
            >
              <Logo 
                className="!h-20 min-[400px]:!h-24 sm:!h-32 md:!h-40 lg:!h-44 xl:!h-48 !w-auto drop-shadow-2xl" 
                style={{ height: '5rem', width: 'auto' }}
              /> 
            </motion.div>

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
              className="absolute z-30 left-1/2 -translate-x-1/2 top-[25vh] sm:top-[30vh] w-full px-4"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-8 max-w-2xl mx-auto border border-white/20">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-lobster text-white text-center leading-tight mb-4">
                  🎉 Mutlu Yıllar! 🎉
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-white/90 text-center font-sans leading-relaxed">
                  2026 yılının size sağlık, mutluluk ve başarılar getirmesi dileğiyle...
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="absolute z-10 bottom-0 left-1/2 -translate-x-1/2 w-[250%] max-w-none lg:w-full translate-y-[30%] sm:translate-y-[35%] lg:translate-y-[45%]"
              style={{ overflow: 'visible' }}
            >
              <div style={{ overflow: 'visible' }}>
                <Ortabahce />
              </div>
            </motion.div>
          </div>

          <div className="h-32 md:h-40 lg:h-48" />

          <div className="relative z-30 -mt-40 md:-mt-48 lg:-mt-56">
            <Footer variant="web" noPadding={true} />
          </div>
        </div>
      </main>
    );
  }

  // mobil
  return (
    <div className="relative overflow-x-hidden bg-[#0a1128]">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1128] via-[#1a2147] to-[#2a3858]" />
        
        <Fireworks
          options={fireworksOptions}
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0
          }}
        />
      </div>
      
      <Snowfall
        images={snowflakeImages} 
        snowflakeCount={snowCount}
        radius={[5, 12]}
        opacity={[0.5, 0.7]}
        wind={[-0.5, 1.5]}
        speed={[0.5, 1.5]}
        className="fixed inset-0 z-5 pointer-events-none"
      />

      {showConfetti && (
        <Confetti
          width={width}
          height={height}
          numberOfPieces={confettiCount}
          recycle={false}
          gravity={0.3}
          colors={['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8']}
          className="fixed inset-0 z-10"
        />
      )}

      <div className="relative z-20">
        <div className="relative min-h-screen">
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute top-12 left-1/2 -translate-x-1/2 z-30"
          >
            <Logo className="w-36 h-auto drop-shadow-2xl" />
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute top-[30%] left-0 right-0 z-30 px-4"
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 max-w-md mx-auto border border-white/20">
              <h1 className="text-3xl sm:text-4xl font-lobster text-white text-center leading-tight mb-4">
                🎉 Mutlu Yıllar! 🎉
              </h1>
              <p className="text-base sm:text-lg text-white/90 text-center font-sans leading-relaxed">
                2026 yılının size sağlık, mutluluk ve başarılar getirmesi dileğiyle...
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320%] translate-y-[8%] z-10"
            style={{ overflow: 'visible' }}
          >
            <div style={{ overflow: 'visible' }}>
              <Ortabahce />
            </div>
          </motion.div>
        </div>

        <div className="h-24" />

        <div className="relative z-30 -mt-32">
          <Footer variant="mobile" noPadding={true} />
        </div>
      </div>
    </div>
  );
}