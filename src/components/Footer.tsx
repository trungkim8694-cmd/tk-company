"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { useDictionary } from "./DictionaryProvider";

export default function Footer() {
  const dict = useDictionary();
  const pathname = usePathname();
  const currentLocale = pathname.split('/')[1] || 'ja';

  return (
    <footer className="w-full bg-white pt-16 pb-8 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Column 1: Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12">
                <Image src="/images/logo.webp" alt="THE CHILL Logo" fill sizes="48px" className="object-contain" />
              </div>
              <h2 className="font-serif text-3xl text-[#2A2A2A] font-bold tracking-widest">THE CHILL</h2>
            </div>
            <p className="text-gray-600 text-sm mb-4 font-bold">{dict.footer.company}</p>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              {dict.footer.address1}<br />
              {dict.footer.address2.split("\n").map((line: string, i: number) => <span key={i}>{line}<br /></span>)}
            </p>
            <p className="text-gray-600 text-sm">TEL: <span className="font-bold text-[#2A2A2A]">080-0789-0789</span></p>
            <p className="text-gray-600 text-sm mt-1">Email: <span className="font-bold text-[#2A2A2A]">tkkabushiki6789@gmail.com</span></p>
          </div>

          {/* Column 2: Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-bold text-[#2A2A2A] mb-6 tracking-widest border-b border-gold pb-2 inline-block">メニュー</h3>
            <ul className="space-y-3 text-center md:text-left">
              <li><Link href={`/${currentLocale}`} className="text-gray-600 hover:text-gold transition-colors text-sm font-medium">{dict.nav.home}</Link></li>
              <li><Link href={`/${currentLocale}/#concept`} className="text-gray-600 hover:text-gold transition-colors text-sm font-medium">{dict.nav.concept}</Link></li>
              <li><Link href={`/${currentLocale}/#gallery`} className="text-gray-600 hover:text-gold transition-colors text-sm font-medium">{dict.nav.gallery}</Link></li>
              <li><Link href={`/${currentLocale}/#menu`} className="text-gray-600 hover:text-gold transition-colors text-sm font-medium">{dict.nav.menu}</Link></li>
              <li><Link href={`/${currentLocale}/#access`} className="text-gray-600 hover:text-gold transition-colors text-sm font-medium">{dict.nav.access}</Link></li>
              <li><Link href={`/${currentLocale}/company`} className="text-gray-600 hover:text-gold transition-colors text-sm font-medium">{dict.nav.company}</Link></li>
            </ul>
          </div>

          {/* Column 3: Map */}
          <div className="flex flex-col items-center md:items-start h-full">
            <h3 className="text-lg font-bold text-[#2A2A2A] mb-6 tracking-widest border-b border-gold pb-2 inline-block">アクセス</h3>
            <div className="w-full h-64 md:h-full min-h-[200px] rounded-lg overflow-hidden border border-black/5 shadow-sm">
              <iframe 
                src="https://maps.google.com/maps?q=埼玉県川口市並木3丁目13番4&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
              ></iframe>
            </div>
          </div>

        </div>
        
        <div className="pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-xs">
            {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
