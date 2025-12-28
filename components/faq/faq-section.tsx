"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: "What industries does Kajkarma work with?",
    answer: "We collaborate with startups, small businesses, and established brands across tech, education, retail, and more — customizing every solution to fit your goals",
  },
  {
    question: "Can you handle projects from start to finish?",
    answer: "Yes, we provide end-to-end project management, from initial concept and design through development, testing, and deployment. Our team ensures seamless execution at every stage.",
  },
  {
    question: "Do you offer white label or partnership services?",
    answer: "Absolutely! We offer white label solutions that allow you to deliver high-quality digital products under your own brand. Our partnership programs are designed to help agencies and businesses scale efficiently.",
  },
  {
    question: "How long does it take to complete a project?",
    answer: "Project timelines vary based on scope and complexity. Typically, smaller projects take 2-4 weeks, while larger enterprise solutions may take 2-3 months. We provide detailed timelines during our initial consultation.",
  },
  {
    question: "How long does it take to complete a project?",
    answer: "Project timelines vary based on scope and complexity. Typically, smaller projects take 2-4 weeks, while larger enterprise solutions may take 2-3 months. We provide detailed timelines during our initial consultation.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section
      className="w-full py-16 md:py-20 lg:py-24"
      style={{
        background: "linear-gradient(180deg, #110B3B 17.42%, #39208F 75.2%, #6450F0 113.76%)",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-12 md:mb-16 gap-8">
          {/* Main Heading */}
          <h2
            className="text-white"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 500,
              fontSize: "clamp(30px, 5vw, 64px)",
              lineHeight: "76px",
              letterSpacing: "0%",
            }}
          >
            Frequently
            <br />
            Asked Questions
          </h2>

          {/* Side Text */}
          <p
            className="text-white max-w-[400px] lg:text-left text-sm"
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 300,
              fontSize: "17px",
              lineHeight: "150%",
              letterSpacing: "0%",
            }}
          >
            We've compiled a few common questions to help you understand how Kajkarma works, delivers, and supports your digital growth.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-0">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div
                key={index}
                className="border-t border-white/20"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-6 flex items-start justify-between text-left gap-4"
                >
                  <div className="flex-1 " >
                    <span
                      className="text-white block font-medium"
                      style={{
                        fontFamily: "Poppins, sans-serif",
                        fontWeight: 500,
                        fontSize: "clamp(18px, 2.5vw, 28px)",
                        lineHeight: "1.4",
                        letterSpacing: "0%",
            
                      }}
                    >
                      {item.question}
                    </span>
                    
                    {/* Answer - shown when open */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? "max-h-40 mt-2 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p
                        className="text-white max-w-xl"
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontWeight: 400,
                          fontSize: "15px",
                          lineHeight: "160%",
                          letterSpacing: "0%",
                        }}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                  
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isOpen 
                        ? "bg-white" 
                        : "bg-transparent border border-white/40"
                    }`}
                  >
                    {/* Arrow icon - points right by default, rotates to point up when open */}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className={`transition-transform duration-300 ${
                        isOpen ? "-rotate-45" : "rotate-0"
                      }`}
                    >
                      <path
                        d="M5 12H19M19 12L12 5M19 12L12 19"
                        stroke={isOpen ? "#6450F0" : "white"}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </button>
              </div>
            );
          })}
          {/* Bottom border */}
          <div className="border-t border-white/20"></div>
        </div>
      </div>
    </section>
  );
}
