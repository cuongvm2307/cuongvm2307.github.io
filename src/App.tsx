import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import PolicyTermsSection from './components/PolicyTermsSection';
import Footer from './components/Footer';
import HomePage from './home/HomePage';
import { Language } from './i18n';

export default function App() {
  const isPolicyPage = window.location.pathname.replace(/\/$/, '') === '/policy';
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('cuongvm_language');
    if (saved === 'vi' || saved === 'en') return saved;
    return navigator.language.toLowerCase().startsWith('vi') ? 'vi' : 'en';
  });

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('cuongvm_language', language);
  }, [language]);

  if (!isPolicyPage) {
    return <HomePage language={language} onLanguageChange={setLanguage} />;
  }

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'policy') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Map the policy header's section ids onto the new homepage sections.
    const target = ({ about: 'work', blog: 'ai' } as Record<string, string>)[sectionId] ?? sectionId;
    window.location.href = target === 'hero' ? '/' : `/#${target}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500/30 selection:text-white" id="cuongvm-policy-root">
      <Header activeSection="policy" onNavigate={handleNavigate} language={language} onLanguageChange={setLanguage} />
      <main className="relative z-10 pt-16">
        <PolicyTermsSection language={language} />
      </main>
      <Footer onNavigate={handleNavigate} language={language} />
    </div>
  );
}
