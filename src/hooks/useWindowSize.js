// hooks/useWindowSize.js
'use client'

import { useState, useEffect } from 'react';

export default function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: undefined,
    height: undefined,
    isMobile: false,
    isMounted: false,
  });

  useEffect(() => {
    function handleResize() {
      const isMobile = window.innerWidth < 1024; // lg breakpoint
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: isMobile,
        isMounted: true,
      });
    }
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []); 

  return windowSize;
}