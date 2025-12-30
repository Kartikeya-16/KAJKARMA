"use client";

import React, { useEffect, useState, useRef } from "react";

// Faulty tube light flicker pattern - irregular timing like real tube lights
const FLICKER_PATTERN = [
  { opacity: 0.3, duration: 60 },   // Dim flash
  { opacity: 0.8, duration: 40 },   // Quick bright
  { opacity: 0.2, duration: 80 },   // Dim
  { opacity: 1, duration: 50 },     // Full bright
  { opacity: 0, duration: 120 },    // Off - longer pause
  { opacity: 0.6, duration: 30 },   // Partial
  { opacity: 1, duration: 45 },     // Bright
  { opacity: 0.4, duration: 70 },   // Dim
  { opacity: 0, duration: 90 },     // Off
  { opacity: 0.7, duration: 35 },   // Partial bright
  { opacity: 1, duration: 55 },     // Full
  { opacity: 0.3, duration: 60 },   // Dim
  { opacity: 0, duration: 150 },    // Longer off - struggling
  { opacity: 0.5, duration: 40 },   // Half
  { opacity: 1, duration: 60 },     // Bright
  { opacity: 0.8, duration: 30 },   // Almost full
  { opacity: 1, duration: 100 },    // Stable bright - settling
  { opacity: 0.9, duration: 80 },   // Slight dip
  { opacity: 1, duration: 0 },      // Final stable on
];

export function LampBackgroundAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [animationPhase, setAnimationPhase] = useState(0);
  const [flickerIndex, setFlickerIndex] = useState(-1);
  const [currentOpacity, setCurrentOpacity] = useState(1);

  // Image URLs
  const imageUrls = [
    "https://www.qubetics.com/images/bg-anim1.svg",
    "https://www.qubetics.com/images/bg-anim2.svg",
    "https://www.qubetics.com/images/bg-anim3.png",
  ];

  // Intersection Observer - detect when section comes into view
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setIsInView(true);
            setHasAnimated(true); // Only animate once
          }
        });
      },
      {
        threshold: 0.3, // Trigger when 30% of the section is visible
        rootMargin: '0px',
      }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [hasAnimated]);

  // Preload all images when section comes into view
  useEffect(() => {
    if (!isInView) return;

    let loadedCount = 0;
    const totalImages = imageUrls.length;
    const imageElements: HTMLImageElement[] = [];

    const checkAllLoaded = () => {
      loadedCount++;
      if (loadedCount === totalImages) {
        requestAnimationFrame(() => {
          setImagesLoaded(true);
        });
      }
    };

    imageUrls.forEach((url) => {
      const img = new Image();
      img.onload = checkAllLoaded;
      img.onerror = checkAllLoaded;
      img.src = url;
      imageElements.push(img);
    });

    return () => {
      imageElements.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [isInView]);

  // Start animation sequence once images are loaded
  useEffect(() => {
    if (!imagesLoaded) return;

    // Phase 1: First image visible, fade in second
    const phase1Timer = setTimeout(() => {
      setAnimationPhase(1);
    }, 300);

    // Phase 2: Second image visible, fade in third
    const phase2Timer = setTimeout(() => {
      setAnimationPhase(2);
    }, 900);

    // Phase 3: Start tube light flicker after third image fades in
    const flickerStartTimer = setTimeout(() => {
      setFlickerIndex(0);
    }, 2100);

    return () => {
      clearTimeout(phase1Timer);
      clearTimeout(phase2Timer);
      clearTimeout(flickerStartTimer);
    };
  }, [imagesLoaded]);

  // Faulty tube light flicker effect
  useEffect(() => {
    if (flickerIndex < 0 || flickerIndex >= FLICKER_PATTERN.length) return;

    const step = FLICKER_PATTERN[flickerIndex];
    setCurrentOpacity(step.opacity);

    if (step.duration > 0) {
      // Add slight randomness to timing for more natural feel
      const randomDelay = step.duration + (Math.random() * 30 - 15);
      
      const flickerTimer = setTimeout(() => {
        setFlickerIndex(prev => prev + 1);
      }, randomDelay);

      return () => clearTimeout(flickerTimer);
    }
  }, [flickerIndex]);

  // Determine third image opacity
  const getThirdImageOpacity = () => {
    if (animationPhase < 2) return 0;
    if (flickerIndex < 0) return 1; // Before flicker starts - full opacity
    if (flickerIndex >= FLICKER_PATTERN.length) return 1; // After flicker - stable
    return currentOpacity;
  };

  const isFlickering = flickerIndex >= 0 && flickerIndex < FLICKER_PATTERN.length;

  return (
    <div ref={containerRef} className="lamp-bg-animation-container">
      {/* Dark base background - prevents white flash */}
      <div className="lamp-bg-base" />
      
      {/* Layer 1 - Dark state */}
      <div
        className={`lamp-bg-layer lamp-bg-layer-1 ${imagesLoaded ? 'loaded' : ''}`}
        style={{
          backgroundImage: `url('${imageUrls[0]}')`,
        }}
      />

      {/* Layer 2 - Mid glow */}
      <div
        className={`lamp-bg-layer lamp-bg-layer-2 ${animationPhase >= 1 ? 'visible' : ''}`}
        style={{
          backgroundImage: `url('${imageUrls[1]}')`,
        }}
      />

      {/* Layer 3 - Full glow with tube light flicker */}
      <div
        className={`lamp-bg-layer lamp-bg-layer-3 ${animationPhase >= 2 ? 'visible' : ''} ${isFlickering ? 'flickering' : ''}`}
        style={{
          backgroundImage: `url('${imageUrls[2]}')`,
          opacity: getThirdImageOpacity(),
        }}
      />
    </div>
  );
}
