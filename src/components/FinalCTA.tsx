import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { ThermometerLogo } from './ThermometerLogo';

interface FinalCTAProps {
  onGetStarted: () => void;
  onExploreResources: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onGetStarted, onExploreResources }) => {
  return (
    <section className="relative py-14 sm:py-20 md:py-24 bg-white border-b border-slate-200 overflow-hidden">
      {/* Top Clinical Temperature Spectrum Accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FF4F4F] via-[#F97316] via-[#F59E0B] via-[#0284C7] to-[#10B981]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        {/* Authentic Original Logo */}
        <div className="flex justify-center mb-2">
          <div className="inline-flex items-center px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 shadow-2xs hover:scale-105 transition-transform duration-300">
            <ThermometerLogo size="sm" />
          </div>
        </div>

        {/* Headline */}
        <h2 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-slate-900 tracking-tight leading-tight">
          Master Clinical Microbiology Today
        </h2>

        {/* Supporting description */}
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
          Join MBBS students, NEET-PG aspirants, and clinicians using Infectiometer to bridge textbook theory, diagnostic laboratory benchwork, and bedside clinical practice.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto px-7 py-3.5 text-sm font-bold text-white bg-[#FF4F4F] hover:bg-[#E03E3E] rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg hover:-translate-y-0.5 group"
          >
            <span>Get Started with Infectiometer</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreResources}
            className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-2xs hover:-translate-y-0.5 group"
          >
            <BookOpen className="w-4 h-4 text-[#FF4F4F] group-hover:scale-110 transition-transform" />
            <span>Explore Curriculum Overview</span>
          </button>
        </div>

        {/* Trust Note */}
        <p className="text-xs text-slate-500 pt-2 font-medium">
          Curated by medical faculty · Aligned with NMC CBME Guidelines · Free Open-Access Hub available to all
        </p>

      </div>
    </section>
  );
};
