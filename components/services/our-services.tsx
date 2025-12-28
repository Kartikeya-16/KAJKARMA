'use client';

import Image from 'next/image';
import { useRef, useEffect, useState } from 'react';

interface ServiceCard {
  title: string;
  image: string;
  gradient: string;
  isWide?: boolean;
}

const services: ServiceCard[] = [
  {
    title: "Intelligent AI and Automation Systems",
    image: "/services/ai-automation.png",
    gradient: "from-purple-900 via-purple-700 to-purple-500",
    isWide: true,
  },
  {
    title: "Complete Marketing Ecosystem",
    image: "/services/marketing.png",
    gradient: "from-purple-400 via-pink-300 to-purple-500",
  },
  {
    title: "Creative Design & Branding",
    image: "/services/branding.png",
    gradient: "from-gray-100 via-purple-100 to-gray-200",
  },
  {
    title: "Web & App Development",
    image: "/services/development.png",
    gradient: "from-blue-600 via-indigo-500 to-purple-600",
  },
  {
    title: "SEO & Content Strategy",
    image: "/services/seo.png",
    gradient: "from-green-500 via-teal-400 to-cyan-500",
  },
];

export function OurServices() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const [sectionHeight, setSectionHeight] = useState(2500);

  useEffect(() => {
    // Calculate section height on mount
    if (cardsContainerRef.current) {
      const containerScrollWidth = cardsContainerRef.current.scrollWidth;
      const containerClientWidth = cardsContainerRef.current.clientWidth;
      const scrollableWidth = containerScrollWidth - containerClientWidth;
      // Multiply scrollable width by 1.5 to slow down the scroll speed
      setSectionHeight(window.innerHeight + scrollableWidth * 1.5);
    }

    const handleScroll = () => {
      if (!sectionRef.current || !cardsContainerRef.current) return;

      const section = sectionRef.current;
      const container = cardsContainerRef.current;
      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const windowHeight = window.innerHeight;

      // Calculate the scroll position relative to the section
      const sectionStart = -rect.top;
      const scrollableDistance = sectionHeight - windowHeight;
      
      // Calculate progress (0 to 1) - works both directions
      const progress = Math.max(0, Math.min(1, sectionStart / scrollableDistance));

      // Calculate horizontal scroll based on progress
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      container.scrollLeft = progress * maxScrollLeft;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', () => {
      if (cardsContainerRef.current) {
        const containerScrollWidth = cardsContainerRef.current.scrollWidth;
        const containerClientWidth = cardsContainerRef.current.clientWidth;
        const scrollableWidth = containerScrollWidth - containerClientWidth;
        setSectionHeight(window.innerHeight + scrollableWidth * 1.5);
      }
    });
    handleScroll(); // Initial call
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative bg-white"
      style={{ height: `${sectionHeight}px` }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="flex flex-col items-center text-center mb-12 md:mb-16 relative">
            {/* Floating Robot Icon - positioned to the left */}
           

            {/* Our Services Badge */}
            <div className="mb-6">
              <div className="px-5 py-2 border border border-gray-400 rounded-full inline-block">
                <span className="text-sm font-medium text-gray-700">Our Services</span>
              </div>
            </div>

            {/* Main Heading */}
            <h2 className="font-clash font-medium text-[32px] sm:text-[40px] md:text-[48px] lg:text-[54px] leading-[1] tracking-[0%] text-center mb-4">
              <span className="text-gray-900">Everything Your Brand Needs to</span>
              <br />
              <span className="text-[#7921CF]" style={{ lineHeight: '54px' }}>Grow and Succeed</span>
            </h2>

            {/* Subtitle */}
            <p className="text-gray-500 text-sm md:text-base max-w-lg">
              We deliver design, development, and marketing solutions
              <br className="hidden sm:block" />
              that move your business forward.
            </p>
          </div>

          {/* Service Cards */}
          <div 
            ref={cardsContainerRef}
            className="flex gap-[10px] overflow-x-hidden pb-4 scrollbar-hide"
          >
            {services.map((service, index) => (
              <div
                key={index}
                className="flex-shrink-0"
                style={{
                  width: service.isWide ? '620px' : '420px',
                }}
              >
                {/* Card */}
                <div className="group cursor-pointer">
                  {/* Image Container - Same height for all cards */}
                  <div 
                    className={`relative overflow-hidden bg-gradient-to-br ${service.gradient}`}
                    style={{
                      height: '420px',
                      borderRadius: '20px',
                    }}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>

                  {/* Title with Arrow and Underline */}
                  <div className="mt-4 text-gray-900 group-hover:text-[#7921CF] transition-colors">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-clash font-medium text-base md:text-lg lg:text-xl">
                        {service.title}
                      </h3>
                      <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                        <svg 
                          width="20" 
                          height="20" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path 
                            d="M7 17L17 7M17 7H7M17 7V17" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                    {/* Underline */}
                    <div className="h-[1px] w-full bg-gray-900 group-hover:bg-[#7921CF] transition-colors mt-2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
