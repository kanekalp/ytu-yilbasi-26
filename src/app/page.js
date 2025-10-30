'use client'

import { useState, useEffect } from 'react';
import Logo from "@/assets/logo.svg";

import useWindowSize from '@/hooks/useWindowSize';
import useSnowflakeImages from '@/hooks/useSnowflakeImages';
import WebExperience from '@/components/ux/WebExperience';
import MobileExperience from '@/components/ux/MobileExperience';

export default function Home() {
  const snowflakeImages = useSnowflakeImages();
  const [snowCount, setSnowCount] = useState(200);
  const { isMounted, isMobile } = useWindowSize();

  useEffect(() => {
    const calculateSnowCount = () => {
      const width = window.innerWidth;
      if (width < 640) return 50; 
      if (width < 1024) return 100;
      return 200;
    };
    setSnowCount(calculateSnowCount());
    const handleResize = () => setSnowCount(calculateSnowCount());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  },[]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);


  if (!isMounted) {
    return (
      <div className="w-screen h-screen bg-[var(--color-light-blue)] flex items-center justify-center">
        <Logo className="w-40 animate-pulse" />
      </div>
    );
  }

  if (isMobile) {
    return <MobileExperience snowflakeImages={snowflakeImages} snowCount={snowCount} />;
  }

  return <WebExperience snowflakeImages={snowflakeImages} snowCount={snowCount} />;
}