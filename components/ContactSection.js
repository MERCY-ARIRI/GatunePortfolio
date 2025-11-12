'use client';

import { Mail, Linkedin, MapPin, Github, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function ContactSection() {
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

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: 'ariri691@gmail.com',
      href: 'mailto:ariri691@gmail.com',
      color: 'from-yellow-400 to-yellow-500',
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      value: 'Connect with me',
      href: 'https://www.linkedin.com/in/mercy-ariri-ba829b272/',
      color: 'from-yellow-500 to-amber-500',
    },
    {
      icon: Github,
      title: 'GitHub',
      value: 'View my projects',
      href: 'https://github.com/MERCYGATUNE',
      color: 'from-amber-500 to-yellow-600',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Nairobi, Kenya',
      href: null,
      color: 'from-yellow-600 to-yellow-400',
    },
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Let&apos;s Connect</span>
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto rounded-full mb-8" />
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              Always open to new opportunities and collaborations! Let&apos;s create something amazing together.
            </p>
          </div>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            const isClickable = method.href !== null;
            const Component = isClickable ? 'a' : 'div';
            const props = isClickable ? { href: method.href, target: method.title !== 'Email' && method.title !== 'Location' ? '_blank' : undefined, rel: 'noopener noreferrer' } : {};

            return (
              <Component
                key={index}
                {...props}
                className={`group relative bg-black/50 backdrop-blur-sm border border-yellow-400/20 rounded-2xl p-6 transition-all duration-300 text-center ${isClickable ? 'hover:border-yellow-400/60 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,215,0,0.2)] cursor-pointer' : ''} card-hover stagger-item`}
                style={{ animationDelay: `${0.6 + index * 0.1}s` }}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-yellow-400/10 to-yellow-400/5 border border-yellow-400/30 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all duration-300">
                    <Icon className="w-8 h-8 text-yellow-400" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-yellow-400 transition-colors">
                    {method.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {method.value}
                  </p>
                </div>
              </Component>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className={`text-center bg-gradient-to-r from-yellow-400/10 via-yellow-400/5 to-yellow-400/10 border border-yellow-400/20 rounded-2xl p-12 transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to start a project?
          </h3>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            I&apos;m currently available for freelance work. If you have a project that you want to get started, think you need my help with something, or just fancy saying hey, then get in touch.
          </p>
          <a
            href="mailto:ariri691@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition-all shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_40px_rgba(255,215,0,0.6)] hover:scale-105"
          >
            <Send className="w-5 h-5" />
            Send Me a Message
          </a>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-yellow-400/10 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 Mercy Ariri. Built with <span className="text-yellow-400">❤</span> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </section>
  );
}