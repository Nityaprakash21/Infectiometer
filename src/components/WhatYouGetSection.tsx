import React from 'react';
import { 
  FileText, 
  Video, 
  HelpCircle, 
  FileCheck, 
  Lock, 
  ArrowRight, 
  Eye, 
  Download,
  Play,
  CheckCircle2
} from 'lucide-react';

interface WhatYouGetSectionProps {
  onOpenSampleNote: () => void;
  onOpenSampleVideo: () => void;
  onOpenSampleTest: () => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export const WhatYouGetSection: React.FC<WhatYouGetSectionProps> = ({
  onOpenSampleNote,
  onOpenSampleVideo,
  onOpenSampleTest,
  onOpenAuth
}) => {
  const pillars = [
    {
      id: 'notes',
      number: '01',
      title: 'Notes + Slide Deck',
      subtitle: 'Structured Notes & Visual Decks (.PDF)',
      icon: FileText,
      accentColor: '#FF4F4F',
      theme: {
        borderTop: 'border-t-4 border-t-[#FF4F4F]',
        iconBg: 'bg-rose-50 text-[#FF4F4F] border-rose-200/80',
        badge: 'text-[#FF4F4F] bg-rose-50 border-rose-200',
        button: 'text-[#FF4F4F] hover:bg-[#FF4F4F] hover:text-white border-rose-200 hover:border-[#FF4F4F]',
        showcaseBorder: 'border-rose-100 bg-rose-50/40',
        statPill: '50+ PDF Decks'
      },
      description: 'NMC CBME-aligned structured notes with diagnostic flowcharts, exam trap warnings, and downloadable PDF slide decks.',
      freeShowcase: {
        title: 'Gram-Negative Bacilli Differentiation (MacConkey & TSI Analysis)',
        tag: 'Free Showcase Note',
        actionLabel: 'Preview Free Note & Slides',
        onAction: onOpenSampleNote,
        icon: Download
      },
      lockedSummary: '50+ Complete Subject-Wise Notes & Slide Decks available upon login.'
    },
    {
      id: 'videos',
      number: '02',
      title: 'Video Lectures',
      subtitle: 'Clinical MasterClasses & Diagnostic Demonstrations',
      icon: Video,
      accentColor: '#F59E0B',
      theme: {
        borderTop: 'border-t-4 border-t-[#F59E0B]',
        iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
        badge: 'text-amber-700 bg-amber-50 border-amber-200',
        button: 'text-amber-700 hover:bg-[#F59E0B] hover:text-white border-amber-200 hover:border-[#F59E0B]',
        showcaseBorder: 'border-amber-100 bg-amber-50/40',
        statPill: '40+ Hours MasterClasses'
      },
      description: 'Diagnostic MasterClasses, syndrome differentials, and step-by-step laboratory benchwork demonstrations.',
      freeShowcase: {
        title: 'Approach to Infective Endocarditis & Blood Culture Protocols (18 Min)',
        tag: 'Free Showcase Lecture',
        actionLabel: 'Watch Free Video Lecture',
        onAction: onOpenSampleVideo,
        icon: Play
      },
      lockedSummary: '40+ Hours of High-Yield Clinical MasterClasses available upon login.'
    },
    {
      id: 'qbank',
      number: '03',
      title: 'Question Bank',
      subtitle: '2,000+ Vignettes with Complete Distractor Rationales',
      icon: HelpCircle,
      accentColor: '#0284C7',
      theme: {
        borderTop: 'border-t-4 border-t-[#0284C7]',
        iconBg: 'bg-sky-50 text-sky-600 border-sky-200/80',
        badge: 'text-sky-700 bg-sky-50 border-sky-200',
        button: 'text-sky-700 hover:bg-[#0284C7] hover:text-white border-sky-200 hover:border-[#0284C7]',
        showcaseBorder: 'border-sky-100 bg-sky-50/40',
        statPill: '2,000+ Vignettes'
      },
      description: '2,000+ clinical vignettes mirroring university prof and PG entrance patterns with complete distractor rationales.',
      freeShowcase: {
        title: '3 High-Yield Sample Clinical Vignettes with Distractor Rationales',
        tag: 'Free Sample Questions',
        actionLabel: 'Try 3 Sample Questions',
        onAction: onOpenSampleTest,
        icon: Eye
      },
      lockedSummary: '2,000+ Vignette Question Bank with weakness tracking available upon login.'
    },
    {
      id: 'tests',
      number: '04',
      title: 'Test Series',
      subtitle: 'Timed Grand Mocks & PYQ Trend Sprints',
      icon: FileCheck,
      accentColor: '#10B981',
      theme: {
        borderTop: 'border-t-4 border-t-[#10B981]',
        iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
        badge: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        button: 'text-emerald-700 hover:bg-[#10B981] hover:text-white border-emerald-200 hover:border-[#10B981]',
        showcaseBorder: 'border-emerald-100 bg-emerald-50/40',
        statPill: 'Exam-Mode Benchmarks'
      },
      description: 'Timed exam-mode grand mocks with negative marking, pace calibration, and comparative percentile ranking.',
      freeShowcase: {
        title: 'Mini Diagnostic Benchmark Assessment (3-Minute Sprint)',
        tag: 'Free Showcase Test',
        actionLabel: 'Take Free Diagnostic Mock',
        onAction: onOpenSampleTest,
        icon: Play
      },
      lockedSummary: 'Full-Length Grand Mock Test Series & PYQ Sprints available upon login.'
    }
  ];

  return (
    <section id="what-you-get" className="py-14 sm:py-20 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3 shadow-2xs">
            <span>Curriculum Overview</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            What You Get on Infectiometer
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-2 font-normal">
            Four core learning deliverables engineered for MBBS undergraduates and NEET-PG/INI-CET aspirants. Preview showcase modules freely, or register for full curriculum access.
          </p>

          <div className="pt-2 text-xs font-medium text-slate-500 flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-slate-500" />
            <span>Complete libraries unlock upon registration · 1–2 showcase modules free for everyone</span>
          </div>

          {/* Temperature Spectrum Bar */}
          <div className="mt-5 h-1 w-24 bg-gradient-to-r from-[#FF4F4F] via-[#F97316] via-[#F59E0B] via-[#0284C7] to-[#10B981] rounded-full" />
        </div>

        {/* 4 Pillars Grid (2x2 on tablet/desktop, 1 col on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            const ActionIcon = pillar.freeShowcase.icon;
            return (
              <div 
                key={pillar.id}
                className={`clinical-card-hover group hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 flex flex-col justify-between ${pillar.theme.borderTop}`}
              >
                <div>
                  {/* Pillar Top Bar */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-lg ${pillar.theme.iconBg} border flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-1 transition-all duration-300 shadow-2xs`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${pillar.theme.badge}`}>
                            Pillar {pillar.number}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                            {pillar.theme.statPill}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 leading-tight">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>

                    <span className="text-[11px] font-medium text-slate-400 shrink-0 hidden sm:inline">
                      Curriculum module
                    </span>
                  </div>

                  {/* Subtitle */}
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    {pillar.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5 font-normal">
                    {pillar.description}
                  </p>

                  {/* Free Showcase Box */}
                  <div className={`p-4 rounded-xl border mb-5 space-y-2.5 transition-all ${pillar.theme.showcaseBorder}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white text-emerald-800 border border-emerald-200 shadow-2xs">
                        {pillar.freeShowcase.tag}
                      </span>
                      <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-gentle-pulse" />
                        Free to Preview
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-slate-900 leading-snug">
                      {pillar.freeShowcase.title}
                    </p>

                    <button
                      onClick={pillar.freeShowcase.onAction}
                      className={`w-full sm:w-auto px-4 py-2 text-xs font-semibold ${pillar.theme.button} bg-white border rounded-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-2xs group/btn`}
                    >
                      <ActionIcon className="w-3.5 h-3.5 shrink-0 group-hover/btn:scale-115 transition-transform" />
                      <span>{pillar.freeShowcase.actionLabel}</span>
                    </button>
                  </div>
                </div>

                {/* Locked Full Library Footer */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-1.5 min-w-0 pr-2">
                    <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate text-[11px] text-slate-600 font-medium">{pillar.lockedSummary}</span>
                  </div>

                  <button
                    onClick={() => onOpenAuth('signup')}
                    className="text-xs font-semibold text-slate-900 hover:text-[#FF4F4F] transition-colors whitespace-nowrap cursor-pointer hover:underline shrink-0 flex items-center gap-1"
                  >
                    <span>Unlock on Login</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
