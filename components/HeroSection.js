'use client';

import { Github, Linkedin, Mail, ChevronDown, Play, X } from 'lucide-react';
import { useState } from 'react';

export default function HeroSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const scrollToProfile = () => {
    document.getElementById('hero-profile')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openVideo = () => {
    setIsVideoOpen(true);
  };

  const closeVideo = () => {
    setIsVideoOpen(false);
  };

  return (
    <>
      {/* VIEW 1: Full screen hero with large name */}
      <section id="hero-main" className="relative h-screen w-full">
        <div className="relative h-full w-full">
          {/* Full-screen image */}
          <img
            src="/gatune.jpg"
            alt="Mercy Ariri"
            className="w-full h-full object-cover object-center"
          />
          
          {/* Dark overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
          
          {/* Animated grid pattern overlay */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `linear-gradient(rgba(255, 215, 0, 0.2) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255, 215, 0, 0.2) 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
              animation: 'gridMove 20s linear infinite'
            }}
          />
          
          {/* Large name with animations */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            <div className="text-center px-4">
              <h1 
                className="text-7xl sm:text-8xl md:text-9xl lg:text-[14rem] font-black text-white drop-shadow-2xl tracking-tight leading-none mb-2 animate-fade-in"
                style={{
                  textShadow: '0 0 40px rgba(255, 215, 0, 0.3)',
                  animation: 'float 6s ease-in-out infinite'
                }}
              >
                MERCY
              </h1>
              <h1 
                className="text-7xl sm:text-8xl md:text-9xl lg:text-[14rem] font-black text-yellow-400 drop-shadow-2xl tracking-tight leading-none animate-fade-in"
                style={{
                  textShadow: '0 0 60px rgba(255, 215, 0, 0.5)',
                  animation: 'float 6s ease-in-out infinite 0.5s',
                  animationDelay: '0.2s'
                }}
              >
                ARIRI
              </h1>
              
              {/* Video Button */}
              <div className="mt-8 flex justify-center">
                <button
                  onClick={openVideo}
                  className="group relative px-8 py-4 bg-yellow-400/10 border-2 border-yellow-400/30 rounded-full flex items-center gap-3 hover:bg-yellow-400/20 hover:border-yellow-400/50 transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,215,0,0.3)] backdrop-blur-sm cursor-pointer"
                >
                  <Play className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform" />
                  <span className="text-yellow-400 font-semibold text-lg">Learn More About Me</span>
                </button>
              </div>

              <div className="mt-12 flex flex-col items-center gap-3">
                <p className="text-xl sm:text-2xl md:text-3xl text-gray-200 font-light animate-pulse">
                  Scroll to discover
                </p>
                <button 
                  onClick={scrollToProfile}
                  className="w-12 h-12 rounded-full bg-yellow-400/10 border-2 border-yellow-400/30 flex items-center justify-center hover:bg-yellow-400/20 hover:border-yellow-400/50 transition-all hover:scale-110 shadow-[0_0_15px_rgba(255,215,0,0.3)] backdrop-blur-sm animate-bounce cursor-pointer"
                  aria-label="Scroll to profile"
                >
                  <ChevronDown className="w-6 h-6 text-yellow-400" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-20px);
            }
          }

          @keyframes gridMove {
            0% {
              transform: translate(0, 0);
            }
            100% {
              transform: translate(50px, 50px);
            }
          }
        `}</style>
      </section>

      {/* Video Modal - Portrait/TikTok style */}
      {isVideoOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm animate-fade-in p-4"
          onClick={closeVideo}
        >
          <button
            onClick={closeVideo}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-yellow-400/10 border-2 border-yellow-400/30 flex items-center justify-center hover:bg-yellow-400/20 hover:border-yellow-400/50 transition-all hover:scale-110 shadow-[0_0_15px_rgba(255,215,0,0.3)] backdrop-blur-sm z-10"
            aria-label="Close video"
          >
            <X className="w-6 h-6 text-yellow-400" />
          </button>

          <div 
            className="relative w-auto rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(255,215,0,0.4)]"
            style={{ height: '80vh' }}
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src="/mercy-interview.mp4"
              controls
              autoPlay
              className="h-full w-auto object-contain"
              style={{ maxWidth: '90vw' }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}

      {/* VIEW 2: Profile content section */}
      <section 
        id="hero-profile"
        className="relative min-h-screen w-full flex items-center py-20"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-black">
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-yellow-400/5 to-transparent" />
          
          {/* Grid pattern */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `linear-gradient(rgba(255, 215, 0, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255, 215, 0, 0.1) 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }}
          />
          
          {/* Gradient orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        {/* Content */}
        <div className="relative z-10 w-full">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              
              {/* Left: Text Content */}
              <div className="text-center lg:text-left">
                {/* Mobile profile image */}
                <div className="mb-8 inline-block lg:hidden animate-fade-in">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 p-1 shadow-[0_0_30px_rgba(255,215,0,0.4)] animate-pulse">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src="/gatune.jpg"
                        alt="Mercy Ariri"
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </div>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-lg animate-fade-in">
                  Mercy Ariri
                </h1>
                <p className="text-xl sm:text-2xl lg:text-3xl text-yellow-400 font-semibold mb-8 drop-shadow-lg animate-fade-in" style={{ animationDelay: '0.1s' }}>
                  Applied Bioengineer | Software Engineer | Web3 Enthusiast
                </p>
                
                <p className="text-gray-300 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  Driven by innovation, curiosity, and a deep love for STEM. Building solutions at the 
                  powerful intersection of biology and technology, transforming ideas into tools that 
                  improve lives and shape the future.
                </p>

                {/* Social links */}
                <div className="flex items-center justify-center lg:justify-start gap-4 mb-10 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  <a
                    href="mailto:ariri691@gmail.com"
                    className="w-14 h-14 rounded-full bg-yellow-400/10 border-2 border-yellow-400/30 flex items-center justify-center hover:bg-yellow-400/20 hover:border-yellow-400/50 transition-all hover:scale-110 shadow-[0_0_15px_rgba(255,215,0,0.3)] backdrop-blur-sm"
                  >
                    <Mail className="w-6 h-6 text-yellow-400" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/mercy-ariri-ba829b272/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-full bg-yellow-400/10 border-2 border-yellow-400/30 flex items-center justify-center hover:bg-yellow-400/20 hover:border-yellow-400/50 transition-all hover:scale-110 shadow-[0_0_15px_rgba(255,215,0,0.3)] backdrop-blur-sm"
                  >
                    <Linkedin className="w-6 h-6 text-yellow-400" />
                  </a>
                  <a
                    href="https://github.com/MERCYGATUNE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-full bg-yellow-400/10 border-2 border-yellow-400/30 flex items-center justify-center hover:bg-yellow-400/20 hover:border-yellow-400/50 transition-all hover:scale-110 shadow-[0_0_15px_rgba(255,215,0,0.3)] backdrop-blur-sm"
                  >
                    <Github className="w-6 h-6 text-yellow-400" />
                  </a>
                </div>

                {/* CTA buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <a
                    href="#contact"
                    className="px-10 py-4 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition-all shadow-[0_0_20px_rgba(255,215,0,0.4)] hover:shadow-[0_0_40px_rgba(255,215,0,0.6)] hover:scale-105 text-lg"
                  >
                    Get In Touch
                  </a>
                  <a
                    href="#experience"
                    className="px-10 py-4 bg-transparent text-yellow-400 border-2 border-yellow-400 font-bold rounded-full hover:bg-yellow-400/10 transition-all text-lg"
                  >
                    View My Work
                  </a>
                </div>
              </div>

              {/* Right: Desktop profile image */}
              <div className="hidden lg:flex justify-center items-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
                <div className="relative">
                  <div className="absolute inset-0 bg-yellow-400/20 rounded-full blur-3xl animate-pulse" />
                  
                  <div className="relative w-80 h-80 xl:w-96 xl:h-96 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 p-2 shadow-[0_0_60px_rgba(255,215,0,0.5)] animate-pulse">
                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-black/20">
                      <img
                        src="/gatune.jpg"
                        alt="Mercy Ariri"
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <a 
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <div className="flex flex-col items-center gap-2 animate-bounce hover:scale-110 transition-transform">
            <span className="text-yellow-400 text-sm font-semibold drop-shadow-lg">
              Continue exploring
            </span>
            <ChevronDown className="w-8 h-8 text-yellow-400 drop-shadow-lg" />
          </div>
        </a>
      </section>
    </>
  );
}