'use client';

import { useEffect, useRef, useState } from 'react';
import { Code, Cpu, Sparkles, Blocks, Dna, Layout } from 'lucide-react';

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animatedLevels, setAnimatedLevels] = useState({});
  const [activeCategory, setActiveCategory] = useState('all');

  const skillCategories = [
    { id: 'all', name: 'All Skills', icon: Sparkles },
    { id: 'blockchain', name: 'Blockchain', icon: Blocks },
    { id: 'ai', name: 'AI & Prompt', icon: Cpu },
    { id: 'development', name: 'Development', icon: Code },
    { id: 'bio', name: 'Bioengineering', icon: Dna },
    { id: 'frontend', name: 'Frontend', icon: Layout },
  ];

  const skills = [
    { 
      name: 'Blockchain', 
      level: 90, 
      category: 'blockchain',
      color: 'from-yellow-400 via-yellow-500 to-amber-500',
      icon: Blocks
    },
    { 
      name: 'Generative AI', 
      level: 85, 
      category: 'ai',
      color: 'from-amber-500 via-yellow-600 to-yellow-500',
      icon: Cpu
    },
    { 
      name: 'Prompt Engineering', 
      level: 88, 
      category: 'ai',
      color: 'from-yellow-500 via-amber-600 to-yellow-400',
      icon: Sparkles
    },
    { 
      name: 'Software Development', 
      level: 92, 
      category: 'development',
      color: 'from-yellow-400 via-amber-500 to-yellow-600',
      icon: Code
    },
    { 
      name: 'Bioengineering', 
      level: 85, 
      category: 'bio',
      color: 'from-yellow-600 via-amber-600 to-yellow-500',
      icon: Dna
    },
    { 
      name: 'Front-End Development', 
      level: 90, 
      category: 'frontend',
      color: 'from-yellow-500 via-yellow-400 to-amber-500',
      icon: Layout
    },
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate progress bars
          skills.forEach((skill, index) => {
            setTimeout(() => {
              setAnimatedLevels(prev => ({
                ...prev,
                [skill.name]: skill.level
              }));
            }, 200 + index * 100);
          });
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-transparent via-yellow-400/5 to-transparent"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Skills & Expertise</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto rounded-full mb-8" />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise and professional capabilities
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className={`flex flex-wrap justify-center gap-3 mb-16 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-yellow-400 text-black shadow-[0_0_30px_rgba(255,215,0,0.4)] scale-105'
                    : 'bg-black/50 text-gray-400 border border-yellow-400/20 hover:border-yellow-400/40 hover:text-yellow-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => {
            const SkillIcon = skill.icon;
            return (
              <div
                key={skill.name}
                className={`group relative bg-black/50 backdrop-blur-sm border border-yellow-400/20 rounded-2xl p-6 hover:border-yellow-400/60 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,215,0,0.3)] card-hover stagger-item`}
                style={{ animationDelay: `${0.6 + index * 0.1}s` }}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />

                <div className="relative z-10">
                  {/* Icon and Skill header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400/10 to-yellow-400/5 border border-yellow-400/30 flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all duration-300">
                        <SkillIcon className="w-6 h-6 text-yellow-400" />
                      </div>
                      <h3 className="text-white font-bold text-lg group-hover:text-yellow-400 transition-colors">
                        {skill.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-yellow-400 font-bold text-2xl tabular-nums">
                        {animatedLevels[skill.name] || 0}
                      </span>
                      <span className="text-yellow-400/60 text-sm">%</span>
                    </div>
                  </div>

                  {/* Progress bar container */}
                  <div className="relative w-full h-3 bg-gray-900/50 rounded-full overflow-hidden border border-yellow-400/10 mb-4">
                    {/* Background glow */}
                    <div 
                      className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-transparent"
                      style={{ 
                        width: `${animatedLevels[skill.name] || 0}%`,
                        transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    />
                    
                    {/* Progress bar */}
                    <div
                      className={`absolute inset-y-0 left-0 bg-gradient-to-r ${skill.color} rounded-full shadow-[0_0_10px_rgba(255,215,0,0.5)] transition-all duration-1500 ease-out relative overflow-hidden`}
                      style={{ 
                        width: `${animatedLevels[skill.name] || 0}%`,
                        transitionDelay: `${index * 100}ms`
                      }}
                    >
                      {/* Shimmer effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                  </div>

                  {/* Skill level description */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-gray-400 text-xs">
                      {skill.level >= 90 ? '🔥 Expert Level' : 
                       skill.level >= 85 ? '⭐ Advanced Proficiency' : 
                       '✨ Proficient Level'}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* No skills message for filtered view */}
        {filteredSkills.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No skills found in this category</p>
          </div>
        )}

        {/* Summary Stats */}
        <div className={`mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center p-6 bg-black/30 border border-yellow-400/20 rounded-2xl">
            <div className="text-4xl font-bold text-yellow-400 mb-2">6+</div>
            <div className="text-gray-400 text-sm">Core Skills</div>
          </div>
          <div className="text-center p-6 bg-black/30 border border-yellow-400/20 rounded-2xl">
            <div className="text-4xl font-bold text-yellow-400 mb-2">88%</div>
            <div className="text-gray-400 text-sm">Average Proficiency</div>
          </div>
          <div className="text-center p-6 bg-black/30 border border-yellow-400/20 rounded-2xl">
            <div className="text-4xl font-bold text-yellow-400 mb-2">5+</div>
            <div className="text-gray-400 text-sm">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}