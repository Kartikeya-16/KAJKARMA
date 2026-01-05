"use client";

import { useEffect, useState, useRef } from "react";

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
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [flickerIndex, setFlickerIndex] = useState(-1);
  const [currentOpacity, setCurrentOpacity] = useState(0);
  const [isFullyVisible, setIsFullyVisible] = useState(false);
  const [hasFlickered, setHasFlickered] = useState(false);

  // Image URLs
  const imageUrls = [
    "https://www.qubetics.com/images/bg-anim1.svg",
    "https://www.qubetics.com/images/bg-anim2.svg",
    "/ai.png",
  ];

  // Preload all images on mount
  useEffect(() => {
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
  }, []);

  // Intersection Observer - trigger only when section is fully visible
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Check if at least 85% of the section is visible
          if (entry.intersectionRatio >= 0.85) {
            setIsFullyVisible(true);
          }
        });
      },
      {
        threshold: [0.85, 0.9, 0.95, 1.0], // Multiple thresholds for accuracy
        rootMargin: "0px",
      }
    );

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Start flicker animation only when fully visible and images loaded
  useEffect(() => {
    if (!imagesLoaded || !isFullyVisible || hasFlickered) return;

    // Start tube light flicker when section is fully in view
    const flickerStartTimer = setTimeout(() => {
      setFlickerIndex(0);
      setHasFlickered(true);
    }, 200);

    return () => {
      clearTimeout(flickerStartTimer);
    };
  }, [imagesLoaded, isFullyVisible, hasFlickered]);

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

  // Determine third image opacity (flicker effect only)
  const getThirdImageOpacity = () => {
    // Before section is fully visible - show dim state
    if (!isFullyVisible && !hasFlickered) return 0.15;
    // Before flicker starts - off
    if (flickerIndex < 0) return 0;
    // After flicker - stable
    if (flickerIndex >= FLICKER_PATTERN.length) return 1;
    return currentOpacity;
  };

  return (
    <div ref={containerRef} className="lamp-bg-animation-container">
      {/* Dark base background - prevents white flash */}
      <div className="lamp-bg-base" />
      
      {/* Layer 1 - Dark state - always visible */}
      <div
        className="lamp-bg-layer"
        style={{
          backgroundImage: `url('${imageUrls[0]}')`,
          opacity: imagesLoaded ? 1 : 0,
          zIndex: 1,
        }}
      />

      {/* Layer 2 - Mid glow - always visible */}
      <div
        className="lamp-bg-layer"
        style={{
          backgroundImage: `url('${imageUrls[1]}')`,
          opacity: imagesLoaded ? 1 : 0,
          zIndex: 2,
        }}
      />

      {/* Layer 3 - Full glow with tube light flicker only */}
      <div
        className="lamp-bg-layer"
        style={{
          backgroundImage: `url('${imageUrls[2]}')`,
          opacity: getThirdImageOpacity(),
          zIndex: 3,
          transition: !hasFlickered ? 'opacity 0.3s ease' : undefined,
        }}
      />
    </div>
  );
}
