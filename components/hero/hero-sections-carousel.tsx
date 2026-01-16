'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { WhiteLabelHero } from './white-label-hero';
import { AIAutomationHero } from './ai-automation-hero';
import { WhatsAppAutomationHero } from './whatsapp-automation-hero';
import { EvaluationBanner } from '../banner/evaluation-banner';

const heroSlides = [
  { id: 0, component: WhiteLabelHero },
  { id: 1, component: AIAutomationHero },
  { id: 2, component: WhatsAppAutomationHero },
];

// Preload all hero images
const preloadImages = ['/heero.svg', '/robott.svg', '/whatsappp.svg'];

export function HeroSectionsCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  useEffect(() => {
    // Preload all images on mount
    const imagePromises = preloadImages.map((src) => {
      return new Promise((resolve) => {
        const img = new window.Image();
        img.src = src;
        img.onload = resolve;
        img.onerror = resolve;
      });
    });

    Promise.all(imagePromises).then(() => {
      setImagesLoaded(true);
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <>
      {/* Hidden preload images */}
      <div className="hidden">
        {preloadImages.map((src, index) => (
          <Image
            key={index}
            src={src}
            alt=""
            width={1}
            height={1}
            priority
          />
        ))}
      </div>

      <EvaluationBanner currentSlide={currentSlide} />
      <div className="relative w-full">
        {/* Carousel Slides */}
        <div className="relative w-full overflow-hidden">
          {heroSlides.map((slide, index) => {
            const SlideComponent = slide.component;
            return (
              <div
                key={slide.id}
                className={`w-full transition-opacity duration-700 ${
                  currentSlide === index ? 'opacity-100 relative' : 'opacity-0 absolute inset-0 pointer-events-none'
                }`}
              >
                <SlideComponent />
              </div>
            );
          })}
        </div>

        {/* Dots Navigation */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`rounded-full transition-all duration-300 ${
                currentSlide === index 
                  ? 'bg-white w-8 h-2' 
                  : 'bg-white/50 w-2 h-2 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
