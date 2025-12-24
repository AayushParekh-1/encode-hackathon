import { useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        gsap.to('.loading-screen', {
          opacity: 0,
          duration: 0.8,
          onComplete: onLoadingComplete,
        });
      }, 500);
    }
  }, [progress, onLoadingComplete]);

  return (
    <div className="loading-screen fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
      <div className="relative mb-8">
        <div className="w-32 h-32 border-8 border-green-600/30 relative">
          <div
            className="absolute inset-0 bg-gradient-to-br from-green-600 to-green-800 transition-all duration-300"
            style={{ clipPath: `inset(${100 - Math.min(progress, 100)}% 0 0 0)` }}
          />
          <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="border border-green-600/20" />
            ))}
          </div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-green-400 text-2xl font-bold mb-2 pixel-text">
          {Math.floor(Math.min(progress, 100))}%
        </p>
        <p className="text-gray-400 text-sm tracking-wider">Loading Minecraft Hackathon...</p>
      </div>
    </div>
  );
}
