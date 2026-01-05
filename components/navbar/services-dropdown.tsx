"use client"

import React from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

interface ServiceCard {
  title: string
  subtitle: string
  image: string
  href: string
}

const services: ServiceCard[] = [
  {
    title: "Web & App Development",
    subtitle: "Fast. Secure. Smart.",
    image: "/page9 hero.png",
    href: "/page9",
  },
  {
    title: "Sales & Outreach Services",
    subtitle: "Boost Conversions",
    image: "/page10.png",
    href: "/page10",
  },
  {
    title: "Automation & AI Agents",
    subtitle: "AI-Powered Efficiency",
    image: "/page7.png",
    href: "/page7",
  },
  {
    title: "Marketing & Growth Solutions",
    subtitle: "Engage. Grow. Win.",
    image: "/hero.png",
    href: "/ai-demo",
  },
]

interface ServicesDropdownProps {
  isOpen: boolean
}

export function ServicesDropdown({ isOpen }: ServicesDropdownProps) {
  return (
    <div className="w-full bg-white lg:border-b lg:border-gray-100/80 lg:shadow-2xl lg:shadow-black/[0.08]">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        {/* Services Header */}
        <h3
          className="font-geist font-normal text-[12px] sm:text-[13px] lg:text-[14px] leading-[125%] tracking-[0.5px] uppercase mb-4 lg:mb-6 text-[#86868b]"
          style={{
            opacity: isOpen ? 1 : 0,
            transform: isOpen ? 'translateY(0)' : 'translateY(-10px)',
            transition: 'opacity 400ms ease 100ms, transform 400ms ease 100ms',
          }}
        >
          Services
        </h3>

        {/* Services Grid - 1 col mobile, 2 cols desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
          {services.map((service, index) => (
            <ServiceCardItem 
              key={index} 
              service={service} 
              index={index} 
              isOpen={isOpen}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function ServiceCardItem({ 
  service, 
  index, 
  isOpen 
}: { 
  service: ServiceCard
  index: number
  isOpen: boolean
}) {
  const delay = 50 + (index * 30)
  
  return (
    <a
      href={service.href}
      className="group flex items-center gap-4 lg:gap-5 p-3.5 lg:p-4 rounded-xl lg:rounded-[14px]
        bg-transparent lg:bg-[#f5f5f7]/50 border-0 lg:border lg:border-gray-200/60
        hover:bg-[#f5f5f7] lg:hover:bg-[#f0f0f2] lg:hover:border-gray-300/60
        active:bg-[#e8e8ed] lg:active:scale-[0.995]
        transition-all duration-200 lg:duration-200"
      style={{
        opacity: isOpen ? 1 : 0,
        transform: isOpen ? 'translateY(0)' : 'translateY(12px)',
        transition: `opacity 400ms ease ${delay}ms, transform 400ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, 
          background 200ms ease, border-color 200ms ease`,
      }}
    >
      {/* Service Image */}
      <div
        className="relative flex-shrink-0 rounded-lg overflow-hidden bg-gray-100
          w-[90px] h-[60px] sm:w-[100px] sm:h-[68px] lg:w-[130px] lg:h-[85px]"
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Service Content */}
      <div className="flex flex-col justify-center flex-1 min-w-0 py-1">
        {/* Service Title */}
        <h4 
          className="font-geist font-medium text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.3] tracking-[-0.01em] text-[#1d1d1f]
            transition-colors duration-200 ease-out group-hover:text-[#6F5CF3]"
        >
          {service.title}
        </h4>

        {/* Service Subtitle */}
        <p 
          className="font-geist font-normal text-[13px] lg:text-[14px] leading-[1.3] mt-1 text-[#86868b]
            transition-colors duration-200 ease-out group-hover:text-[#6e6e73]"
        >
          {service.subtitle}
        </p>

        {/* View Services - Desktop only */}
        <div className="hidden lg:flex items-center mt-2">
          <span 
            className="font-inter font-medium text-[12px] leading-[100%] text-[#6F5CF3]/70
              transition-all duration-200 ease-out group-hover:text-[#6F5CF3]"
          >
            View Services
          </span>
          <ArrowRight 
            className="w-3.5 h-3.5 ml-1 text-[#6F5CF3]/50
              transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
              group-hover:text-[#6F5CF3] group-hover:translate-x-1" 
          />
        </div>
      </div>

      {/* Mobile Arrow */}
      <ArrowRight 
        className="lg:hidden w-4 h-4 text-[#86868b] flex-shrink-0
          transition-all duration-200 group-hover:text-[#6F5CF3] group-hover:translate-x-0.5" 
      />
    </a>
  )
}
