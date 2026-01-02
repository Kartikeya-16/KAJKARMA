"use client";

import Image from "next/image";

export function WhatAutomationSection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 xl:gap-20">
          {/* Left - Robot Image with Background Card */}
          <div className="relative w-full max-w-[500px] lg:w-[500px] flex-shrink-0">
            <div className="relative">
              {/* Purple background card behind image */}
              <div 
                className="absolute top-[20px] left-0 w-[calc(100%-20px)] sm:w-[calc(100%-30px)] h-full rounded-[24px] bg-[#DEC5FF]"
              />
              
            
              
              {/* Main Image container */}
              <div 
                className="relative w-[calc(100%-20px)] sm:w-[calc(100%-30px)] aspect-[460/540] rounded-[24px] overflow-hidden ml-[20px] sm:ml-[30px] z-10 bg-white"
              >
                <Image
                  src="/automation-robot.png"
                  alt="AI Automation Robot"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="flex-1 lg:max-w-[710px]">
            {/* Heading */}
            <h2 className="font-clash font-medium text-[28px] sm:text-[36px] md:text-[44px] lg:text-[54px] leading-[1.1] lg:leading-[54px] tracking-[0%] text-[#0A0E31] mb-6 sm:mb-8">
              What Automation Is This?
            </h2>

            {/* Description paragraphs */}
            <div className="space-y-5 sm:space-y-6 mb-8 sm:mb-10">
              <p className="font-geist font-light text-[14px] sm:text-[17px] md:text-[19px] lg:text-[20px] leading-[1.4] lg:leading-[32px] tracking-[0%] text-[#4A5568]">
                This is end-to-end business automation built to eliminate repetitive tasks and simplify everyday operations across your business. We connect your tools, workflows, and systems so work happens automatically — reducing manual effort, errors, and delays.
              </p>
              
              <p className="font-geist font-light text-[16px] sm:text-[18px] md:text-[20px] lg:text-[21px] leading-[1.4] lg:leading-[32px] tracking-[0%] text-[#4A5568]">
                From lead capture and instant follow-ups to internal workflows, reporting, and customer communication, everything runs smoothly in the background.
              </p>
              
              <p className="font-geist font-light text-[16px] sm:text-[18px] md:text-[20px] lg:text-[21px] leading-[1.4] lg:leading-[32px] tracking-[0%] text-[#4A5568]">
                Your processes stay organized, your team stays focused, and your business scales faster without adding complexity.
              </p>
            </div>

            {/* Button */}
            <button 
              className="inline-flex items-center justify-center gap-[10px] px-6 py-4 rounded-[1000px] border border-[#0C1B33] bg-transparent text-[#0C1B33] font-medium text-base hover:bg-[#0C1B33] hover:text-white transition-all duration-300"
              style={{
                minWidth: "205px",
                height: "46px",
                borderWidth: "0.6px",
              }}
            >
              Start Automating
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
