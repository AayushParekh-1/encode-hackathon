import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Code, Trophy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-title', {
        scrollTrigger: {
          trigger: '.about-title',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
      });

      gsap.from('.signboard', {
        scrollTrigger: {
          trigger: '.signboard',
          start: 'top 75%',
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.5)',
      });

      gsap.from('.stat-card', {
        scrollTrigger: {
          trigger: '.stat-card',
          start: 'top 80%',
        },
        y: 50,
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
      className="relative min-h-screen flex items-center justify-center py-20 bg-gradient-to-b from-green-900 via-green-800 to-green-900 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9InRyZWVzIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxyZWN0IHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgZmlsbD0icmdiYSgwLDAsMCwwLjEpIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI3RyZWVzKSIvPjwvc3ZnPg==')] opacity-30" />

      <div className="absolute top-10 left-10 w-16 h-32 bg-green-950 border-4 border-green-950/50" />
      <div className="absolute top-20 right-20 w-16 h-40 bg-green-950 border-4 border-green-950/50" />
      <div className="absolute bottom-20 left-1/4 w-16 h-36 bg-green-950 border-4 border-green-950/50" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <h2 className="about-title text-5xl md:text-6xl font-bold text-center text-green-400 mb-16 pixel-heading">
          ABOUT THE EVENT
        </h2>

        <div className="signboard bg-gradient-to-b from-amber-800 to-amber-900 border-8 border-amber-950 rounded-lg p-10 mb-16 shadow-2xl relative">
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-4 h-16 bg-amber-950" />

          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-amber-100 mb-6">Welcome to MineHack 2025</h3>
            <p className="text-lg text-amber-50 leading-relaxed max-w-3xl mx-auto">
              Join us for an epic 48-hour coding adventure where creativity meets innovation.
              Whether you're a seasoned developer or just starting your journey, MineHack brings
              together builders from across the globe to craft amazing solutions, learn new skills,
              and compete for incredible prizes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="stat-card bg-amber-950/50 border-4 border-amber-950 rounded-lg p-6 text-center hover:scale-105 transition-transform">
              <Users className="w-12 h-12 text-green-400 mx-auto mb-3" />
              <div className="text-4xl font-bold text-green-400 mb-2">500+</div>
              <div className="text-amber-100 font-semibold">Participants</div>
            </div>

            <div className="stat-card bg-amber-950/50 border-4 border-amber-950 rounded-lg p-6 text-center hover:scale-105 transition-transform">
              <Code className="w-12 h-12 text-blue-400 mx-auto mb-3" />
              <div className="text-4xl font-bold text-blue-400 mb-2">6</div>
              <div className="text-amber-100 font-semibold">Problem Tracks</div>
            </div>

            <div className="stat-card bg-amber-950/50 border-4 border-amber-950 rounded-lg p-6 text-center hover:scale-105 transition-transform">
              <Trophy className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
              <div className="text-4xl font-bold text-yellow-400 mb-2">$50K+</div>
              <div className="text-amber-100 font-semibold">Prize Pool</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
