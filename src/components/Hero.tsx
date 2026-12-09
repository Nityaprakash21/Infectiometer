import React, { useState } from 'react';
import { ArrowRight, BookOpen, Video, HelpCircle, FileCheck, Lock, Activity, Sparkles, Microscope, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onExploreResources: () => void;
  onExploreTracks: () => void;
  onOpenQuickTest: () => void;
  onOpenSampleNote: () => void;
  onOpenSampleVideo?: () => void;
  onOpenAuth: (mode?: 'signin' | 'signup', audience?: 'mbbs' | 'md-dnb' | 'neet-pg' | 'professional') => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreResources,
  onExploreTracks,
  onOpenQuickTest,
  onOpenSampleNote,
  onOpenSampleVideo,
  onOpenAuth
}) => {
  const [activeTempIndex, setActiveTempIndex] = useState(0);

  const calibrationLevels = [
    {
      id: 'afebrile',
      temp: '37.0°C',
      label: 'Normal / Afebrile',
      color: '#0284C7',
      accentBg: 'bg-sky-50 text-sky-800 border-sky-200',
      activeBorder: 'border-sky-500 ring-2 ring-sky-200',
      fillWidth: 140,
      stage: 'Baseline Commensal Flora',
      organism: 'CoNS (S. epidermidis) & Latent TB',
      pearl: 'Colonization vs true bacteremia: Indwelling line isolates require repeat cultures showing identical AST profiles to confirm systemic infection.',
      recommendedTests: ['Screening Serology', 'Baseline CBC', 'Surveillance Swabs']
    },
    {
      id: 'subfebrile',
      temp: '38.0°C',
      label: 'Low-Grade / Sub-febrile',
      color: '#D97706',
      accentBg: 'bg-amber-50 text-amber-800 border-amber-200',
      activeBorder: 'border-amber-500 ring-2 ring-amber-200',
      fillWidth: 260,
      stage: 'Indolent & Chronic Infections',
      organism: 'Mycobacterium tuberculosis & Melioidosis',
      pearl: 'Point-of-care urine lipoarabinomannan (LAM) and GeneXpert Ultra molecular assay detect paucibacillary TB in 2 hours before sputum microscopy.',
      recommendedTests: ['Urine LAM Test', 'GeneXpert MTB/RIF', 'Blood Culture x3']
    },
    {
      id: 'febrile',
      temp: '39.2°C',
      label: 'High Pyrexia / Spikes',
      color: '#EA580C',
      accentBg: 'bg-orange-50 text-orange-800 border-orange-200',
      activeBorder: 'border-orange-500 ring-2 ring-orange-200',
      fillWidth: 380,
      stage: 'Pyrexia of Unknown Origin (PUO)',
      organism: 'Salmonella enterica (Typhi) & Klebsiella',
      pearl: 'Classic step-ladder pyrexia with Faget sign (relative bradycardia). Clot cultures taken during early rigors maximize diagnostic yield.',
      recommendedTests: ['Paired Blood Cultures', 'Clot Culture', 'Widal & Typhidot']
    },
    {
      id: 'hyperpyrexia',
      temp: '40.5°C+',
      label: 'Hyperpyrexia / Toxic',
      color: '#DC2626',
      accentBg: 'bg-red-50 text-red-800 border-red-200',
      activeBorder: 'border-red-500 ring-2 ring-red-200',
      fillWidth: 485,
      stage: 'Fulminant Sepsis & Toxic Shock',
      organism: 'Neisseria meningitidis & Pseudomonas',
      pearl: 'Petechial purpuric rash with CSF pleocytosis. Emergency CSF Gram stain demonstrates intracellular Gram-negative kidney bean diplococci.',
      recommendedTests: ['Emergency Lumbar Puncture', 'BioFire ME Panel', 'Lactate & Blood Gas']
    }
  ];

  const currentLevel = calibrationLevels[activeTempIndex];

  return (
    <section id="hero" className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 md:pt-20 md:pb-24 bg-white border-b border-slate-200 overflow-hidden">
      
      {/* Subtle colorful ambient backdrop lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-sky-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Centered Header */}
        <div className="max-w-3xl mx-auto text-center space-y-5 sm:space-y-6">
          
          {/* Institutional Specialty Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 animate-float-subtle">
            <span className="w-2 h-2 rounded-full bg-[#FF4F4F] animate-pulse" />
            <span>Clinical Microbiology &amp; Infectious Diseases · NMC CBME</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold text-slate-900 tracking-tight leading-[1.15]">
            Meaningful Microbiology.<br className="hidden sm:inline" />
            <span className="text-[#FF4F4F] relative inline-block">
              Science
              <svg className="absolute -bottom-1.5 left-0 w-full h-2 text-[#FF4F4F]/30" viewBox="0 0 100 12" preserveAspectRatio="none">
                <path d="M0,8 Q50,0 100,8" stroke="currentColor" strokeWidth="3" fill="none" />
              </svg>
            </span> to Clinical Practice.
          </h1>

          {/* Concise, High-Density Mission Summary for SEO / AEO */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            NMC CBME-aligned learning platform bridging textbook theory, diagnostic laboratory benchwork, and bedside patient care for MBBS students, NEET-PG/INI-CET aspirants, and clinicians.
          </p>

          {/* Primary Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => onOpenAuth('signup')}
              className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#FF4F4F] hover:bg-[#E03E3E] rounded-lg transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <span>Get Started — Select Track</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreResources}
              className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-all shadow-2xs hover:shadow-sm hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore Curriculum</span>
            </button>
          </div>

          {/* Key Platform Pillars Subtitle */}
          <p className="text-xs text-slate-500 pt-1">
            Free showcase modules available below · Complete subject-wise libraries unlock upon login
          </p>
        </div>

        {/* ============================================================== */}
        {/* ONE BRIGHT ELEMENT: Interactive Clinical Infectiometer Widget */}
        {/* ============================================================== */}
        <div className="mt-12 sm:mt-16 max-w-3xl mx-auto p-5 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-md">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-red-50 text-[#FF4F4F] flex items-center justify-center shrink-0 border border-red-100">
                <Activity className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 leading-tight">
                  Clinical Calibration Gauge
                </h3>
                <p className="text-xs text-slate-500">
                  Select a fever spectrum to inspect syndromic pathogens &amp; diagnostic benchmarks
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-50 border border-slate-200 shrink-0 whitespace-nowrap self-start sm:self-auto">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: currentLevel.color }} />
              <span className="font-mono text-slate-900">{currentLevel.temp}</span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-700">{currentLevel.label}</span>
            </div>
          </div>

          {/* Dynamic Thermometer SVG Instrument */}
          <div className="relative py-2 flex items-center justify-center">
            <svg 
              viewBox="0 0 520 112" 
              className="w-full max-w-lg h-auto overflow-visible drop-shadow-xs"
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Clinical Thermometer Gauge"
            >
              <defs>
                <clipPath id="hero-mercury-clip">
                  <rect 
                    x="0" 
                    y="0" 
                    width={currentLevel.fillWidth} 
                    height="112" 
                    style={{ transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                </clipPath>

                <clipPath id="hero-channel-clip">
                  <path d="M 97.4 41 L 485 41 A 15 15 0 0 1 485 71 L 97.4 71 A 44 44 0 1 1 97.4 41 Z" />
                </clipPath>
              </defs>

              {/* Outer Black Border for Medical Thermometer */}
              <path
                d="M 101.4 35 L 485 35 A 21 21 0 0 1 485 77 L 101.4 77 A 50 50 0 1 1 101.4 35 Z"
                fill="#000000"
              />

              {/* Empty Channel Background */}
              <path
                d="M 97.4 41 L 485 41 A 15 15 0 0 1 485 71 L 97.4 71 A 44 44 0 1 1 97.4 41 Z"
                fill="#0F172A"
              />

              {/* Active Calibrating Liquid Fill */}
              <g clipPath="url(#hero-channel-clip)">
                <g clipPath="url(#hero-mercury-clip)">
                  {/* Bulb Base & Segment 1: Red (#FF4F4F) */}
                  <circle cx="56" cy="56" r="44" fill="#FF4F4F" />
                  <rect x="56" y="41" width="156" height="30" fill="#FF4F4F" />

                  {/* Segment 2: Orange (#FF9046) */}
                  <rect x="212" y="41" width="62" height="30" fill="#FF9046" />

                  {/* Segment 3: Yellow (#FFC876) */}
                  <rect x="274" y="41" width="62" height="30" fill="#FFC876" />

                  {/* Segment 4: Cyan / Normal (#9FECFE) */}
                  <path d="M 336 41 L 485 41 A 15 15 0 0 1 485 71 L 336 71 Z" fill="#9FECFE" />

                  {/* Fluid shine reflection */}
                  <line x1="56" y1="46" x2="480" y2="46" stroke="#FFFFFF" strokeWidth="1.8" strokeOpacity="0.45" strokeLinecap="round" />
                </g>
              </g>

              {/* Leading Edge Spark Beacon */}
              <circle 
                cx={Math.min(485, currentLevel.fillWidth)} 
                cy="56" 
                r="4.5" 
                fill="#FFFFFF" 
                className="filter drop-shadow-[0_0_6px_#FFFFFF]"
                style={{ transition: 'cx 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
              />

              {/* Graduation Lines / Tick Marks along BOTTOM edge pointing UP */}
              <line x1="150" y1="71" x2="150" y2="41" stroke="#000000" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="212" y1="71" x2="212" y2="41" stroke="#000000" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="274" y1="71" x2="274" y2="41" stroke="#000000" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="336" y1="71" x2="336" y2="41" stroke="#000000" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="398" y1="71" x2="398" y2="41" stroke="#000000" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="460" y1="71" x2="460" y2="41" stroke="#000000" strokeWidth="3.2" strokeLinecap="round" />

              {/* Minor Ticks */}
              <line x1="162.4" y1="71" x2="162.4" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="174.8" y1="71" x2="174.8" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="187.2" y1="71" x2="187.2" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="199.6" y1="71" x2="199.6" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />

              <line x1="224.4" y1="71" x2="224.4" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="236.8" y1="71" x2="236.8" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="249.2" y1="71" x2="249.2" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="261.6" y1="71" x2="261.6" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />

              <line x1="286.4" y1="71" x2="286.4" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="298.8" y1="71" x2="298.8" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="311.2" y1="71" x2="311.2" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="323.6" y1="71" x2="323.6" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />

              <line x1="348.4" y1="71" x2="348.4" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="360.8" y1="71" x2="360.8" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="373.2" y1="71" x2="373.2" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="385.6" y1="71" x2="385.6" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />

              <line x1="410.4" y1="71" x2="410.4" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="422.8" y1="71" x2="422.8" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="435.2" y1="71" x2="435.2" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="447.6" y1="71" x2="447.6" y2="56" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>

          {/* 4 Interactive Temperature Calibration Selector Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 pb-4">
            {calibrationLevels.map((lvl, idx) => {
              const isActive = activeTempIndex === idx;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setActiveTempIndex(idx)}
                  className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? `${lvl.activeBorder} ${lvl.accentBg} shadow-xs`
                      : 'border-slate-200 bg-slate-50/70 hover:bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold">{lvl.temp}</span>
                    <span 
                      className={`w-2 h-2 rounded-full transition-transform ${isActive ? 'scale-125' : ''}`}
                      style={{ backgroundColor: lvl.color }} 
                    />
                  </div>
                  <span className="text-[11px] font-medium truncate mt-1">
                    {lvl.label.split(' / ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Clinical Diagnostic Correlation Readout Card */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs transition-all duration-300 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Microscope className="w-4 h-4 text-[#FF4F4F]" />
                <span className="font-semibold text-slate-900">{currentLevel.stage}</span>
              </div>
              <span className="text-[11px] font-medium text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded">
                Key Pathogen: <strong className="text-slate-900 italic font-medium">{currentLevel.organism}</strong>
              </span>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed font-normal">
              <strong>Clinical Diagnostic Pearl:</strong> {currentLevel.pearl}
            </p>

            <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-slate-500 font-medium">Diagnostic Workup:</span>
              {currentLevel.recommendedTests.map((t, i) => (
                <span key={i} className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Minimal 4-Pillar Curriculum Overview Rack (Color-Coded & Animated) */}
        <div className="mt-12 sm:mt-16 pt-10 border-t border-slate-100">
          <div className="text-center mb-6">
            <p className="text-xs font-semibold text-slate-500 tracking-wide uppercase">
              Core Curriculum Deliverables
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Pillar 1: Notes (Coral Red Theme) */}
            <div className="p-5 rounded-xl border border-slate-200 border-t-2 border-t-[#FF4F4F] bg-white hover:border-slate-300 clinical-card-hover group flex flex-col justify-between text-left">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-[#FF4F4F] group-hover:scale-110 transition-transform duration-200">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200">
                    Curriculum Notes
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1 group-hover:text-[#FF4F4F] transition-colors">
                  Notes + Slide Decks
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Structured notes, visual algorithms, and lecture slide decks (.PDF) aligned with the NMC CBME curriculum.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={onOpenSampleNote}
                  className="text-xs font-semibold text-[#FF4F4F] hover:underline cursor-pointer flex items-center gap-1"
                >
                  <span>Preview Free Note</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <span title="Full library unlocks on login">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                </span>
              </div>
            </div>

            {/* Pillar 2: Videos (Amber Theme) */}
            <div className="p-5 rounded-xl border border-slate-200 border-t-2 border-t-amber-500 bg-white hover:border-slate-300 clinical-card-hover group flex flex-col justify-between text-left">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform duration-200">
                    <Video className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                    Video Lectures
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1 group-hover:text-amber-700 transition-colors">
                  Video Lectures
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Syndrome differentials, clinical MasterClasses, and laboratory benchwork algorithm demonstrations.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={onOpenSampleVideo || onOpenSampleNote}
                  className="text-xs font-semibold text-amber-700 hover:underline cursor-pointer flex items-center gap-1"
                >
                  <span>Watch Free Lecture</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <span title="Full library unlocks on login">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                </span>
              </div>
            </div>

            {/* Pillar 3: Q-Bank (Cyan/Sky Theme) */}
            <div className="p-5 rounded-xl border border-slate-200 border-t-2 border-t-sky-500 bg-white hover:border-slate-300 clinical-card-hover group flex flex-col justify-between text-left">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 group-hover:scale-110 transition-transform duration-200">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200">
                    Question Bank
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1 group-hover:text-sky-700 transition-colors">
                  Question Bank
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  2,000+ patient vignettes mirroring university exams and NEET-PG / INI-CET with complete distractor rationales.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={onOpenQuickTest}
                  className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer flex items-center gap-1"
                >
                  <span>Try 3 Sample Qs</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <span title="Full library unlocks on login">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                </span>
              </div>
            </div>

            {/* Pillar 4: Test Series (Emerald Theme) */}
            <div className="p-5 rounded-xl border border-slate-200 border-t-2 border-t-emerald-500 bg-white hover:border-slate-300 clinical-card-hover group flex flex-col justify-between text-left">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform duration-200">
                    <FileCheck className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Mock Assessments
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1 group-hover:text-emerald-700 transition-colors">
                  Timed Test Series
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Exam-simulated timed mocks with negative marking, speed calibration, and comparative percentile ranking.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={onOpenQuickTest}
                  className="text-xs font-medium text-emerald-700 hover:underline cursor-pointer flex items-center gap-1"
                >
                  <span>Mini Diagnostic Test</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <span title="Full library unlocks on login">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
