'use client';

import { GraduationCap, Award, Calendar } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function EducationSection() {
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

  const education = [
    {
      degree: 'Applied AI Skills for Developers',
      institution: 'Moringa School',
      period: 'July 2025 - August 2025',
      type: 'Certification',
      color: 'from-yellow-400 to-yellow-500',
      featured: true,
    },
    {
      degree: 'Computer Software Engineering',
      institution: 'Moringa School',
      period: 'February 2024 - August 2024',
      type: 'Certificate',
      color: 'from-yellow-500 to-amber-500',
      featured: true,
    },
    {
      degree: 'Front-End Development',
      institution: 'Frost and Grey',
      period: 'September 2023 - October 2023',
      type: 'Certificate',
      color: 'from-amber-500 to-yellow-600',
    },
    {
      degree: 'Bachelor of Applied Science - Bioengineering and Biomedical Engineering',
      institution: 'Jomo Kenyatta University of Agriculture and Technology',
      period: 'August 2018 - December 2022',
      type: 'Degree',
      color: 'from-yellow-600 to-amber-600',
      featured: true,
    },
    {
      degree: 'High School Diploma',
      institution: 'Aga Khan High School, Mombasa',
      period: 'January 2014 - November 2017',
      type: 'Diploma',
      color: 'from-amber-600 to-yellow-400',
    },
  ];

  return (
    <section 
      id="education" 
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-yellow-400/5 to-transparent"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Education</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto rounded-full" />
          </div>
        </div>

        {/* Education grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className={`group relative bg-black/50 backdrop-blur-sm border border-yellow-400/20 rounded-2xl p-8 hover:border-yellow-400/60 transition-all duration-300 ${edu.featured ? 'lg:scale-105' : ''} hover:scale-105 hover:shadow-[0_0_30px_rgba(255,215,0,0.2)] card-hover stagger-item`}
              style={{ animationDelay: `${0.6 + index * 0.1}s` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-400/10 to-yellow-400/5 border border-yellow-400/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all duration-300">
                    {edu.type === 'Degree' ? (
                      <GraduationCap className="w-7 h-7 text-yellow-400" />
                    ) : (
                      <Award className="w-7 h-7 text-yellow-400" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`inline-block px-3 py-1 bg-gradient-to-r ${edu.color} bg-opacity-10 text-gray-950 text-xs font-bold rounded-full border border-yellow-400/30`}>
                        {edu.type.toUpperCase()}
                      </span>
                      {edu.featured && (
                        <span className="inline-block px-3 py-1 bg-yellow-400/10 text-yellow-400 text-xs font-bold rounded-full border border-yellow-400/30">
                          FEATURED
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-white font-bold text-lg mb-2 group-hover:text-yellow-400 transition-colors leading-tight">
                      {edu.degree}
                    </h3>
                  </div>
                </div>

                {/* Institution */}
                <p className="text-yellow-400 font-semibold text-base mb-3 flex items-start gap-2">
                  <span className="mt-1">📍</span>
                  <span>{edu.institution}</span>
                </p>

                {/* Period */}
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{edu.period}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}