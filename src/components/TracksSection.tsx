import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Brain, Gamepad2, Leaf, Shield, Zap, Blocks } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const tracks = [
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Build intelligent systems and AI-powered solutions',
    color: 'from-purple-600 to-purple-800',
  },
  {
    icon: Gamepad2,
    title: 'Game Development',
    description: 'Create immersive gaming experiences and mechanics',
    color: 'from-red-600 to-red-800',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Develop eco-friendly solutions for a better planet',
    color: 'from-green-600 to-green-800',
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    description: 'Secure the digital world with innovative protection',
    color: 'from-blue-600 to-blue-800',
  },
  {
    icon: Zap,
    title: 'IoT & Hardware',
    description: 'Connect physical and digital worlds seamlessly',
    color: 'from-yellow-600 to-yellow-800',
  },
  {
    icon: Blocks,
    title: 'Open Innovation',
    description: 'Build anything that pushes boundaries',
    color: 'from-indigo-600 to-indigo-800',
  },
];

export default function TracksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tracks-title', {
        scrollTrigger: {
          trigger: '.tracks-title',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
      });

      gsap.from('.track-card', {
        scrollTrigger: {
          trigger: '.track-card',
          start: 'top 80%',
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-20 bg-gradient-to-b from-yellow-800 via-yellow-700 to-yellow-800 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0ic2FuZCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSJyZ2JhKDAsIDAsIDAsIDAuMSkiLz48Y2lyY2xlIGN4PSIxMCIgY3k9IjEwIiByPSIyIiBmaWxsPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSkiLz48Y2lyY2xlIGN4PSI2MCIgY3k9IjQwIiByPSIxLjUiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xKSIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iNzAiIHI9IjIiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNzYW5kKSIvPjwvc3ZnPg==')] opacity-40" />

      <div className="absolute top-20 right-10 w-24 h-24 bg-yellow-900 border-4 border-yellow-950 rounded" />
      <div className="absolute bottom-32 left-20 w-20 h-20 bg-yellow-900 border-4 border-yellow-950 rounded" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <h2 className="tracks-title text-5xl md:text-6xl font-bold text-center text-yellow-100 mb-4 pixel-heading">
          PROBLEM TRACKS
        </h2>
        <p className="text-center text-yellow-200 text-xl mb-16 max-w-2xl mx-auto">
          Choose your path and build solutions that matter
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tracks.map((track, index) => (
            <div
              key={index}
              className="track-card bg-gradient-to-br from-gray-700 to-gray-800 border-6 border-gray-900 rounded-lg p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl group cursor-pointer"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${track.color} rounded-lg flex items-center justify-center mb-5 border-4 border-gray-900 group-hover:scale-110 transition-transform`}>
                <track.icon className="w-9 h-9 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">{track.title}</h3>
              <p className="text-gray-300 leading-relaxed">{track.description}</p>

              <div className="mt-6 pt-6 border-t-2 border-gray-700">
                <div className="text-sm text-gray-400 font-semibold">BUILD • INNOVATE • WIN</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
