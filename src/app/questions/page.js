// app/questions/page.js
'use client'

import { Suspense } from 'react';
import Footer from '@/components/ui/Footer';
import QuestionFormContent from '@/components/forms/QuestionFormContent';

const LoadingFallback = () => (
  <div className="flex-grow flex items-center justify-center">
    <p className="text-xl font-sans text-[var(--color-dark-blue)] animate-pulse">Durum kontrol ediliyor...</p>
  </div>
);

export default function QuestionsPage() {
  return (
    <main className="min-h-screen flex flex-col overflow-x-hidden bg-[var(--color-cream)] relative font-sans">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-light-blue)] via-[var(--color-light-blue)/0.5] to-[var(--color-cream)] z-0" />
      
      <Suspense fallback={<LoadingFallback />}>
        <QuestionFormContent />
      </Suspense>

      <Footer variant="web" />
    </main>
  );
}