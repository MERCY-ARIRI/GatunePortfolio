'use client';

import { Briefcase, Calendar, MapPin, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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

  const experiences = [
    {
      title: 'Freelance Software Developer',
      company: 'Freelance',
      period: 'November 2024 - Present',
      location: 'Remote',
      current: true,
      color: 'from-yellow-400 to-yellow-500',
      description: [
        'Building custom software solutions for clients',
        'Full-stack development with modern technologies',
        'Web3 and blockchain integration projects',
      ],
    },
    {
      title: 'Attachee',
      company: 'Intertek Mombasa',
      period: 'April 2022',
      location: 'Mombasa, Kenya',
      color: 'from-yellow-500 to-amber-500',
      description: [
        'Industrial attachment experience',
        'Quality assurance and testing procedures',
      ],
    },
    {
      title: 'Attachee',
      company: 'Pwani Oil Group',
      period: 'January 2022 - February 2022',
      location: 'Mombasa, Kenya',
      color: 'from-amber-500 to-yellow-600',
      description: [
        'Manufacturing process exposure',
        'Quality control and production management',
      ],
    },
    {
      title: 'Brand Ambassador',
      company: 'Game Changer Marketing Agency',
      period: 'October 2020 - September 2021',
      location: 'Kenya',
      color: 'from-yellow-600 to-amber-600',
      description: [
        'Drove product sales through customer engagement',
        'Represented brands during field marketing activations',
        'Collected feedback and reported on campaign performance',
      ],
    },
    {
      title: 'Brand Representative',
      company: 'Exp Agency Africa',
      period: 'June 2018 - August 2019',
      location: 'Mombasa County, Kenya',
      color: 'from-amber-600 to-yellow-400',
      description: [
        'Engaged customers and converted interest into purchases',
        'Delivered engaging customer experiences at events',
        'Collected feedback to support campaign effectiveness',
      ],
    },
  ];

  return (
    <section 
      id="experience" 
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Experience</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto rounded-full" />
          </div>
        </div>

        {/* Desktop: Side-by-side layout */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-8">
          {/* Left: Company List */}
          <div className="space-y-2">
            {experiences.map((exp, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-full text-left px-6 py-4 rounded-xl transition-all duration-300 ${
                  activeIndex === index
                    ? 'bg-yellow-400/10 border-l-4 border-yellow-400 shadow-[0_0_20px_rgba(255,215,0,0.2)]'
                    : 'bg-black/30 border-l-4 border-transparent hover:bg-black/50 hover:border-yellow-400/30'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Briefcase className={`w-5 h-5 ${activeIndex === index ? 'text-yellow-400' : 'text-gray-400'}`} />
                  <h3 className={`font-bold text-base ${activeIndex === index ? 'text-yellow-400' : 'text-white'}`}>
                    {exp.company}
                  </h3>
                  {exp.current && (
                    <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                  )}
                </div>
                <p className={`text-sm ${activeIndex === index ? 'text-gray-300' : 'text-gray-500'}`}>
                  {exp.title}
                </p>
              </button>
            ))}
          </div>

          {/* Right: Experience Details */}
          <div className="lg:col-span-2">
            <div
              className="relative bg-black/50 backdrop-blur-sm border border-yellow-400/20 rounded-2xl p-8 hover:border-yellow-400/40 transition-all duration-300 min-h-[400px]"
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${experiences[activeIndex].color} opacity-5 rounded-2xl transition-opacity duration-300`} />

              <div className="relative z-10">
                {/* Current badge */}
                {experiences[activeIndex].current && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full mb-6">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                    <span className="text-yellow-400 text-sm font-bold">CURRENT POSITION</span>
                  </div>
                )}

                {/* Header */}
                <div className="mb-6">
                  <h3 className="text-3xl font-bold text-white mb-3">
                    {experiences[activeIndex].title}
                  </h3>
                  <p className="text-2xl text-yellow-400 font-semibold mb-4">
                    {experiences[activeIndex].company}
                  </p>

                  {/* Meta info */}
                  <div className="flex flex-wrap gap-6 text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      <span className="text-base">{experiences[activeIndex].period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      <span className="text-base">{experiences[activeIndex].location}</span>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent mb-6" />

                {/* Description */}
                <ul className="space-y-4">
                  {experiences[activeIndex].description.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-gray-300 text-base leading-relaxed"
                    >
                      <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet: Stacked Cards */}
        <div className="lg:hidden space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative bg-black/50 backdrop-blur-sm border border-yellow-400/20 rounded-2xl p-6 hover:border-yellow-400/60 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,215,0,0.2)] stagger-item"
              style={{ animationDelay: `${0.6 + index * 0.1}s` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />

              <div className="relative z-10">
                {/* Current badge */}
                {exp.current && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-yellow-400/10 border border-yellow-400/30 rounded-full mb-4">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                    <span className="text-yellow-400 text-xs font-bold">CURRENT</span>
                  </div>
                )}

                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400/10 to-yellow-400/5 border border-yellow-400/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all duration-300">
                    <Briefcase className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-yellow-400 font-semibold text-base">
                      {exp.company}
                    </p>
                  </div>
                </div>

                {/* Meta info */}
                <div className="flex flex-col gap-2 mb-4 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent mb-4" />

                {/* Description */}
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-gray-300 text-sm flex items-start gap-3 leading-relaxed">
                      <span className="text-yellow-400 mt-1">▹</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}