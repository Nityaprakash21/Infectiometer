import React from 'react';
import { 
  BookOpen, 
  Layers, 
  Microscope, 
  Stethoscope, 
  Bell, 
  GraduationCap, 
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Award,
  Globe,
  CheckCircle2,
  Building2,
  FileText
} from 'lucide-react';
import { ThermometerLogo } from './ThermometerLogo';

interface AboutSectionProps {
  onExplore?: () => void;
  onBackHome?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onExplore, onBackHome }) => {
  const pillars = [
    {
      num: '01',
      title: 'Learn',
      description: 'Structured notes and diagnostic algorithms aligned with the NMC CBME curriculum.',
      icon: BookOpen,
      scope: 'Curriculum Notes',
      borderTop: 'border-t-4 border-t-[#FF4F4F]',
      iconBg: 'bg-rose-50 text-[#FF4F4F] border-rose-200/80',
      numBadge: 'text-[#FF4F4F] bg-rose-50 border-rose-200'
    },
    {
      num: '02',
      title: 'Explore',
      description: 'Visual flowcharts, Gram-stain summaries, and high-yield revision infographics.',
      icon: Layers,
      scope: 'Visual Flowcharts',
      borderTop: 'border-t-4 border-t-[#F59E0B]',
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
      numBadge: 'text-amber-700 bg-amber-50 border-amber-200'
    },
    {
      num: '03',
      title: 'Diagnose',
      description: 'Benchwork protocols: specimen handling, culture media, AST, and pathogen ID.',
      icon: Microscope,
      scope: 'Laboratory Benchwork',
      borderTop: 'border-t-4 border-t-[#0284C7]',
      iconBg: 'bg-sky-50 text-sky-600 border-sky-200/80',
      numBadge: 'text-sky-700 bg-sky-50 border-sky-200'
    },
    {
      num: '04',
      title: 'Understand',
      description: 'Syndromic clinical correlations and bedside patient case discussions.',
      icon: Stethoscope,
      scope: 'Bedside Medicine',
      borderTop: 'border-t-4 border-t-[#F97316]',
      iconBg: 'bg-orange-50 text-orange-600 border-orange-200/80',
      numBadge: 'text-orange-700 bg-orange-50 border-orange-200'
    },
    {
      num: '05',
      title: 'Stay Updated',
      description: 'Evidence-based AMR surveillance, pathogen outbreaks, and stewardship alerts.',
      icon: Bell,
      scope: 'AMR & Stewardship',
      borderTop: 'border-t-4 border-t-[#10B981]',
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
      numBadge: 'text-emerald-700 bg-emerald-50 border-emerald-200'
    },
    {
      num: '06',
      title: 'Prepare',
      description: 'Targeted question banks and timed sprints for university prof and PG exams.',
      icon: GraduationCap,
      scope: 'Exam Readiness',
      borderTop: 'border-t-4 border-t-indigo-500',
      iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
      numBadge: 'text-indigo-700 bg-indigo-50 border-indigo-200'
    }
  ];

  return (
    <section id="about" className="py-10 sm:py-14 md:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-semibold text-slate-600 hover:text-[#FF4F4F] hover:border-rose-200 transition-colors cursor-pointer shadow-2xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </button>
            )}
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 uppercase tracking-wide shadow-2xs">
              <span>About Infectiometer</span>
            </div>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-slate-900 tracking-tight leading-tight">
            Bridging Laboratory Science<br />
            <span className="text-[#FF4F4F]">and Bedside Medicine.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-3 font-normal">
            Infectiometer is an academic platform dedicated to Clinical Microbiology and Infectious Diseases. Created by medical faculty to make diagnostic science conceptual, practical, and exam-ready for trainees and healthcare practitioners.
          </p>
        </div>

        {/* Narrative Cards: Scope & Goal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div className="p-5 sm:p-6 rounded-xl bg-slate-50/80 border border-slate-200 border-l-4 border-l-[#FF4F4F] shadow-2xs">
            <span className="text-xs font-bold text-[#FF4F4F] uppercase tracking-wide block mb-1.5">
              Comprehensive Scope
            </span>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              Covering foundational bacteriology, virology, mycology, parasitology, BSL-3 diagnostics, antimicrobial resistance (AMR), and hospital infection prevention and control (HIC).
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-xl bg-slate-50/80 border border-slate-200 border-l-4 border-l-slate-700 shadow-2xs">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wide block mb-1.5">
              Educational Mission
            </span>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              Translating complex microbiology textbooks and benchwork protocols into concise clinical algorithms, visual infographics, real-world patient vignettes, and mock assessments.
            </p>
          </div>
        </div>

        {/* ACADEMIC LEADERSHIP & PROFESSOR PROFILE: Dr. Atish Mohapatra */}
        <div className="mb-10 sm:mb-12 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          
          {/* Header Bar */}
          <div className="p-4 sm:p-5 sm:px-6 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-[#FF4F4F] block">
                Academic Leadership &amp; Faculty
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                About the Professor &amp; Lead Educator
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700">
                KIMS, KIIT University
              </span>
              <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700">
                AIIMS Raipur Alumnus
              </span>
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:p-7 space-y-6">
            
            {/* Top Grid: Photo + Primary Qualifications & Bio */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
              
              {/* Professor Photo Column */}
              <div className="lg:col-span-4 flex flex-col">
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-2xs h-full flex flex-col justify-between">
                  <div className="relative aspect-[4/3] sm:aspect-square lg:aspect-auto lg:h-[220px] overflow-hidden bg-slate-200">
                    <img 
                      src="/assets/dr-atish-mohapatra.jpg" 
                      alt="Dr. Atish Mohapatra - Assistant Professor of Microbiology at KIMS, KIIT University" 
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3 bg-white border-t border-slate-200 text-slate-800 text-xs mt-auto">
                    <p className="font-semibold text-slate-900">Dr. Atish Mohapatra</p>
                    <p className="text-[11px] text-slate-500">Assistant Professor, Department of Microbiology</p>
                  </div>
                </div>
              </div>

              {/* Bio & Clinical Background Column */}
              <div className="lg:col-span-8 flex flex-col justify-between space-y-3.5">
                <div>
                  <h4 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug">
                    Dr. Atish Mohapatra
                  </h4>
                  <p className="text-sm sm:text-base font-bold text-[#FF4F4F] mt-1">
                    MBBS, MD (Microbiology) · CIC (CBIC, USA) · CICP · FRSPH (London)
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                    Assistant Professor, Department of Microbiology, Kalinga Institute of Medical Sciences (KIIT University), Bhubaneswar, Odisha
                  </p>
                </div>

                {/* Educational Foundation & Professional Background (Crisp & Scannable for AEO/GEO) */}
                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2 font-normal">
                  <p>
                    Medical educator, clinical microbiologist, and certified infection control professional. Alumnus of <strong className="text-slate-900 font-semibold">AIIMS Raipur</strong> (MD in Microbiology) and <strong className="text-slate-900 font-semibold">VSS Institute of Medical Sciences &amp; Research, Burla</strong> (MBBS), with former faculty service as Assistant Professor at Manipal-Tata Medical College, Jamshedpur.
                  </p>

                  <p>
                    Trained for six years at AIIMS Raipur across Junior and Senior Residency, leading diagnostics in the institute&apos;s <strong className="text-slate-900 font-semibold">BSL-3 Tuberculosis Laboratory</strong>, hospital infection control, and bacteriology. Diagnostic reporting expertise spans tuberculosis, bacteriology, mycology, serology, and virology. Dual certified by the Certification Board of Infection Control and Epidemiology (CBIC, USA) and CICP.
                  </p>
                </div>

                {/* 4 Quick Credential Badges in a balanced 2x2 grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2.5 border-t border-slate-200 text-xs">
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700">
                    <div className="w-6 h-6 rounded-md bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
                      <Building2 className="w-3.5 h-3.5 text-[#FF4F4F]" />
                    </div>
                    <span className="font-semibold text-slate-900 text-xs truncate">KIMS, KIIT University, Bhubaneswar</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700">
                    <div className="w-6 h-6 rounded-md bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-3.5 h-3.5 text-sky-700" />
                    </div>
                    <span className="font-medium text-slate-800 text-xs truncate">MD Microbiology, AIIMS Raipur</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700">
                    <div className="w-6 h-6 rounded-md bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <span className="font-medium text-slate-800 text-xs truncate">CIC (CBIC, USA) &amp; CICP Certified</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700">
                    <div className="w-6 h-6 rounded-md bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                      <Globe className="w-3.5 h-3.5 text-amber-700" />
                    </div>
                    <span className="font-medium text-slate-800 text-xs truncate">Fellow, Royal Society for Public Health (London)</span>
                  </div>
                </div>

              </div>

            </div>

            {/* Structured Academic Pillars: Research & Teaching */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-slate-200 items-stretch">
              
              {/* Research & Publications Box */}
              <div className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200 border-t-4 border-t-[#FF4F4F] flex flex-col justify-between space-y-3.5 clinical-card-hover group hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200 text-[#FF4F4F] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Microscope className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-[#FF4F4F] uppercase tracking-wide">
                        Diagnostic Investigation
                      </span>
                      <h5 className="text-base font-bold text-slate-900 leading-tight">
                        Research &amp; Publications
                      </h5>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                    Specializes in tuberculosis diagnostics (point-of-care urine lipoarabinomannan/LAM, GeneXpert Ultra, Truenat, LPA, and liquid culture DST), alongside melioidosis and pulmonary cryptococcosis.
                  </p>

                  <div className="p-3 rounded-lg bg-white border border-rose-100 text-xs text-slate-700 space-y-1 shadow-2xs">
                    <div className="flex items-center gap-1.5 font-bold text-slate-900">
                      <FileText className="w-3.5 h-3.5 text-[#FF4F4F]" />
                      <span>11 International Publications</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-normal">
                      Featured in <em>BMC Infectious Diseases</em>, <em>Indian Journal of Medical Microbiology</em>, <em>Journal of Medical Case Reports</em>, <em>Tropical Doctor</em>, and <em>Clinical Infection in Practice</em>.
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Building next-generation, AI-enabled hospital information systems and advocating machine learning integration in clinical microbiology.
                  </p>
                </div>
              </div>

              {/* Teaching Experience Box */}
              <div className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200 border-t-4 border-t-[#F59E0B] flex flex-col justify-between space-y-3.5 clinical-card-hover group hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <BookOpen className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wide">
                        Academic Pedagogy
                      </span>
                      <h5 className="text-base font-bold text-slate-900 leading-tight">
                        Teaching &amp; Mentorship
                      </h5>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-0.5">
                    <div className="p-3 rounded-lg bg-white border border-amber-100 flex items-start gap-3 shadow-2xs">
                      <span className="w-7 h-7 rounded-md bg-amber-50 border border-amber-200 text-amber-700 font-bold text-xs flex items-center justify-center shrink-0">
                        8Y
                      </span>
                      <div>
                        <strong className="text-xs text-slate-900 block font-bold">Undergraduate Medical Education</strong>
                        <p className="text-xs text-slate-600 leading-normal mt-0.5">
                          8 years educating MBBS, BDS, Nursing, and BSc MLT undergraduate students.
                        </p>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-white border border-sky-100 flex items-start gap-3 shadow-2xs">
                      <span className="w-7 h-7 rounded-md bg-sky-50 border border-sky-200 text-sky-700 font-bold text-xs flex items-center justify-center shrink-0">
                        4Y+
                      </span>
                      <div>
                        <strong className="text-xs text-slate-900 block font-bold">Postgraduate &amp; Doctoral Mentorship</strong>
                        <p className="text-xs text-slate-600 leading-normal mt-0.5">
                          4+ years mentoring MD, DM, MSc, and PhD postgraduate candidates.
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Focuses on conceptual clarity, high-yield diagnostic algorithms, and preparing medical trainees for university exams and PG entrances.
                  </p>
                </div>
              </div>

            </div>

            {/* Recognition & Professional Memberships */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-4 border-t border-slate-200 items-stretch">
              
              {/* International Recognition Column */}
              <div className="md:col-span-7 flex flex-col justify-between space-y-3">
                <div className="flex items-center gap-2 mb-1">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-900">
                    International Recognition &amp; Honors
                  </span>
                </div>

                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/90 flex items-start gap-2.5 text-xs text-slate-800 clinical-card-hover hover:-translate-y-0.5 transition-all shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="font-bold text-amber-950">Bill &amp; Melinda Gates Foundation Award</strong> · Professional Development Award, 19th ICID, Kuala Lumpur (2022)
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-200/90 flex items-start gap-2.5 text-xs text-slate-800 clinical-card-hover hover:-translate-y-0.5 transition-all shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="font-bold text-sky-950">LMIC Grant (ESCMID Global 2025)</strong> · European Congress of Clinical Microbiology, Vienna
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/90 flex items-start gap-2.5 text-xs text-slate-800 clinical-card-hover hover:-translate-y-0.5 transition-all shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="font-bold text-emerald-950">Fellow of the Royal Society for Public Health (FRSPH)</strong> · London, United Kingdom
                    </span>
                  </div>
                </div>
              </div>

              {/* Memberships Column */}
              <div className="md:col-span-5 flex flex-col justify-between space-y-3">
                <div className="flex items-center gap-2 mb-1">
                  <Globe className="w-4 h-4 text-slate-700" />
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-900">
                    Professional Society Memberships
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex-1 flex flex-col justify-between space-y-2.5">
                  <p className="text-xs text-slate-600 font-medium">
                    Active member of premier infectious disease societies:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {['ESCMID', 'ISID', 'ASTMH', 'RSPH', 'IAMM', 'ISMM'].map((org) => (
                      <span 
                        key={org} 
                        className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:border-[#FF4F4F] hover:text-[#FF4F4F] hover:bg-rose-50/50 hover:scale-105 transition-all duration-200 cursor-default shadow-2xs"
                      >
                        {org}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-slate-500 pt-1 leading-normal font-normal">
                    European Society of Clinical Microbiology (ESCMID) · International Society for Infectious Diseases (ISID) · American Society of Tropical Medicine (ASTMH) · Royal Society for Public Health (RSPH) · IAMM · ISMM.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* "What you'll find at Infectiometer" Section */}
        <div className="mb-10 sm:mb-12">
          <div className="mb-6 sm:mb-7">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
              What you&apos;ll find at Infectiometer
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Integrated learning modules designed for medical accuracy, conceptual clarity, and clinical mastery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={pillar.num}
                  className={`p-5 sm:p-6 rounded-xl border border-slate-200 bg-white ${pillar.borderTop} clinical-card-hover group hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className={`w-11 h-11 rounded-lg ${pillar.iconBg} border flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-1 transition-all duration-300 shadow-2xs`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${pillar.numBadge}`}>
                        {pillar.num}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 mb-1.5 group-hover:text-slate-950 transition-colors">
                      {pillar.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium">
                    <span className="font-semibold text-slate-700">{pillar.scope}</span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-700 text-[11px] font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-gentle-pulse" />
                      Verified
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Vision & Signature Lockup Card */}
        <div className="rounded-xl bg-slate-900 text-white p-8 sm:p-12 lg:p-14 border border-slate-800">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-800 border border-slate-700 text-xs font-medium text-slate-300 uppercase tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Our Vision</span>
            </div>

            <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white leading-relaxed tracking-tight">
              &ldquo;To make Clinical Microbiology and Infectious Diseases accessible, engaging, practical, and relevant to every healthcare learner.&rdquo;
            </p>

            <div className="pt-6 border-t border-slate-800 flex flex-col items-center justify-center gap-3">
              <div className="px-4 py-2 rounded-lg bg-white inline-flex items-center justify-center">
                <ThermometerLogo size="sm" />
              </div>

              <p className="text-xs sm:text-sm font-medium text-slate-300 tracking-wide uppercase">
                Infectiometer — Where Microbiology Meets Clinical Practice.
              </p>
            </div>

            {onExplore && (
              <div className="pt-2">
                <button
                  onClick={onExplore}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#FF4F4F] hover:bg-[#E03E3E] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Explore Learning Tracks</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
};
