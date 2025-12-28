'use client';

import { useState, useEffect } from 'react';
import { Hero } from './hero';
import { HeroAutomation } from './hero-automation';
import {HeroWhats} from './hero-whatsapp';
import { EvaluationBanner } from '../banner/evaluation-banner';

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    { component: <Hero key="hero-1" />, type: 'white-label' },
    { component: <HeroAutomation key="hero-automation" />, type: 'automation' },
    { component: <HeroWhats key="hero-whats" />, type: 'whatsapp' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 12000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <>
      <EvaluationBanner currentSlide={currentSlide} />
      <div className="relative">
        {/* Carousel Slides */}
        <div className="relative overflow-hidden">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`transition-opacity duration-500 ${
                currentSlide === index ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
              }`}
            >
              {slide.component}
            </div>
          ))}
        </div>

        {/* Bottom Indicator Dots */}
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 flex gap-1.5 sm:gap-2 z-20">
          {slides.map((slide, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${
                currentSlide === index 
                  ? slide.type === 'automation' 
                    ? 'bg-[#8B5CF6] w-3 sm:w-4' 
                    : slide.type === 'whatsapp'
                    ? 'bg-[#25D366] w-3 sm:w-4'
                    : 'bg-white w-3 sm:w-4'
                  : slide.type === 'automation'
                    ? 'bg-gray-400 hover:bg-gray-600'
                    : slide.type === 'whatsapp'
                    ? 'bg-gray-400 hover:bg-gray-600'
                    : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
