import React, { useState } from 'react';
import { Mail, MapPin, Phone, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { ThermometerLogo } from './ThermometerLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAuth }) => {
  const [activeNotice, setActiveNotice] = useState<string | null>(null);

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs relative overflow-hidden">
      {/* Top Clinical Temperature Spectrum Indicator */}
      <div className="h-1 w-full bg-gradient-to-r from-[#FF4F4F] via-[#F97316] via-[#F59E0B] via-[#0284C7] to-[#10B981]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        {/* Main 4/5-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 mb-10 sm:mb-12">
          
          {/* Col 1: Platform Logo & Description */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-4">
            <div className="flex items-start">
              <ThermometerLogo size="md" className="items-start" />
            </div>

            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              Infectiometer is an educational platform dedicated to Clinical Microbiology and Infectious Diseases. Bridging the gap between textbook science, laboratory diagnosis, and bedside clinical practice for medical students and clinicians.
            </p>

            <div className="pt-1 text-[11px] text-slate-500 flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-700 shrink-0" />
              <span>Aligned with NMC CBME Guidelines & NEET-PG / INI-CET Blueprint.</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-900">
              Platform
            </h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => onNavigate('hero')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('about')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  About Infectiometer
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('tracks')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  Who It&apos;s For (4 Audiences)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('what-you-get')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  What You Get (Curriculum)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('free-resources')} 
                  className="text-slate-700 hover:text-slate-900 transition-colors cursor-pointer text-left flex items-center gap-1"
                >
                  <span>Free Open-Access Hub</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('faq')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  FAQ & Support
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Core Offerings */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-900">
              Core Curriculum
            </h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => onNavigate('what-you-get')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  Notes + Slide Deck (.PDF)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('what-you-get')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  Video MasterClasses
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('what-you-get')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  2,000+ Vignette Q-Bank
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('what-you-get')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  Timed Test Series & Mocks
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenAuth('signup')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer flex items-center gap-1 font-semibold text-[#FF4F4F] text-left"
                >
                  <span>Portal Registration</span>
                  <ArrowUpRight className="w-3 h-3 text-[#FF4F4F]" />
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Focus Audiences */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-900">
              Target Audiences
            </h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => onNavigate('tracks')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  MBBS Students (2nd Year)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('tracks')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  NEET-PG / INI-CET Aspirants
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('tracks')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  MD/DNB Microbiology Students
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('tracks')} 
                  className="hover:text-slate-900 transition-colors cursor-pointer text-left"
                >
                  Doctors & Lab Professionals
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Contact Strip */}
        <div className="py-6 border-t border-b border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex flex-col sm:flex-row sm:items-center flex-wrap gap-3 sm:gap-6">
            <a 
              href="mailto:academic-support@infectiometer.edu" 
              className="flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#FF4F4F] shrink-0" />
              <span className="break-all font-mono">academic-support@infectiometer.edu</span>
            </a>
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>Infectiometer Academic Desk</span>
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>Medical Education Resource Portal</span>
            </span>
          </div>
          <div className="text-[11px] text-slate-500 font-medium">
            Medical College Curriculums & Institutional Licensing
          </div>
        </div>

        {/* Notice Drawer */}
        {activeNotice && (
          <div className="mt-4 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 flex items-center justify-between">
            <span>{activeNotice}</span>
            <button 
              onClick={() => setActiveNotice(null)}
              className="text-slate-500 hover:text-slate-900 font-bold ml-2 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Bottom Strip: Copyright & Legal */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Infectiometer — Where Microbiology Meets Clinical Practice. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button 
              onClick={() => setActiveNotice("Infectiometer Privacy Policy: We safeguard student educational records and never sell personal learner data.")} 
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => setActiveNotice("Infectiometer Terms: Academic educational resource intended for examination preparation and clinical microbiology guidance.")} 
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Terms of Use
            </button>
            <button 
              onClick={() => setActiveNotice("Academic Honor Code: Infectiometer adheres to strict medical educational honesty and ethical diagnostic standards.")} 
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Honor Code
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
