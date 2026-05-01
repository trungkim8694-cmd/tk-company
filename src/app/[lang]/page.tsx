"use client";

import { useState } from "react";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, ChevronDown, Utensils, Beer, CalendarPlus, Send, MessageCircle, ExternalLink } from "lucide-react";
import Image from "next/image";
import ImageCarousel from "@/components/ImageCarousel";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

import { useDictionary } from "@/components/DictionaryProvider";

export default function Home() {
  const dict = useDictionary();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const spaceImages = [
    "khonggianquan1.webp", "khonggianquan2.webp", "khonggianquan3.webp",
    "khonggianquan4.webp", "khonggianquan5.webp", "khonggianquan6.webp",
    "kg8.webp", "kg9.webp", "kg10.webp"
  ];

  const foodImages = [
    "mn1.webp", "mn2.webp", "mn3.webp", "mn4.webp", "mn5.webp", 
    "mn6.webp", "mn7.webp", "mn8.webp", "mn9.webp", "mn10.webp"
  ];

  const drinkImages = Array.from({length: 15}, (_, i) => `du${i+1}.webp`);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between text-foreground">
      {/* Floating CTA Button */}
      <div className="fixed bottom-6 right-6 z-50 md:bottom-10 md:right-10">
        <button 
          onClick={() => scrollTo("access")}
          className="group relative flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-gold-dark"
        >
          <CalendarPlus className="h-5 w-5" />
          <span className="hidden md:inline">{dict.nav.access}</span>
          <span className="md:hidden">{dict.nav.access.split("・")[0]}</span>
          
          {/* Ripple effect */}
          <span className="absolute -inset-1 -z-10 animate-ping rounded-full bg-gold opacity-30"></span>
        </button>
      </div>

      {/* Navigation */}
      <Header />

      {/* Hero Section */}
      <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/khong-gian-quan/khonggianquan.webp"
            alt="The Chill Interior"
            fill
            className="object-cover"
            priority
          />
          {/* Dark overlay for contrast, fading into the light theme background at the bottom */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#FAF9F6]" />
        </div>
        
        <div className="relative z-10 text-center px-4 mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 tracking-wider drop-shadow-lg"
          >
            THE CHILL
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto font-medium tracking-widest drop-shadow-md"
          >
            {dict.hero.subtitle.split("\n").map((line: string, i: number) => <span key={i}>{line}<br className="md:hidden"/></span>)}
          </motion.p>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            onClick={() => scrollTo("access")}
            className="px-8 py-4 bg-gold text-white font-bold rounded-sm shadow-xl hover:bg-gold-dark transition-all"
          >
            {dict.hero.cta}
          </motion.button>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <button onClick={() => scrollTo("concept")} className="text-gold hover:text-gold-dark">
            <ChevronDown size={32} />
          </button>
        </div>
      </section>

      {/* Concept Section */}
      <section id="concept" className="w-full py-20 bg-white relative z-10 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold font-bold tracking-[0.3em] text-sm mb-4 block">CONCEPT</span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#2A2A2A] mb-8">{dict.concept.subtitle}</h2>
            <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto text-sm md:text-base">
              {dict.concept.desc1}<br className="hidden md:block" />
              {dict.concept.desc2}<br className="hidden md:block" />
              {dict.concept.desc3}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center mt-16">
            <div className="bg-[#FAF9F6] p-8 rounded-lg border border-black/5 shadow-sm hover:border-gold/50 transition-colors">
              <Clock className="w-10 h-10 text-gold mx-auto mb-4" />
              <h4 className="text-xl font-bold text-[#2A2A2A] mb-2">{dict.concept.hours}</h4>
              <p className="text-gray-600 whitespace-pre-line">{dict.concept.hours_val}</p>
            </div>
            <div className="bg-[#FAF9F6] p-8 rounded-lg border border-black/5 shadow-sm hover:border-gold/50 transition-colors">
              <MapPin className="w-10 h-10 text-gold mx-auto mb-4" />
              <h4 className="text-xl font-bold text-[#2A2A2A] mb-2">{dict.concept.access}</h4>
              <p className="text-gray-600 whitespace-pre-line">{dict.concept.access_val}</p>
            </div>
            <div className="bg-[#FAF9F6] p-8 rounded-lg border border-black/5 shadow-sm hover:border-gold/50 transition-colors">
              <Phone className="w-10 h-10 text-gold mx-auto mb-4" />
              <h4 className="text-xl font-bold text-[#2A2A2A] mb-2">{dict.concept.contact}</h4>
              <p className="text-[#2A2A2A] font-bold text-xl tracking-wider">080-6789-6789</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery / Space & Amusement Section */}
      <section id="gallery" className="w-full py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-gold text-sm font-bold tracking-[0.3em] mb-2">AMUSEMENT</h2>
            <h3 className="font-serif text-3xl md:text-4xl text-[#2A2A2A]">{dict.gallery.subtitle}</h3>
          </div>

          {/* Billiards Pricing Card */}
          <div className="max-w-3xl mx-auto mb-16 bg-white shadow-md rounded-xl p-1 border border-gold/20">
            <div className="bg-white rounded-lg p-8 text-center border border-gray-100">
              <h4 className="text-2xl font-bold text-[#2A2A2A] mb-4 tracking-wider">{dict.gallery.pricing_title}</h4>
              <div className="flex items-center justify-center gap-4 text-3xl text-gold font-serif">
                <span className="text-[#2A2A2A]">{dict.gallery.pricing_person}</span>
                <span className="text-gray-300">|</span>
                <span>{dict.gallery.pricing_price}</span>
                <span className="text-xl text-gray-500">{dict.gallery.pricing_unit}</span>
              </div>
              <p className="mt-4 text-gray-500 text-sm">{dict.gallery.pricing_note}</p>
            </div>
          </div>

          <ImageCarousel 
            images={spaceImages} 
            folder="khong-gian-quan" 
            aspectClass="aspect-[4/3]" 
            itemClass="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
            autoPlayDelay={3500}
          />
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="w-full py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-gold text-sm font-bold tracking-[0.3em] mb-2">MENU</h2>
            <h3 className="font-serif text-3xl md:text-4xl text-[#2A2A2A]">{dict.menu.subtitle}</h3>
          </div>
          
          <div className="mb-20">
            <div className="flex items-center justify-center gap-3 mb-10">
              <Utensils className="text-gold w-8 h-8" />
              <h4 className="text-3xl font-serif text-[#2A2A2A] tracking-widest">FOOD</h4>
            </div>
            <ImageCarousel 
              images={foodImages} 
              folder="menu" 
              aspectClass="aspect-square" 
              itemClass="flex-[0_0_50%] md:flex-[0_0_25%]"
              autoPlayDelay={3000}
            />
          </div>

          <div>
            <div className="flex items-center justify-center gap-3 mb-10">
              <Beer className="text-gold w-8 h-8" />
              <h4 className="text-3xl font-serif text-[#2A2A2A] tracking-widest">DRINK</h4>
            </div>
            <ImageCarousel 
              images={drinkImages} 
              folder="do-uong-mau" 
              aspectClass="aspect-[4/5]" 
              itemClass="flex-[0_0_50%] md:flex-[0_0_33.333%] lg:flex-[0_0_25%]"
              autoPlayDelay={4000}
            />
          </div>
        </div>
      </section>

      {/* Access & Reservation Section */}
      <section id="access" className="w-full py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-gold text-sm font-bold tracking-[0.3em] mb-2">RESERVATION & ACCESS</h2>
            <h3 className="font-serif text-3xl md:text-4xl text-[#2A2A2A]">{dict.reservation.subtitle}</h3>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            
            {/* Booking Form */}
            <div className="bg-white p-8 md:p-10 rounded-xl border border-black/5 shadow-lg">
              <h4 className="text-2xl font-bold text-[#2A2A2A] mb-6 border-b border-gray-100 pb-4">{dict.reservation.online}</h4>
              
              {isSubmitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-[#FDFBF7] border border-gold/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-gold" />
                  </div>
                  <h5 className="text-xl font-bold text-[#2A2A2A] mb-2">{dict.reservation.success_title}</h5>
                  <p className="text-gray-600 text-sm mb-8">
                    {dict.reservation.success_desc.split("\n").map((line: string, i: number) => <span key={i}>{line}<br /></span>)}
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2 bg-[#FAF9F6] border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50 transition-colors text-sm font-bold"
                  >
                    {dict.reservation.success_btn}
                  </button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleBookingSubmit}>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">{dict.reservation.name}</label>
                    <input type="text" required className="w-full bg-[#FAF9F6] border border-gray-200 rounded-md px-4 py-3 text-[#2A2A2A] focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" placeholder="山田 太郎" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">{dict.reservation.phone}</label>
                    <input type="tel" required className="w-full bg-[#FAF9F6] border border-gray-200 rounded-md px-4 py-3 text-[#2A2A2A] focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" placeholder="090-1234-5678" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">{dict.reservation.people}</label>
                      <select className="w-full bg-[#FAF9F6] border border-gray-200 rounded-md px-4 py-3 text-[#2A2A2A] focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all appearance-none cursor-pointer">
                        <option>1</option>
                        <option>2</option>
                        <option>3</option>
                        <option>4+</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">{dict.reservation.time}</label>
                      <input type="datetime-local" required className="w-full bg-[#FAF9F6] border border-gray-200 rounded-md px-4 py-3 text-[#2A2A2A] focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
                    </div>
                  </div>
                  <button type="submit" className="w-full mt-6 flex items-center justify-center gap-2 bg-gold text-white font-bold py-4 rounded-md hover:bg-gold-dark transition-colors shadow-md">
                    <Send className="w-5 h-5" /> {dict.reservation.submit}
                  </button>
                </form>
              )}
            </div>

            {/* Access Info */}
            <div className="bg-white p-8 md:p-10 rounded-xl border border-black/5 shadow-lg flex flex-col h-full">
              <h4 className="font-serif text-3xl text-[#2A2A2A] font-bold mb-8 tracking-widest text-center md:text-left">THE CHILL</h4>
              
              <div className="space-y-8 text-gray-700 flex-grow">
                <div className="flex items-start gap-4 bg-[#FAF9F6] p-4 rounded-lg border border-gray-100">
                  <MapPin className="text-gold w-6 h-6 shrink-0 mt-1" /> 
                  <div>
                    <h5 className="text-[#2A2A2A] font-bold mb-1">{dict.access.address_label}</h5>
                    <p className="text-gray-600 whitespace-pre-line">{dict.access.address_val}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 bg-[#FAF9F6] p-4 rounded-lg border border-gray-100">
                  <Clock className="text-gold w-6 h-6 shrink-0 mt-1" /> 
                  <div>
                    <h5 className="text-[#2A2A2A] font-bold mb-1">{dict.access.hours_label}</h5>
                    <p className="text-gray-600 whitespace-pre-line">{dict.access.hours_val}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 bg-[#FAF9F6] p-4 rounded-lg border border-gray-100">
                  <Phone className="text-gold w-6 h-6 shrink-0 mt-1" /> 
                  <div>
                    <h5 className="text-[#2A2A2A] font-bold mb-1">{dict.access.phone_label}</h5>
                    <p className="text-2xl text-gold font-bold tracking-wider">080-6789-6789</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
