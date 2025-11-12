'use client';

import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import HelpModal from './HelpModal';

export default function HelpButton() {
  const [open, setOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Delay button appearance for smoother page load
    const timer = setTimeout(() => setIsVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Hide Help button on sign-in and sign-up pages
  if (pathname.startsWith('/sign-in') || pathname.startsWith('/sign-up')) {
    return null;
  }

  return (
    <>
      {/* Floating Ask button */}
      <button
        onClick={() => setOpen(true)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`fixed bottom-8 right-8 flex items-center gap-3 bg-black text-yellow-400 border-2 border-yellow-400 rounded-full font-bold shadow-[0_0_20px_rgba(255,215,0,0.4)] hover:shadow-[0_0_40px_rgba(255,215,0,0.7)] hover:scale-110 transition-all duration-300 z-50 overflow-hidden backdrop-blur-sm ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        style={{
          width: isHovered ? 'auto' : '64px',
          paddingRight: isHovered ? '24px' : '0',
          paddingTop: '16px',
          paddingBottom: '16px',
        }}
      >
        {/* Icon container */}
        <div className="w-16 h-8 flex items-center justify-center flex-shrink-0">
          <MessageCircle 
            size={24} 
            className={`text-yellow-400 transition-transform duration-300 ${isHovered ? 'rotate-12' : ''}`}
          />
        </div>
        
        {/* Text */}
        <span
          className="whitespace-nowrap text-base font-bold transition-all duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            width: isHovered ? 'auto' : '0',
          }}
        >
          Ask Me Anything
        </span>

        {/* Pulse effect */}
        <span className="absolute inset-0 rounded-full bg-yellow-400 opacity-0 group-hover:opacity-10 transition-opacity" />
      </button>

      {/* Help Modal */}
      <HelpModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}