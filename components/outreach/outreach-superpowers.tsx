'use client';

import { useState } from 'react';

interface OutreachCard {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const outreachCards: OutreachCard[] = [
  {
    number: "01",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Unlimited Senders",
    description: "Rotate across unlimited sender email addresses and keep deliverability healthy without artificial caps.",
  },
  {
    number: "02",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Dedicated IP / Proxies",
    description: "Bring your own infrastructure via proxy URLs for full control of sender reputation and IPs.",
  },
  {
    number: "03",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "AI + Personalization",
    description: "Humanize, spin, and personalize with tokens (e.g., competitor call-outs, local references) at scale.",
  },
  {
    number: "04",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Event-Based Follow-ups",
    description: "Trigger next steps when emails are opened or unanswered so you never drop the thread.",
  },
  {
    number: "05",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
        <path d="M16 2V6M8 2V6M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "A/B Testing & Schedules",
    description: "Rotate templates/sequences, split test results, and send within precise hours or days.",
  },
  {
    number: "06",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
        <path d="M22 7L12 13L2 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Unibox Inbox",
    description: "Manage all sender inboxes in one centralized dashboard with IMAP, reply tracking, and more.",
  },
];

export function OutreachSuperpowers() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const getCardStyle = (index: number) => {
    const isActive = hoveredIndex === null ? index === 0 : hoveredIndex === index;
    
    if (isActive) {
      return {
        background: 'linear-gradient(180deg, #110B3B 17.42%, #39208F 75.2%, #6450F0 113.76%)',
        color: 'white',
      };
    }
    return {
      background: '#F8F8FC',
      color: '#191151',
    };
  };

  return (
    <section className="w-full py-16 md:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          {/* Outreach superpowers Badge */}
          <div className="mb-6">
            <div className="px-5 py-2 border border border-gray-400 rounded-full inline-block">
              <span className="text-sm font-medium text-gray-700">Outreach superpowers</span>
            </div>
          </div>

          {/* Main Heading */}
          <h2 className="font-clash font-medium text-[32px] sm:text-[40px] md:text-[48px] lg:text-[54px] leading-[1] tracking-[0%] text-center mb-4">
            <span className="text-gray-900">All the email automation</span>
            <br />
            <span className="text-gray-900">you </span>
            <span className="text-[#9220E1] ">actually need</span>
          </h2>

          {/* Subtitle */}
          <p className="text-gray-500 text-sm md:text-base">
            Rotation, throttling, A/B tests, schedules & tracking.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[10px] max-w-[1140px] mx-auto">
          {outreachCards.map((card, index) => {
            const cardStyle = getCardStyle(index);
            const isActive = hoveredIndex === null ? index === 0 : hoveredIndex === index;
            
            return (
              <div
                key={index}
                className="rounded-[16px] transition-all duration-300 cursor-pointer"
                style={{
                  width: '100%',
                  maxWidth: '370.67px',
                  height: '220px',
                  padding: '30px 28px',
                  ...cardStyle,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Top Row - Icon and Number */}
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isActive ? 'bg-white/20' : 'bg-[#7C3AED]/10'
                    }`}
                  >
                    <span className={isActive ? 'text-white' : 'text-[#7C3AED]'}>
                      {card.icon}
                    </span>
                  </div>
                  <span 
                    className={`text-sm font-medium px-3 py-1 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#7C3AED]/10 text-[#7C3AED]'
                    }`}
                  >
                    {card.number}
                  </span>
                </div>

                {/* Title */}
                <h3 
                  className={`font-clash font-semibold text-lg mb-2 ${
                    isActive ? 'text-white' : 'text-[#191151]'
                  }`}
                >
                  {card.title}
                </h3>

                {/* Description */}
                <p 
                  className={`text-sm leading-relaxed ${
                    isActive ? 'text-white/80' : 'text-gray-500'
                  }`}
                >
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <button className="px-6 py-3 bg-[#7C3AED] text-white rounded-full font-semibold text-sm hover:bg-[#6D28D9] transition-colors flex items-center gap-2">
            Get Started Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="px-6 py-3 border border-[#7C3AED] text-[#7C3AED] rounded-full font-semibold text-sm hover:bg-[#7C3AED]/5 transition-colors flex items-center gap-2">
            Watch demo video
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 3L19 12L5 21V3Z" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
