'use client'

import { useRouter } from 'next/navigation';
import EntryCard from './EntryCard';
import Lottie from 'lottie-react';
import waitingAnimation from '@/assets/login.json';

export default function PhaseContent({ currentPhase, variant = "web" }) {
  const router = useRouter();

  const getPhaseContent = () => {
    switch (currentPhase) {
      case 'pre-registration':
        return (
          <div className="text-center">
            <h2 className="text-2xl font-lobster text-white mb-4">
              Yakında Başlıyoruz!
            </h2>
            <p className="text-white/80">
              Kayıt açılışını bekleyin...
            </p>
          </div>
        );

      case 'registration':
        return <EntryCard variant={variant} />;

      case 'waiting1':
        return (
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-4">
              <Lottie animationData={waitingAnimation} loop={true} />
            </div>
            <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-lg">
              <h2 className="text-2xl font-lobster text-[var(--color-dark-blue)] mb-4">
                ⏳ Mektuplar Hazırlanıyor
              </h2>
              <p className="text-[var(--color-dark-blue)]/80 text-lg mb-2">
                Kayıt süresi sona erdi!
              </p>
              <p className="text-[var(--color-dark-blue)]/70">
                Mektuplar hazırlanıyor, çok yakında yazabileceksiniz...
              </p>
            </div>
          </div>
        );

      case 'drawing':
        return (
          <div className="text-center">
            <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-lg mb-4">
              <h2 className="text-2xl font-lobster text-[var(--color-dark-blue)] mb-4">
                ✍️ Mektup Yazma Zamanı!
              </h2>
              <p className="text-[var(--color-dark-blue)]/80 mb-4">
                Artık anonim mektubunu yazabilirsin!
              </p>
            </div>
            <button
              onClick={() => router.push('/canvas')}
              className="bg-[var(--color-brand-red)] hover:bg-[var(--color-brand-red)]/90 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg"
            >
              Mektubunu Yaz
            </button>
          </div>
        );

      case 'waiting2':
        return (
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-4">
              <Lottie animationData={waitingAnimation} loop={true} />
            </div>
            <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-lg">
              <h2 className="text-2xl font-lobster text-[var(--color-dark-blue)] mb-4">
                🎁 Mektuplar Eşleştiriliyor
              </h2>
              <p className="text-[var(--color-dark-blue)]/80 text-lg mb-2">
                Mektup yazma süresi sona erdi!
              </p>
              <p className="text-[var(--color-dark-blue)]/70">
                Mektuplar eşleştiriliyor ve yılbaşında gönderilecek...
              </p>
            </div>
          </div>
        );

      case 'finished':
        return null;

      default:
        return (
          <div className="text-center">
            <p className="text-white">Yükleniyor...</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {getPhaseContent()}
    </div>
  );
}