'use client';

import { Sparkles, Code, Dna, BookOpen } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function AboutSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const highlights = [
    {
      icon: Dna,
      title: 'Bioengineering',
      description: 'Applied sciences background with a passion for innovation',
      color: 'from-yellow-400 to-yellow-500'
    },
    {
      icon: Code,
      title: 'Software Dev',
      description: 'Full-stack development with modern technologies',
      color: 'from-yellow-500 to-amber-500'
    },
    {
      icon: Sparkles,
      title: 'Web3 & AI',
      description: 'Exploring blockchain and AI for learning',
      color: 'from-amber-500 to-yellow-600'
    },
    {
      icon: BookOpen,
      title: 'Lifelong Learner',
      description: 'Always curious, always growing',
      color: 'from-yellow-600 to-yellow-400'
    },
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">About Me</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className={`space-y-6 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <p className="text-gray-300 text-lg leading-relaxed">
              I&apos;ve always been driven by <span className="text-yellow-400 font-semibold">innovation</span>, 
              <span className="text-yellow-400 font-semibold"> curiosity</span>, and a deep love for 
              <span className="text-yellow-400 font-semibold"> STEM</span>! With a background in bioengineering 
              and hands-on experience in software development, I&apos;ve found my passion at the powerful intersection 
              of biology and technology.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I&apos;m excited about building solutions that bridge science and software, transforming ideas into 
              tools that <span className="text-yellow-400 font-semibold">improve lives</span> and 
              <span className="text-yellow-400 font-semibold"> shape the future</span>.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              When I&apos;m not exploring the world of science and tech, you&apos;ll find me hiking new trails or 
              lost in a good book. Always open to great book recommendations!
            </p>
          </div>

          {/* Highlights Grid */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-black/50 backdrop-blur-sm border border-yellow-400/20 rounded-2xl p-6 hover:border-yellow-400/60 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,215,0,0.2)] card-hover stagger-item"
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
                  
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-400/10 to-yellow-400/5 border border-yellow-400/30 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all duration-300">
                      <Icon className="w-7 h-7 text-yellow-400" />
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2 group-hover:text-yellow-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}