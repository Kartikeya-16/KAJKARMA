"use client";

import Image from "next/image";
import { useState } from "react";

export function OurPackageSection() {
  const [businessPlan, setBusinessPlan] = useState<"basic" | "premium">("basic");
  const [brandingPlan, setBrandingPlan] = useState<"basic" | "premium">("basic");

  const businessFeatures = [
    "Full Production Cycle – Complete process from concept to delivery, every month.",
    "Professional Editing Team – Expert editors enhancing your visuals with cinematic precision.",
    "Strategic Content Planning – Tailored video roadmap designed to boost brand engagement.",
  ];

  const allFeaturesCovered = [
    "Monthly Video Delivery",
    "Premium Visual Quality",
    "Fast Turnaround Time",
    "Dedicated Creative Team",
    "Brand-Focused Approach",
    "Ongoing Project Support",
  ];

  const featureTextStyle = {
    fontFamily: "'Geist', sans-serif",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "22px",
    color: "#000000",
  };

  return (
    <section className="relative w-full overflow-hidden">
      {/* Top white background - 12% */}
      <div className="absolute top-0 left-0 right-0 h-[12%] bg-white z-0" />
      
      {/* Bottom gradient background - 88% */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[88%] z-0"
        style={{
          background: "linear-gradient(180deg, #1F0A3B 22%, #601A91 64%, #9220E1 94%)",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Heading - Using Mask group.svg */}
        <div className="flex justify-center mb-4">
          <Image
            src="/Mask group.svg"
            alt="Our Package"
            width={600}
            height={120}
            className="w-auto h-auto max-w-full"
            priority
          />
        </div>

        {/* Subtitle */}
        <p 
          className="text-center mt-4 text-white/70"
          style={{
            fontFamily: "'Geist', sans-serif",
            fontWeight: 400,
            fontSize: "24px",
            lineHeight: "22px",
          }}
        >
          Rotation, throttling, A/B tests, schedules & tracking.
        </p>

        {/* Cards Container */}
        <div className="mt-12 flex flex-col gap-8">
          {/* First Row - For Business */}
          <div className="flex flex-col lg:flex-row gap-6 justify-center">
            {/* Left Card - For Business */}
            
            <div 
              className="bg-white flex-1 max-w-[856px] flex flex-col"
              style={{
                borderRadius: "24px",
                border: "1.6px solid #E5E5E5",
                padding: "32px",
              }}
            >
              <h3 
                className="text-black mb-1"
                style={{
                  fontFamily: "'Clash Grotesk Variable', sans-serif",
                  fontWeight: 500,
                  fontSize: "40px",
                  lineHeight: "48px",
                }}
              >
                For Business
              </h3>
              <div className="w-full h-[1px] bg-black/40 my-4" />
            

              {/* Price and Toggle */}
              <div className="flex items-center gap-4 mb-6">
                <span 
                  className="text-black"
                  style={{
                    fontFamily: "'Clash Grotesk Variable', sans-serif",
                    fontWeight: 500,
                    fontSize: "36px",
                  }}
                >
                  $999
                </span>
                
                {/* Toggle - Purple outline style */}
                <div 
                  className="flex items-center rounded-full p-[3px]"
                  style={{
                    border: "1.5px solid #9220E1",
                    background: "#fff",
                  }}
                >
                  <button
                    onClick={() => setBusinessPlan("basic")}
                    className="px-5 py-1.5 rounded-full text-sm font-medium transition-all"
                    style={{
                      background: businessPlan === "basic" ? "#9220E1" : "transparent",
                      color: businessPlan === "basic" ? "#fff" : "#333",
                      fontFamily: "'Geist', sans-serif",
                      fontSize: "14px",
                    }}
                  >
                    Basic
                  </button>
                  <button
                    onClick={() => setBusinessPlan("premium")}
                    className="px-5 py-1.5 rounded-full text-sm font-medium transition-all"
                    style={{
                      background: businessPlan === "premium" ? "#9220E1" : "transparent",
                      color: businessPlan === "premium" ? "#fff" : "#333",
                      fontFamily: "'Geist', sans-serif",
                      fontSize: "14px",
                    }}
                  >
                    Premium
                  </button>
                </div>
              </div>

              {/* Features List - Blue ticks */}
              <div className="space-y-4 flex-1">
                {businessFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Image
                      src="/check_circle_24dp_E3E3E3_FILL1_wght400_GRAD0_opsz24 1 (1).svg"
                      alt="check"
                      width={22}
                      height={22}
                      className="mt-0.5 flex-shrink-0"
                    />
                    <span style={featureTextStyle}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="w-full h-[1px] bg-black/20 my-4" />

              {/* CTA Button - Purple */}
              <button
                className="w-full py-4 px-6 rounded-full text-white font-medium transition-all hover:opacity-90 mt-auto"
                style={{
                  background: "#9220E1",
                  fontFamily: "'Geist', sans-serif",
                  fontSize: "16px",
                  height:"3vw"
                }}
              >
                Automate your Workflows →
              </button>
            </div>

            {/* Right Card - All Features Covered (Business) */}
            <div 
              className="bg-white w-full lg:w-[380px] flex-shrink-0 flex flex-col"
              style={{
                borderRadius: "24px",
                border: "1.6px solid #E5E5E5",
                padding: "32px",
              }}
            >
              <h3 
                className="text-black"
                style={{
                  fontFamily: "'Clash Grotesk Variable', sans-serif",
                  fontWeight: 500,
                  fontSize: "24px",
                  lineHeight: "32px",
                }}
              >
                All Features Covered
              </h3>

              <div className="w-full h-[1px] bg-black/20 mt-4 mb-6" />

              {/* Features List - Blue ticks */}
              <div className="space-y-4 flex-1">
                {allFeaturesCovered.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Image
                      src="/check_circle_24dp_E3E3E3_FILL1_wght400_GRAD0_opsz24 1 (1).svg"
                      alt="check"
                      width={22}
                      height={22}
                      className="flex-shrink-0"
                    />
                    <span style={featureTextStyle}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="w-full h-[1px] bg-black/20 mt-6 mb-4" />

              <p 
                className="text-gray-500"
                style={{ 
                  fontFamily: "'Geist', sans-serif",
                  fontSize: "14px",
                }}
              >
                Connect with us for more details
              </p>
            </div>
          </div>

          {/* Second Row - For Branding */}
          <div className="flex flex-col lg:flex-row gap-6 justify-center">
            {/* Left Card - For Branding */}
            <div 
              className="bg-white flex-1 max-w-[856px] flex flex-col"
              style={{
                borderRadius: "24px",
                border: "1.6px solid #E5E5E5",
                padding: "32px",
              }}
            >
              {/* Header with logos */}
              <div className="flex items-center gap-4 flex-wrap">
                <h3 
                  className="text-black"
                  style={{
                    fontFamily: "'Clash Grotesk Variable', sans-serif",
                    fontWeight: 500,
                    fontSize: "40px",
                    lineHeight: "48px",
                  }}
                >
                  For Branding
                </h3>
                <div className="flex items-center ml-4">
                  <Image
                    src="/logo2.png"
                    alt="Kajkarma"
                    width={280}
                    height={28}
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="w-full h-[1px] bg-black/20 my-4" />

              {/* Price and Toggle - Green */}
              <div className="flex items-center gap-4 mb-6">
                <span 
                  className="text-black"
                  style={{
                    fontFamily: "'Clash Grotesk Variable', sans-serif",
                    fontWeight: 500,
                    fontSize: "36px",
                  }}
                >
                  $999
                </span>
                
                {/* Toggle - Green outline style */}
                <div 
                  className="flex items-center rounded-full p-[3px]"
                  style={{
                    border: "1.5px solid #2AB24B",
                    background: "#fff",
                  }}
                >
                  <button
                    onClick={() => setBrandingPlan("basic")}
                    className="px-5 py-1.5 rounded-full text-sm font-medium transition-all"
                    style={{
                      background: brandingPlan === "basic" ? "#2AB24B" : "transparent",
                      color: brandingPlan === "basic" ? "#fff" : "#333",
                      fontFamily: "'Geist', sans-serif",
                      fontSize: "14px",
                    }}
                  >
                    Basic
                  </button>
                  <button
                    onClick={() => setBrandingPlan("premium")}
                    className="px-5 py-1.5 rounded-full text-sm font-medium transition-all"
                    style={{
                      background: brandingPlan === "premium" ? "#2AB24B" : "transparent",
                      color: brandingPlan === "premium" ? "#fff" : "#333",
                      fontFamily: "'Geist', sans-serif",
                      fontSize: "14px",
                    }}
                  >
                    Premium
                  </button>
                </div>
              </div>

              {/* Features List - Green ticks */}
              <div className="space-y-4 flex-1">
                {businessFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Image
                      src="/check_circle_24dp_E3E3E3_FILL1_wght400_GRAD0_opsz24 1.svg"
                      alt="check"
                      width={22}
                      height={22}
                      className="mt-0.5 flex-shrink-0"
                    />
                    <span style={featureTextStyle}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="w-full h-[1px] bg-black/20 my-4" />

              {/* CTA Button - Green */}
              <button
                className="w-full py-4 px-6 rounded-full text-white font-medium transition-all hover:opacity-90 mt-auto"
                style={{
                  background: "#2AB24B",
                  fontFamily: "'Geist', sans-serif",
                  fontSize: "16px",
                  height:"3vw"
                }}
              >
                Automate your Workflows →
              </button>
            </div>

            {/* Right Card - All Features Covered (Branding) */}
            <div 
              className="bg-white w-full lg:w-[380px] flex-shrink-0 flex flex-col"
              style={{
                borderRadius: "24px",
                border: "1.6px solid #E5E5E5",
                padding: "32px",
              }}
            >
              <h3 
                className="text-black"
                style={{
                  fontFamily: "'Clash Grotesk Variable', sans-serif",
                  fontWeight: 500,
                  fontSize: "24px",
                  lineHeight: "32px",
                }}
              >
                All Features Covered
              </h3>

              <div className="w-full h-[1px] bg-black/20 mt-4 mb-6" />

              {/* Features List - Green ticks */}
              <div className="space-y-4 flex-1">
                {allFeaturesCovered.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Image
                      src="/check_circle_24dp_E3E3E3_FILL1_wght400_GRAD0_opsz24 1.svg"
                      alt="check"
                      width={22}
                      height={22}
                      className="flex-shrink-0"
                    />
                    <span style={featureTextStyle}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="w-full h-[1px] bg-black/20 mt-6 mb-4" />

              <p 
                className="text-gray-500"
                style={{ 
                  fontFamily: "'Geist', sans-serif",
                  fontSize: "14px",
                }}
              >
                7-day money-back guarantee
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
