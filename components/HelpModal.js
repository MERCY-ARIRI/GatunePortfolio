'use client';

import { X, MessageCircle, Mail } from 'lucide-react';
import { useEffect } from 'react';
import HelpFAQPreview from './HelpFAQPreview';

export default function HelpModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/90 backdrop-blur-md flex justify-center items-center z-50 p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-3xl bg-black border-2 border-yellow-400/30 shadow-[0_0_50px_rgba(255,215,0,0.3)] text-white overflow-hidden animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative gradient */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

        {/* Header */}
        <div className="bg-gradient-to-b from-yellow-400/10 to-transparent border-b border-yellow-400/20 px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400/20 to-yellow-400/5 border-2 border-yellow-400/40 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,215,0,0.3)] pulse-glow">
              <MessageCircle className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Help & FAQ</h2>
              <p className="text-sm text-gray-400">Get answers to common questions</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-black/50 border border-yellow-400/30 flex items-center justify-center text-gray-400 hover:text-yellow-400 hover:border-yellow-400/60 hover:bg-yellow-400/10 transition-all hover:scale-110"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[75vh] custom-scrollbar">
          {/* Title Section */}
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold mb-4">
              <span className="gradient-text">Have Questions About My Work?</span>
            </h3>
            <p className="text-gray-300 text-base max-w-2xl mx-auto">
              Browse through frequently asked questions or reach out directly. I&apos;m here to help!
            </p>
          </div>

          {/* FAQ Section */}
          <div className="mb-8">
            <HelpFAQPreview />
          </div>

          {/* Footer */}
          <div className="text-center pt-8 border-t border-yellow-400/20">
            <p className="text-gray-400 text-sm mb-4">
              Can&apos;t find what you&apos;re looking for?
            </p>
            <a 
              href="mailto:ariri691@gmail.com" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition-all shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] hover:scale-105"
            >
              <Mail className="w-4 h-4" />
              Email Me Directly
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}