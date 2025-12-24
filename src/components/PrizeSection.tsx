import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Trophy, Award, Medal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const prizes = [
  {
    place: '1st Place',
    amount: '$25,000',
    icon: Trophy,
    color: 'text-yellow-400',
    bgColor: 'from-yellow-600 to-yellow-800',
  },
  {
    place: '2nd Place',
    amount: '$15,000',
    icon: Award,
    color: 'text-gray-300',
    bgColor: 'from-gray-500 to-gray-700',
  },
  {
    place: '3rd Place',
    amount: '$10,000',
    icon: Medal,
    color: 'text-orange-400',
    bgColor: 'from-orange-600 to-orange-800',
  },
];

export default function PrizeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isChestOpen, setIsChestOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.prize-title', {
        scrollTrigger: {
          trigger: '.prize-title',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
      });

      gsap.from('.chest-container', {
        scrollTrigger: {
          trigger: '.chest-container',
          start: 'top 75%',
        },
        scale: 0.5,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.5)',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChestClick = () => {
    if (isChestOpen) return;

    setIsChestOpen(true);

    gsap.to('.chest-lid', {
      rotateX: -45,
      transformOrigin: 'bottom',
      duration: 0.8,
      ease: 'power2.out',
    });

    gsap.from('.prize-card', {
      y: 100,
      opacity: 0,
      scale: 0.5,
      duration: 0.8,
      stagger: 0.2,
      delay: 0.5,
      ease: 'back.out(1.5)',
    });

    gsap.to('.chest-glow', {
      scale: 1.5,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-20 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9InJvY2siIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHJlY3Qgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBmaWxsPSJyZ2JhKDAsIDAsIDAsIDAuMykiLz48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSJyZ2JhKDEwMCwgMTAwLCAxMDAsIDAuMikiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjcm9jaykiLz48L3N2Zz4=')] opacity-50" />

      <div className="absolute top-10 left-10 w-32 h-32 bg-gray-700 border-4 border-gray-800 rounded-sm" />
      <div className="absolute bottom-20 right-20 w-24 h-24 bg-gray-700 border-4 border-gray-800 rounded-sm" />
      <div className="absolute top-40 right-1/4 w-20 h-20 bg-gray-700 border-4 border-gray-800 rounded-sm" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <h2 className="prize-title text-5xl md:text-6xl font-bold text-center text-yellow-400 mb-4 pixel-heading">
          TREASURE AWAITS
        </h2>
        <p className="text-center text-gray-300 text-xl mb-16">
          {isChestOpen ? 'Claim Your Reward!' : 'Click the chest to reveal the prizes'}
        </p>

        <div className="chest-container flex flex-col items-center justify-center mb-16">
          <div
            onClick={handleChestClick}
            className={`relative ${!isChestOpen ? 'cursor-pointer hover:scale-105' : ''} transition-transform duration-300`}
          >
            <div className="chest-glow absolute inset-0 bg-yellow-400 rounded-lg blur-xl opacity-50" />

            <div className="relative w-64 h-48">
              <div className="absolute bottom-0 w-64 h-32 bg-gradient-to-b from-amber-700 to-amber-900 border-8 border-amber-950 rounded-lg" />

              <div className="chest-lid absolute top-0 w-64 h-24 bg-gradient-to-b from-amber-600 to-amber-800 border-8 border-amber-950 rounded-t-lg">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-8 bg-yellow-400 border-4 border-yellow-600 rounded" />
              </div>
            </div>

            {!isChestOpen && (
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <div className="bg-gray-900 text-yellow-400 px-4 py-2 rounded border-2 border-yellow-600 text-sm font-bold animate-pulse">
                  CLICK TO OPEN
                </div>
              </div>
            )}
          </div>
        </div>

        {isChestOpen && (
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            {prizes.map((prize, index) => (
              <div
                key={index}
                className="prize-card bg-gradient-to-br from-gray-700 to-gray-800 border-6 border-gray-900 rounded-lg p-8 text-center hover:scale-105 transition-all duration-300 hover:shadow-2xl"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${prize.bgColor} rounded-full flex items-center justify-center mx-auto mb-5 border-6 border-gray-900`}>
                  <prize.icon className={`w-10 h-10 ${prize.color}`} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{prize.place}</h3>
                <div className={`text-5xl font-bold ${prize.color} mb-4`}>{prize.amount}</div>

                <div className="pt-4 border-t-2 border-gray-700">
                  <div className="text-sm text-gray-400">+ Swag & Goodies</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .chest-lid {
          transform-style: preserve-3d;
        }
      `}</style>
    </section>
  );
}
