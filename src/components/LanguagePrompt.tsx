"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { X, Globe } from "lucide-react";
import { useDictionary } from "./DictionaryProvider";

export default function LanguagePrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [suggestedLang, setSuggestedLang] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const dict = useDictionary();
  const currentLocale = pathname.split('/')[1] || 'ja';

  useEffect(() => {
    if (localStorage.getItem("langPromptDismissed")) return;

    const browserLang = navigator.language.slice(0, 2);
    const supportedLangs = ["ja", "en", "vi", "zh"];
    
    if (supportedLangs.includes(browserLang) && browserLang !== currentLocale) {
      setSuggestedLang(browserLang);
      setShowPrompt(true);
    }
  }, [currentLocale]);

  if (!showPrompt) return null;

  const handleSwitch = () => {
    localStorage.setItem("langPromptDismissed", "true");
    setShowPrompt(false);
    const newPath = pathname === '/' ? `/${suggestedLang}` : pathname.replace(`/${currentLocale}`, `/${suggestedLang}`);
    router.push(newPath);
  };

  const handleDismiss = () => {
    localStorage.setItem("langPromptDismissed", "true");
    setShowPrompt(false);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-4 md:right-auto md:w-96 bg-white rounded-lg shadow-2xl border border-gray-100 p-4 z-50 animate-in slide-in-from-bottom-5">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2 text-gold font-bold">
          <Globe className="w-5 h-5" />
          <span>Language Suggestion</span>
        </div>
        <button onClick={handleDismiss} className="text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
      </div>
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
        {dict.lang.prompt_msg}
      </p>
      <div className="flex gap-2">
        <button 
          onClick={handleSwitch}
          className="flex-1 bg-gold hover:bg-gold-dark text-white text-sm font-bold py-2 rounded transition-colors"
        >
          {dict.lang.yes}
        </button>
        <button 
          onClick={handleDismiss}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold py-2 rounded transition-colors"
        >
          {dict.lang.no}
        </button>
      </div>
    </div>
  );
}
