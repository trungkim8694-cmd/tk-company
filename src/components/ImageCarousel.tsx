"use client";

import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageCarouselProps {
  images: string[];
  folder: string;
  aspectClass: string;
  itemClass?: string;
  autoPlayDelay?: number;
}

export default function ImageCarousel({ 
  images, 
  folder, 
  aspectClass, 
  itemClass = "flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]",
  autoPlayDelay = 3000
}: ImageCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: true }, 
    [Autoplay({ delay: autoPlayDelay, stopOnInteraction: false })]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="relative group px-4 md:px-12">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 lg:gap-6 ml-[-1rem]">
          {images.map((filename, index) => (
            <div key={index} className={`pl-4 lg:pl-6 min-w-0 ${itemClass}`}>
              <div className={`relative w-full ${aspectClass} overflow-hidden rounded-md border border-black/5 shadow-sm group-hover/item:shadow-md transition-shadow`}>
                <Image
                  src={`/images/${folder}/${filename}`}
                  alt={`Gallery Image ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={scrollPrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white text-gray-800 rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0 z-10"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={scrollNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white text-gray-800 rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0 z-10"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
}
