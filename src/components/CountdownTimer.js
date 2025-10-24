// components/CountdownTimer.js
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
        number: "text-white", 
        label: "text-white/70" 
      }
    : { 
        title: "text-[var(--color-dark-blue)]",
        number: "text-[var(--color-dark-blue)]", 
        label: "text-[var(--color-dark-blue)]/70" 
      };

  useEffect(() => {
    if (timeLeft.hasEnded) return;

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft.hasEnded]);

  const TimerBox = ({ value, label }) => (
    <div className={`flex flex-col items-center justify-center ${variant === 'web' ? 'bg-white/20' : 'bg-black/10'} p-3 rounded-lg w-16 h-16 sm:w-20 sm:h-20 backdrop-blur-sm`}>
      <span className={`text-2xl sm:text-3xl font-bold ${colors.number} font-sans`}>{String(value).padStart(2, '0')}</span>
      <span className={`text-xs sm:text-sm ${colors.label} font-sans`}>{label}</span>
    </div>
  );

  return (
    <div className="w-full max-w-lg mx-auto mt-6">
      <p className={`font-lobster text-center text-2xl ${colors.title} mb-4`}>
        {timeLeft.hasEnded ? "Katılım sona erdi!" : "Son katılım için kalan süre:"}
      </p>
      <div className="flex justify-center gap-2 sm:gap-4">
        <TimerBox value={timeLeft.days} label="Gün" />
        <TimerBox value={timeLeft.hours} label="Saat" />
        <TimerBox value={timeLeft.minutes} label="Dakika" />
        <TimerBox value={timeLeft.seconds} label="Saniye" />
      </div>
    </div>
  );
};