import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Sword, Calendar, MapPin } from 'lucide-react';

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
      });

      gsap.from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      });

      gsap.from('.hero-cta', {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: 'back.out(1.7)',
      });

      gsap.from('.hero-info', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.9,
        stagger: 0.1,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-sky-400 via-sky-300 to-blue-200"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDAgTCA2MCAwIEwgNjAgNjAgTCAwIDYwIFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />

      <div className="absolute top-20 left-10 w-64 h-48 bg-green-600/20 rounded-lg border-4 border-green-700/40 floating-island" />
      <div className="absolute top-40 right-20 w-48 h-32 bg-green-600/20 rounded-lg border-4 border-green-700/40 floating-island-delayed" />
      <div className="absolute bottom-32 left-1/4 w-56 h-40 bg-green-600/20 rounded-lg border-4 border-green-700/40 floating-island" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="hero-title mb-6">
          <div className="inline-flex items-center gap-3 mb-4">
            <Sword className="w-12 h-12 text-gray-800" />
            <h1 className="text-7xl md:text-8xl font-bold text-gray-900 tracking-tight pixel-heading">
              MINEHACK
            </h1>
            <Sword className="w-12 h-12 text-gray-800" />
          </div>
          <div className="text-2xl md:text-3xl font-bold text-gray-800 tracking-wide">
            2025
          </div>
        </div>

        <p className="hero-subtitle text-xl md:text-2xl text-gray-800 mb-12 max-w-2xl mx-auto font-medium">
          Build, Mine, and Code Your Way to Victory in the Ultimate Minecraft-Themed Hackathon
        </p>

        <div className="hero-cta mb-12">
          <a
            href="https://devfolio.co"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-5 bg-green-600 hover:bg-green-700 text-white text-xl font-bold rounded-lg border-4 border-green-800 shadow-[0_8px_0_0_rgb(22,101,52)] hover:shadow-[0_4px_0_0_rgb(22,101,52)] hover:translate-y-1 transition-all duration-200"
          >
            REGISTER ON DEVFOLIO
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          <div className="hero-info flex items-center gap-3 bg-white/80 px-6 py-3 rounded-lg border-2 border-gray-700">
            <Calendar className="w-6 h-6 text-gray-800" />
            <div className="text-left">
              <div className="text-xs text-gray-600 font-semibold">DATE</div>
              <div className="text-sm font-bold text-gray-900">March 15-17, 2025</div>
            </div>
          </div>

          <div className="hero-info flex items-center gap-3 bg-white/80 px-6 py-3 rounded-lg border-2 border-gray-700">
            <MapPin className="w-6 h-6 text-gray-800" />
            <div className="text-left">
              <div className="text-xs text-gray-600 font-semibold">LOCATION</div>
              <div className="text-sm font-bold text-gray-900">Hybrid (Online + Venue)</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .floating-island {
          animation: float 6s ease-in-out infinite;
        }
        .floating-island-delayed {
          animation: float 6s ease-in-out infinite;
          animation-delay: -3s;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  );
}
