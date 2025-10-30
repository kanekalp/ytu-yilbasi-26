// components/ui/CountdownTimer.js
'use client'

import { useState, useEffect } from 'react';

const targetDate = new Date(2025, 11, 25, 0, 0, 0);

const calculateTimeLeft = () => {
  const now = new Date();
  const difference = targetDate - now;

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
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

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
    if (timeLeft.hasEnded) return;

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft.hasEnded]);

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
          {timeLeft.hasEnded ? "Katılım sona erdi!" : "Son katılım için kalan süre:"}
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