'use client'

import { useState, useEffect } from 'react';
import usePhaseManager, { PHASES } from '@/hooks/usePhaseManager';

const calculateTimeLeft = (targetDate, currentTime) => {
  if (!currentTime) return null;
  
  const difference = targetDate - currentTime;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, hasEnded: true };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    hasEnded: false,
  };
};

export default function CountdownTimer({ variant = "web" }) {
  const { currentPhase, currentTime, PHASE_DATES } = usePhaseManager();
  const [timeLeft, setTimeLeft] = useState(null);
  const [localTime, setLocalTime] = useState(currentTime);

  const colors = variant === "web"
    ? { 
        title: "text-white",
        titleBg: "bg-white/10",
        number: "text-white", 
        label: "text-white/70",
        boxBg: "bg-white/20"
      }
    : { 
        title: "text-[var(--color-dark-blue)]",
        titleBg: "bg-white/40",
        number: "text-[var(--color-dark-blue)]", 
        label: "text-[var(--color-dark-blue)]/70",
        boxBg: "bg-white/60"
      };

  useEffect(() => {
    if (currentTime) {
      setLocalTime(currentTime);
    }
  }, [currentTime]);

  useEffect(() => {
    if (!localTime || !currentPhase) return;

    let targetDate;
    
    switch(currentPhase) {
      case PHASES.REGISTRATION:
        targetDate = PHASE_DATES.REGISTRATION_END;
        break;
      case PHASES.DRAWING:
        targetDate = PHASE_DATES.DRAWING_END;
        break;
      default:
        return;
    }

    setTimeLeft(calculateTimeLeft(targetDate, localTime));

    const timer = setInterval(() => {
      setLocalTime(prev => new Date(prev.getTime() + 1000));
    }, 1000);

    return () => clearInterval(timer);
  }, [currentPhase, localTime, PHASE_DATES]);

  useEffect(() => {
    if (!localTime || !currentPhase) return;

    let targetDate;
    
    switch(currentPhase) {
      case PHASES.REGISTRATION:
        targetDate = PHASE_DATES.REGISTRATION_END;
        break;
      case PHASES.DRAWING:
        targetDate = PHASE_DATES.DRAWING_END;
        break;
      default:
        return;
    }

    setTimeLeft(calculateTimeLeft(targetDate, localTime));
  }, [localTime, currentPhase, PHASE_DATES]);

  if (currentPhase === PHASES.WAITING_1 || currentPhase === PHASES.WAITING_2 || currentPhase === PHASES.NEW_YEAR) {
    return null;
  }

  if (!timeLeft) return null;

  const getCountdownText = () => {
    if (currentPhase === PHASES.REGISTRATION) {
      return timeLeft.hasEnded ? "Kayıt süresi sona erdi!" : "Kayıt için kalan süre:";
    } else if (currentPhase === PHASES.DRAWING) {
      return timeLeft.hasEnded ? "Mektup hazırlama süresi sona erdi!" : "Mektup hazırlamak için kalan süre:";
    }
    return "";
  };

  const TimerBox = ({ value, label }) => (
    <div className={`flex flex-col items-center justify-center ${colors.boxBg} p-2.5 rounded-lg w-14 h-14 sm:w-16 sm:h-16 backdrop-blur-md shadow-lg`}>
      <span className={`text-xl sm:text-2xl font-bold ${colors.number} font-sans leading-none`}>
        {String(value).padStart(2, '0')}
      </span>
      <span className={`text-[10px] sm:text-xs ${colors.label} font-sans mt-0.5`}>
        {label}
      </span>
    </div>
  );

  return (
    <div className="w-full max-w-lg mx-auto px-4">
      <div className={`${colors.titleBg} backdrop-blur-md rounded-2xl p-4 shadow-xl`}>
        <p className={`font-lobster text-center text-lg sm:text-xl ${colors.title} mb-3`}>
          {getCountdownText()}
        </p>
        <div className="flex justify-center gap-2 sm:gap-3">
          <TimerBox value={timeLeft.days} label="Gün" />
          <TimerBox value={timeLeft.hours} label="Saat" />
          <TimerBox value={timeLeft.minutes} label="Dakika" />
          <TimerBox value={timeLeft.seconds} label="Saniye" />
        </div>
      </div>
    </div>
  );
}