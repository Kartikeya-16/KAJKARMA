"use client";

const benefits = [
  {
    title: "Saves Time",
    description: "Automates repetitive tasks so your team can focus on important work.",
  },
  {
    title: "Reduces Errors",
    description: "Consistent workflows minimize manual mistakes.",
  },
  {
    title: "Cuts Costs",
    description: "Scale operations without increasing staff or overhead.",
  },
  {
    title: "Boosts Growth",
    description: "Faster processes lead to better customer experience and higher conversions.",
  },
];

export function WhatWeDoSection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="max-w-[1100px] mx-auto">
        {/* Section Heading */}
        <h2 className="font-clash font-medium text-[32px] sm:text-[40px] md:text-[48px] lg:text-[54px] leading-[1] lg:leading-[54px] tracking-[0%] text-center text-[#0C1B33] mb-10 sm:mb-12 md:mb-16">
          What We Do For You
        </h2>

        {/* Benefits List */}
        <div className="flex flex-col">
          {benefits.map((benefit, index) => (
            <div key={index}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between py-6 sm:py-7 md:py-8 gap-2 md:gap-8">
                {/* Title */}
                <h3 className="font-clash font-medium text-[22px] sm:text-[26px] md:text-[30px] lg:text-[34px] leading-tight text-[#0C1B33] md:min-w-[280px] lg:min-w-[320px]">
                  {benefit.title}
                </h3>
                
                {/* Description */}
                <p className="font-geist font-light text-[16px] sm:text-[20px] md:text-[24px] lg:text-[28px] leading-[1.3] lg:leading-[36px] tracking-[0%] text-[#4A5568] md:flex-1">
                  {benefit.description}
                </p>
              </div>
              
              {/* Divider line - after each item except the last */}
              {index < benefits.length - 1 && (
                <div className="w-full h-[1px] bg-[#E2E8F0]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
