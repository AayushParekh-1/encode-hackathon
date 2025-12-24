import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isExploding, setIsExploding] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-content', {
        scrollTrigger: {
          trigger: '.cta-content',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
      });

      gsap.from('.creeper', {
        scrollTrigger: {
          trigger: '.creeper',
          start: 'top 80%',
        },
        scale: 0,
        rotation: -180,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.5)',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCreeperClick = () => {
    if (isExploding) return;
    setIsExploding(true);

    gsap.to('.creeper', {
      scale: 1.2,
      duration: 0.1,
      yoyo: true,
      repeat: 3,
    });

    setTimeout(() => {
      gsap.to('.explosion-particle', {
        x: () => Math.random() * 400 - 200,
        y: () => Math.random() * 400 - 200,
        opacity: 0,
        scale: 0,
        duration: 0.8,
        ease: 'power2.out',
      });

      gsap.to('.creeper', {
        scale: 0,
        opacity: 0,
        duration: 0.3,
      });

      gsap.to('.explosion-flash', {
        opacity: 1,
        duration: 0.1,
        onComplete: () => {
          gsap.to('.explosion-flash', {
            opacity: 0,
            duration: 0.3,
          });
        },
      });
    }, 400);

    setTimeout(() => {
      window.open('https://devfolio.co', '_blank');
    }, 1200);
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-20 bg-gradient-to-b from-gray-900 via-black to-gray-900 overflow-hidden"
    >
      <div className="explosion-flash fixed inset-0 bg-white opacity-0 pointer-events-none z-50" />

      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-2 h-2 bg-white opacity-50 rounded-full animate-pulse" />
        <div className="absolute top-40 right-40 w-1 h-1 bg-white opacity-40 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-1/3 w-2 h-2 bg-white opacity-30 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-20 w-1 h-1 bg-white opacity-50 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="cta-content mb-12">
          <h2 className="text-5xl md:text-7xl font-bold text-green-400 mb-6 pixel-heading">
            READY TO JOIN?
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Your adventure begins here. Click the creeper to register for MineHack 2025 and start building your legacy!
          </p>
        </div>

        <div className="relative inline-block">
          {isExploding && (
            <>
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="explosion-particle absolute top-1/2 left-1/2 w-4 h-4 bg-orange-500 rounded-sm"
                  style={{
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              ))}
            </>
          )}

          <div
            onClick={handleCreeperClick}
            className={`creeper relative ${!isExploding ? 'cursor-pointer hover:scale-110' : ''} transition-transform duration-300`}
          >
            <div className="w-48 h-64 bg-green-600 border-8 border-green-800 rounded-lg relative overflow-hidden group">
              <div className="absolute inset-4 grid grid-cols-4 grid-rows-8 gap-1">
                <div className="col-start-2 col-span-2 bg-black rounded-sm" />
                <div className="col-start-2 col-span-2 bg-black rounded-sm" />
                <div className="col-start-2 bg-black rounded-sm" />
                <div className="col-start-3 bg-black rounded-sm" />
                <div className="col-start-2 bg-black rounded-sm" />
                <div className="col-start-3 bg-black rounded-sm" />
                <div className="col-start-2 col-span-2 bg-black rounded-sm" />
                <div className="col-start-1 bg-black rounded-sm" />
                <div className="col-start-4 bg-black rounded-sm" />
              </div>

              {!isExploding && (
                <div className="absolute inset-0 bg-green-400 opacity-0 group-hover:opacity-20 transition-opacity" />
              )}
            </div>

            {!isExploding && (
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <div className="bg-gray-900 text-green-400 px-6 py-3 rounded-lg border-2 border-green-600 font-bold animate-bounce">
                  CLICK ME!
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-20 pt-12 border-t border-gray-800">
          <p className="text-gray-500 text-sm mb-4">Follow us for updates</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Discord</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
          </div>
          <p className="text-gray-600 text-xs mt-8">© 2025 MineHack. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
