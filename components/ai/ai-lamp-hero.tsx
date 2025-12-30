"use client";

import React from "react";
import { LampBackgroundAnimation } from "./lamp-background-animation";

export function AILampHero() {
  return (
    <div className="w-full bg-white py-4 sm:py-6 md:py-8 lg:py-12 px-3 sm:px-4 md:px-8 lg:px-12">
      <section 
        className="relative w-full overflow-hidden flex flex-col items-center mx-auto bg-[#0C081E] pt-10 sm:pt-12 md:pt-14 lg:pt-[50px] pb-10 sm:pb-14 md:pb-16 lg:pb-20 px-4 sm:px-5 md:px-6 rounded-2xl sm:rounded-3xl max-w-[1400px] min-h-[400px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[550px]"
      >
        {/* Animated Background - Three images fading in sequence */}
        <LampBackgroundAnimation />
      
        {/* Content Container */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center w-full max-w-5xl mx-auto mt-2 sm:mt-3 md:mt-4 lg:mt-5">
          
          {/* Badge - "Less than a coffee per day" */}
          <div 
            className="ai-badge font-inter font-medium text-[10px] sm:text-[11px] md:text-xs leading-5 sm:leading-6 text-center text-white/85 py-1 sm:py-1.5 px-3 sm:px-4 md:px-5 rounded-full border border-white/20 bg-white/5 backdrop-blur-[10px] mb-4 sm:mb-5 md:mb-6"
          >
            Less than a coffee per day
          </div>

          {/* Main Heading */}
          <h1
            className="font-clash font-medium text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[52px] leading-tight sm:leading-[1.1] md:leading-[0.96] tracking-normal text-center text-white mb-1 sm:mb-2 md:mb-3 px-1 sm:px-2"
          >
            Confused about the best service
          </h1>
          <h1
            className="font-clash font-medium text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[52px] leading-tight sm:leading-[1.1] md:leading-[0.96] tracking-normal text-center text-white mb-4 sm:mb-5 md:mb-6 px-1 sm:px-2"
          >
            and the costing Find it out with our
          </h1>

          {/* AI Assistant - Gradient Text */}
          <h2
            className="ai-assistant-gradient-text font-clash font-medium text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-[120px] leading-none tracking-tight text-center bg-clip-text text-transparent"
            style={{
              background: 'linear-gradient(180deg, #9333EA 0%, #C084FC 40%, #E9D5FF 75%, #FFFFFF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 60px rgba(147, 51, 234, 0.6)) drop-shadow(0 0 100px rgba(192, 132, 252, 0.4))',
            }}
          >
            AI Assistant
          </h2>
        </div>

        {/* CTA Button - positioned just below the lamp light */}
        <button
          className="ai-cta-btn w-auto min-w-[180px] sm:min-w-[200px] md:min-w-[220px] relative z-10 mt-10 sm:mt-12 md:mt-14 lg:mt-[60px] inline-flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 md:py-3.5 px-5 sm:px-6 md:px-7 text-white font-inter font-semibold text-xs sm:text-[13px] md:text-[14px] lg:text-[15px] border-none rounded-full cursor-pointer transition-all duration-300 ease-in-out bg-gradient-to-br from-[#9333EA] via-[#A855F7] to-[#9333EA] shadow-[0_4px_20px_rgba(147,51,234,0.4),0_0_40px_rgba(147,51,234,0.2)] hover:translate-y-[-3px] hover:shadow-[0_8px_30px_rgba(147,51,234,0.5),0_0_60px_rgba(147,51,234,0.3)]"
        >
          Get Your Answers now
          <span className="text-xs sm:text-sm md:text-base">→</span>
        </button>
      </section>
    </div>
  );
}
