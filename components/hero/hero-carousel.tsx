'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { EvaluationBanner } from '../banner/evaluation-banner';

const bannerImages = [
  '/BANNER 1.jpg',
  '/BANNER 02.jpg',
  '/BANNER 03.jpg',
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <EvaluationBanner currentSlide={currentSlide} />
      <div className="relative w-full bg-white z-10">
        {/* Carousel Slides - No Navigation Dots */}
        <div className="relative w-full overflow-hidden">
          {bannerImages.map((src, index) => (
            <div
              key={index}
              className={`w-full transition-opacity duration-700 ${
                currentSlide === index ? 'opacity-100 relative' : 'opacity-0 absolute inset-0'
              }`}
            >
              <Image
                src={src}
                alt={`Banner ${index + 1}`}
                width={1920}
                height={600}
                priority={index === 0}
                className="w-full h-auto"
                sizes="100vw"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
