"use client";

import React from "react";
import { LampBackgroundAnimation } from "./lamp-background-animation";

export function AILampHero() {
  return (
    <div className="w-full bg-white py-3 sm:py-4 md:py-6 lg:py-8 px-3 sm:px-4 md:px-6 lg:px-8">
      <section 
        className="relative w-full overflow-hidden flex flex-col items-center mx-auto bg-[#0C081E] pt-8 sm:pt-10 md:pt-12 lg:pt-[50px] pb-8 sm:pb-10 md:pb-14 lg:pb-16 px-3 sm:px-4 md:px-5 rounded-xl sm:rounded-2xl md:rounded-3xl max-w-[1400px] min-h-[350px] sm:min-h-[400px] md:min-h-[450px] lg:min-h-[500px]"
      >
        <LampBackgroundAnimation />
      
        <div className="relative z-10 flex flex-col items-center justify-center text-center w-full max-w-5xl mx-auto mt-1 sm:mt-2 md:mt-3 lg:mt-4">
          <div 
            className="ai-badge font-inter font-medium text-[9px] sm:text-[10px] md:text-[11px] lg:text-xs leading-5 sm:leading-6 text-center text-white/85 py-0.5 sm:py-1 md:py-1.5 px-2.5 sm:px-3 md:px-4 lg:px-5 rounded-full border border-white/20 bg-white/5 backdrop-blur-[10px] mb-3 sm:mb-4 md:mb-5 lg:mb-6"
          >
            Less than a coffee per day
          </div>

          <h1 className="font-clash font-medium text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-[52px] leading-tight sm:leading-[1.1] md:leading-[0.96] tracking-normal text-center text-white mb-0.5 sm:mb-1 md:mb-2 lg:mb-3 px-1">
            Confused about the best service
          </h1>
          <h1 className="font-clash font-medium text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-[52px] leading-tight sm:leading-[1.1] md:leading-[0.96] tracking-normal text-center text-white mb-3 sm:mb-4 md:mb-5 lg:mb-6 px-1">
            and the costing Find it out with our
          </h1>

          <h2
            className="ai-assistant-gradient-text font-clash font-medium text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[100px] leading-none tracking-tight text-center bg-clip-text text-transparent"
            style={{
              background: 'linear-gradient(180deg, #9333EA 0%, #C084FC 40%, #E9D5FF 75%, #FFFFFF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 40px rgba(147, 51, 234, 0.5)) drop-shadow(0 0 80px rgba(192, 132, 252, 0.3))',
            }}
          >
            AI Assistant
          </h2>
        </div>

        <button className="ai-cta-btn w-auto min-w-[140px] sm:min-w-[160px] md:min-w-[180px] lg:min-w-[200px] relative z-10 mt-6 sm:mt-8 md:mt-10 lg:mt-12 inline-flex items-center justify-center gap-1 sm:gap-1.5 md:gap-2 py-2 sm:py-2.5 md:py-3 lg:py-3.5 px-4 sm:px-5 md:px-6 lg:px-7 text-white font-inter font-semibold text-[10px] sm:text-[11px] md:text-[13px] lg:text-[15px] border-none rounded-full cursor-pointer transition-all duration-300 ease-in-out bg-gradient-to-br from-[#9333EA] via-[#A855F7] to-[#9333EA] shadow-[0_4px_20px_rgba(147,51,234,0.4),0_0_40px_rgba(147,51,234,0.2)] hover:translate-y-[-3px] hover:shadow-[0_8px_30px_rgba(147,51,234,0.5),0_0_60px_rgba(147,51,234,0.3)]">
          Get Your Answers now
          <span className="text-[10px] sm:text-xs md:text-sm lg:text-base">→</span>
        </button>
      </section>
    </div>  );
}
