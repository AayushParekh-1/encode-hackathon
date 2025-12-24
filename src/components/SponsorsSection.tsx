import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Zap, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const sponsorTiers = [
  {
    tier: 'Diamond Tier',
    icon: Sparkles,
    sponsors: ['TechCorp Global', 'InnovateLabs'],
    color: 'from-cyan-500 to-blue-600',
    glow: 'shadow-cyan-500/50',
  },
  {
    tier: 'Gold Tier',
    icon: Zap,
    sponsors: ['DevTools Inc', 'CloudForge', 'CodeMasters'],
    color: 'from-yellow-500 to-orange-600',
    glow: 'shadow-yellow-500/50',
  },
  {
    tier: 'Silver Tier',
    icon: Star,
    sponsors: ['StartupHub', 'TechVentures', 'ByteWorks', 'PixelCraft'],
    color: 'from-gray-400 to-gray-600',
    glow: 'shadow-gray-400/50',
  },
];

export default function SponsorsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.sponsors-title', {
        scrollTrigger: {
          trigger: '.sponsors-title',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
      });

      gsap.from('.sponsor-tier', {
        scrollTrigger: {
          trigger: '.sponsor-tier',
          start: 'top 80%',
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-20 bg-gradient-to-b from-red-950 via-red-900 to-red-950 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9Im5ldGhlciIgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cmVjdCB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIGZpbGw9InJnYmEoMCwgMCwgMCwgMC4yKSIvPjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9InJnYmEoMjU1LCA1MCwgNTAsIDAuMSkiLz48cmVjdCB4PSIzMCIgeT0iMzAiIHdpZHRoPSI2IiBoZWlnaHQ9IjYiIGZpbGw9InJnYmEoMjU1LCAxMDAsIDAsIDAuMSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjbmV0aGVyKSIvPjwvc3ZnPg==')] opacity-60" />

      <div className="absolute top-10 right-10 w-16 h-40 bg-red-950 border-4 border-red-900 animate-pulse" />
      <div className="absolute bottom-20 left-20 w-12 h-32 bg-red-950 border-4 border-red-900 animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-10 w-20 h-20 bg-orange-600 opacity-20 blur-2xl rounded-full animate-pulse" />
      <div className="absolute top-1/3 right-20 w-32 h-32 bg-red-600 opacity-20 blur-3xl rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <h2 className="sponsors-title text-5xl md:text-6xl font-bold text-center text-red-400 mb-4 pixel-heading">
          OUR SPONSORS
        </h2>
        <p className="text-center text-red-200 text-xl mb-16">
          Powered by industry leaders who believe in innovation
        </p>

        <div className="space-y-12">
          {sponsorTiers.map((tier, tierIndex) => (
            <div key={tierIndex} className="sponsor-tier">
              <div className="flex items-center justify-center gap-3 mb-8">
                <tier.icon className={`w-8 h-8 text-transparent bg-gradient-to-r ${tier.color} bg-clip-text`} />
                <h3 className={`text-3xl font-bold text-transparent bg-gradient-to-r ${tier.color} bg-clip-text`}>
                  {tier.tier}
                </h3>
                <tier.icon className={`w-8 h-8 text-transparent bg-gradient-to-r ${tier.color} bg-clip-text`} />
              </div>

              <div className={`grid ${tier.sponsors.length === 2 ? 'md:grid-cols-2' : tier.sponsors.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'} gap-6 max-w-5xl mx-auto`}>
                {tier.sponsors.map((sponsor, index) => (
                  <div
                    key={index}
                    className={`bg-gradient-to-br ${tier.color} p-[3px] rounded-lg hover:scale-105 transition-all duration-300 ${tier.glow} hover:shadow-2xl`}
                  >
                    <div className="bg-gray-900 rounded-lg p-8 h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className={`text-2xl font-bold text-transparent bg-gradient-to-r ${tier.color} bg-clip-text mb-2`}>
                          {sponsor}
                        </div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider">
                          {tier.tier.split(' ')[0]} Sponsor
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-red-300 text-lg mb-4">Want to sponsor MineHack 2025?</p>
          <a
            href="mailto:sponsors@minehack.com"
            className="inline-block px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold rounded-lg border-4 border-red-900 hover:from-red-500 hover:to-orange-500 transition-all duration-300 hover:scale-105 shadow-lg shadow-red-900/50"
          >
            Become a Sponsor
          </a>
        </div>
      </div>
    </section>
  );
}
