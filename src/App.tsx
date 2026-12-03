import { useEffect, useState } from 'react';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MethodologySection } from './components/MethodologySection';
import { NarrativeMatrixSection } from './components/NarrativeMatrixSection';
import type { CaseStudy, Locale } from './types/portfolio';

export default function App() {
  const [locale, setLocale] = useState<Locale>('zh');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
  }, [locale]);

  return (
    <div className="relative min-h-screen bg-[#0B0B0B] text-[#F4F4F5] flex flex-col">
      {/* Subtle architectural pearl-sky ambient wash behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_58%_44%_at_50%_-12%,rgba(125,211,252,0.11),rgba(192,132,252,0.05)_48%,transparent_76%)]"
      />

      <Header locale={locale} />

      <main className="relative z-10 flex-1">
        <HeroSection locale={locale} onLocaleChange={setLocale} />
        <CaseStudiesSection locale={locale} onSelectCase={setSelectedCase} />
        <NarrativeMatrixSection locale={locale} />
        <ExperienceSection locale={locale} />
        <MethodologySection locale={locale} />
        <ContactSection locale={locale} />
      </main>

      <Footer locale={locale} />

      <CaseStudyModal
        caseStudy={selectedCase}
        locale={locale}
        onSelectCase={setSelectedCase}
        onClose={() => setSelectedCase(null)}
      />
    </div>
  );
}
