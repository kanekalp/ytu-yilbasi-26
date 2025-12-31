'use client'

import { useState, useEffect } from 'react';

const PHASE_DATES = {
  REGISTRATION_END: new Date('2036-08-12T23:59:59'),
  WAITING_1_END: new Date('2025-12-18T23:59:59'),
  DRAWING_END: new Date('2071-08-26T23:59:59'),
  WAITING_2_END: new Date('2026-01-01T00:00:00'),
  NEW_YEAR: new Date('2026-01-01T00:00:00')
};

export const PHASES = {
  REGISTRATION: 'registration',
  WAITING_1: 'waiting_1',
  DRAWING: 'drawing',
  WAITING_2: 'waiting_2',
  NEW_YEAR: 'new_year'
};

export default function usePhaseManager() {
  const [currentPhase, setCurrentPhase] = useState(null);
  const [currentTime, setCurrentTime] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCurrentTime = async () => {
    try {
      const response = await fetch('https://worldtimeapi.org/api/timezone/Europe/Istanbul');
      const data = await response.json();
      return new Date(data.datetime);
    } catch (error) {
      console.error('Zaman API hatası:', error);
      return new Date();
    }
  };

  const determinePhase = (now) => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const testPhase = urlParams.get('phase');
      
      if (testPhase && Object.values(PHASES).includes(testPhase)) {
        return testPhase;
      }
    }

    if (now < PHASE_DATES.REGISTRATION_END) {
      return PHASES.REGISTRATION;
    } else if (now < PHASE_DATES.WAITING_1_END) {
      return PHASES.WAITING_1;
    } else if (now < PHASE_DATES.DRAWING_END) {
      return PHASES.DRAWING;
    } else if (now < PHASE_DATES.WAITING_2_END) {
      return PHASES.WAITING_2;
    } else {
      return PHASES.NEW_YEAR;
    }
  };

  useEffect(() => {
    const initializePhase = async () => {
      const time = await fetchCurrentTime();
      setCurrentTime(time);
      setCurrentPhase(determinePhase(time));
      setIsLoading(false);
    };

    initializePhase();

    const interval = setInterval(async () => {
      const time = await fetchCurrentTime();
      setCurrentTime(time);
      setCurrentPhase(determinePhase(time));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return { currentPhase, currentTime, isLoading, PHASE_DATES, PHASES };
}