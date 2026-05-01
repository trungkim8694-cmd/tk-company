"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ExternalLink, Menu, X, Globe, ChevronDown } from "lucide-react";
import { useDictionary } from "./DictionaryProvider";

export default function Header() {
  const dict = useDictionary();
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = pathname.split('/')[1] || 'ja';
  const isHomePage = pathname === `/${currentLocale}` || pathname === '/';

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const changeLanguage = (lang: string) => {
    setIsLangOpen(false);
    localStorage.setItem("langPromptDismissed", "true");
    // Handle root path vs subpaths
    const newPath = pathname === '/' ? `/${lang}` : pathname.replace(`/${currentLocale}`, `/${lang}`);
    router.push(newPath);
  };

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    if (isHomePage) {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/${currentLocale}/#${id}`);
    }
  };

  const langNames: Record<string, string> = { ja: "日本語", en: "English", vi: "Tiếng Việt", zh: "中文" };

  return (
    <nav className="fixed top-0 w-full z-40 bg-white/95 backdrop-blur-md border-b border-black/5 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href={`/${currentLocale}`} className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 md:w-12 md:h-12 transition-transform group-hover:scale-105">
                <Image src="/images/logo.webp" alt="THE CHILL Logo" fill sizes="(max-width: 768px) 40px, 48px" className="object-contain" priority />
              </div>
              <span className="hidden md:block font-serif text-2xl font-bold tracking-widest text-[#2A2A2A]">
                THE CHILL
              </span>
            </Link>
          </div>
          
          <div className="flex items-center gap-2 md:gap-8">
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6 lg:space-x-8 items-center">
              <button onClick={() => handleNavClick("home")} className="text-gray-600 hover:text-gold transition-colors text-sm font-medium">{dict.nav.home}</button>
              <button onClick={() => handleNavClick("concept")} className="text-gray-600 hover:text-gold transition-colors text-sm font-medium">{dict.nav.concept}</button>
              <button onClick={() => handleNavClick("gallery")} className="text-gray-600 hover:text-gold transition-colors text-sm font-medium">{dict.nav.gallery}</button>
              <button onClick={() => handleNavClick("menu")} className="text-gray-600 hover:text-gold transition-colors text-sm font-medium">{dict.nav.menu}</button>
              <button onClick={() => handleNavClick("access")} className="text-gray-600 hover:text-gold transition-colors text-sm font-medium">{dict.nav.access}</button>
              <Link href={`/${currentLocale}/company`} className={`text-sm font-medium flex items-center gap-1 transition-colors ${!isHomePage ? 'text-gold border-b-2 border-gold pb-1' : 'text-gray-600 hover:text-gold'}`}>
                {dict.nav.company} <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Language Switcher */}
            <div className="relative" ref={langRef}>
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-1 text-gray-600 hover:text-gold p-2 rounded-md transition-colors text-sm font-bold"
              >
                <Globe className="w-5 h-5" />
                <span className="hidden sm:inline uppercase">{currentLocale}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg border border-gray-100 overflow-hidden py-1 z-50">
                  {Object.entries(langNames).map(([key, name]) => (
                    <button
                      key={key}
                      onClick={() => changeLanguage(key)}
                      className={`block w-full text-left px-4 py-2 text-sm ${currentLocale === key ? 'bg-gold/10 text-gold font-bold' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                className="text-gray-800 hover:text-gold p-2 transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute w-full bg-white border-b border-black/5 shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
          <button onClick={() => handleNavClick("home")} className="block w-full px-3 py-3 text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-gold rounded-md text-left">{dict.nav.home}</button>
          <button onClick={() => handleNavClick("concept")} className="block w-full px-3 py-3 text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-gold rounded-md text-left">{dict.nav.concept}</button>
          <button onClick={() => handleNavClick("gallery")} className="block w-full px-3 py-3 text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-gold rounded-md text-left">{dict.nav.gallery}</button>
          <button onClick={() => handleNavClick("menu")} className="block w-full px-3 py-3 text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-gold rounded-md text-left">{dict.nav.menu}</button>
          <button onClick={() => handleNavClick("access")} className="block w-full px-3 py-3 text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-gold rounded-md text-left">{dict.nav.access}</button>
          <Link href={`/${currentLocale}/company`} onClick={() => setIsMobileMenuOpen(false)} className="w-full px-3 py-3 text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-gold rounded-md flex items-center gap-2">
            {dict.nav.company} <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
