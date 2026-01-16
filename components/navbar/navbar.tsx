"use client"

import React from "react"
import { SearchIcon, ChevronDown, ChevronRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CommandItem, SearchModal } from "@/components/ui/search-modal"
import { ServicesDropdown } from "./services-dropdown"
import { ResourcesDropdown, BlogItem } from "./resources-dropdown"

import Image from "next/image"

interface NavbarProps {
    blogs?: BlogItem[]
}

export function Navbar({ blogs = [] }: NavbarProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
    const [servicesOpen, setServicesOpen] = React.useState(false)
    const [resourcesOpen, setResourcesOpen] = React.useState(false)
    const [mobileServicesOpen, setMobileServicesOpen] = React.useState(false)
    const [mobileResourcesOpen, setMobileResourcesOpen] = React.useState(false)
    const [isAnimating, setIsAnimating] = React.useState(false)
    const [isResourcesAnimating, setIsResourcesAnimating] = React.useState(false)
    const servicesTimeoutRef = React.useRef<NodeJS.Timeout | null>(null)
    const resourcesTimeoutRef = React.useRef<NodeJS.Timeout | null>(null)

    const links = [
        { label: "Home", href: "/" },
        { label: "About Us", href: "#" },
        { label: "Our Services", href: "#", hasDropdown: true, isServices: true },
        { label: "Resources", href: "#", hasDropdown: true, isResources: true },
    ]

    const handleServicesMouseEnter = () => {
        if (servicesTimeoutRef.current) {
            clearTimeout(servicesTimeoutRef.current)
        }
        // Close resources if open
        if (resourcesOpen) {
            setResourcesOpen(false)
            setTimeout(() => setIsResourcesAnimating(false), 500)
        }
        setIsAnimating(true)
        setServicesOpen(true)
    }

    const handleServicesMouseLeave = () => {
        servicesTimeoutRef.current = setTimeout(() => {
            setServicesOpen(false)
            setTimeout(() => setIsAnimating(false), 500)
        }, 250)
    }

    const handleResourcesMouseEnter = () => {
        if (resourcesTimeoutRef.current) {
            clearTimeout(resourcesTimeoutRef.current)
        }
        // Close services if open
        if (servicesOpen) {
            setServicesOpen(false)
            setTimeout(() => setIsAnimating(false), 500)
        }
        setIsResourcesAnimating(true)
        setResourcesOpen(true)
    }

    const handleResourcesMouseLeave = () => {
        resourcesTimeoutRef.current = setTimeout(() => {
            setResourcesOpen(false)
            setTimeout(() => setIsResourcesAnimating(false), 500)
        }, 250)
    }

    const handleBackdropClick = () => {
        setServicesOpen(false)
        setResourcesOpen(false)
        setTimeout(() => {
            setIsAnimating(false)
            setIsResourcesAnimating(false)
        }, 500)
    }

    const handleHeaderMouseLeave = () => {
        handleServicesMouseLeave()
        handleResourcesMouseLeave()
    }

    const toggleMobileMenu = () => {
        if (mobileMenuOpen) {
            setMobileMenuOpen(false)
            setMobileServicesOpen(false)
        } else {
            setMobileMenuOpen(true)
        }
    }

    const handleMobileServicesToggle = () => {
        setMobileServicesOpen(!mobileServicesOpen)
    }

    // Prevent body scroll when mobile menu is open
    React.useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [mobileMenuOpen])

    return (
        <>
            <header
                className={cn(
                    "sticky top-0 z-50 w-full bg-white",
                )}
                onMouseLeave={handleHeaderMouseLeave}
            >
                {/* Main Navbar */}
                <nav className={cn(
                    "mx-auto flex h-12 sm:h-14 md:h-[60px] lg:h-[65px] w-full max-w-[1298px] items-center justify-between lg:justify-center lg:gap-8 px-5 sm:px-6 lg:px-8 xl:px-10",
                    mobileMenuOpen ? "" : "border-b border-gray-200/60"
                )}>
                    {/* Logo Section */}
                    <div className="flex cursor-pointer items-center lg:w-9 lg:justify-center z-50">
                        <Image src="/logo.svg" alt="Logo" width={20} height={20} className="size-5 sm:size-6" />
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden items-center justify-center gap-4 lg:gap-5 lg:flex">
                        {links.map((link) => (
                            <div
                                key={link.label}
                                className="relative"
                                onMouseEnter={
                                    link.isServices 
                                        ? handleServicesMouseEnter 
                                        : link.isResources 
                                            ? handleResourcesMouseEnter 
                                            : undefined
                                }
                            >
                                <a
                                    className={cn(
                                        "text-[14px] font-medium transition-all duration-300 flex items-center gap-1",
                                        "leading-[100%] tracking-[0%]",
                                        "font-sans",
                                        (link.isServices && servicesOpen) || (link.isResources && resourcesOpen)
                                            ? "text-[#6F5CF3]" 
                                            : "text-black hover:text-[#6F5CF3]"
                                    )}
                                    href={link.href}
                                >
                                    {link.label}
                                    {link.hasDropdown && (
                                        <ChevronDown 
                                            className={cn(
                                                "h-3.5 w-3.5 stroke-[2.5] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                                                (link.isServices && servicesOpen) || (link.isResources && resourcesOpen)
                                                    ? "rotate-180 text-[#6F5CF3]" 
                                                    : "text-black/70"
                                            )} 
                                        />
                                    )}
                                </a>
                            </div>
                        ))}
                    </div>

                    {/* Right Side - Contact Button, Search & Mobile Menu Toggle */}
                    <div className="flex items-center gap-2 z-50">
                        {/* Contact Us Button - Desktop only */}
                        <a
                            href="/contact"
                            className="hidden lg:flex items-center justify-center px-5 py-2 bg-black text-white text-[14px] font-medium rounded-full hover:bg-black/90 transition-colors"
                        >
                            Contact Us
                        </a>

                        {/* Search - hide on mobile when menu is open */}
                        <div className={cn(mobileMenuOpen && "lg:block hidden")}>
                            <SearchModal data={searchItems}>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-9 hover:bg-transparent"
                                >
                                    <SearchIcon className="size-[18px] text-black" />
                                    <span className="sr-only">Search</span>
                                </Button>
                            </SearchModal>
                        </div>

                        {/* Close button when menu is open (Apple style) */}
                        <button
                            onClick={toggleMobileMenu}
                            className="lg:hidden relative w-9 h-9 flex items-center justify-center"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? (
                                <X className="size-5 text-black" strokeWidth={1.5} />
                            ) : (
                                <div className="relative w-[18px] h-[14px] flex flex-col justify-between">
                                    <span className="w-full h-[2px] bg-black rounded-full" />
                                    <span className="w-full h-[2px] bg-black rounded-full" />
                                    <span className="w-full h-[2px] bg-black rounded-full" />
                                </div>
                            )}
                        </button>
                    </div>
                </nav>

                {/* Desktop Services Dropdown */}
                <div 
                    className={cn(
                        "absolute left-0 right-0 top-full z-50 hidden lg:block overflow-hidden",
                    )}
                    onMouseEnter={handleServicesMouseEnter}
                    style={{
                        height: isAnimating || servicesOpen ? 'auto' : '0',
                    }}
                >
                    <div 
                        style={{
                            transform: servicesOpen ? 'translateY(0%)' : 'translateY(-100%)',
                            opacity: servicesOpen ? 1 : 0,
                            transition: servicesOpen 
                                ? 'transform 700ms cubic-bezier(0.33, 1, 0.68, 1), opacity 500ms ease-out'
                                : 'transform 600ms cubic-bezier(0.32, 0, 0.67, 0), opacity 400ms ease-in',
                        }}
                    >
                        <ServicesDropdown isOpen={servicesOpen} />
                    </div>
                </div>

                {/* Desktop Resources Dropdown */}
                <div 
                    className={cn(
                        "absolute left-0 right-0 top-full z-50 hidden lg:block overflow-hidden",
                    )}
                    onMouseEnter={handleResourcesMouseEnter}
                    style={{
                        height: isResourcesAnimating || resourcesOpen ? 'auto' : '0',
                    }}
                >
                    <div 
                        style={{
                            transform: resourcesOpen ? 'translateY(0%)' : 'translateY(-100%)',
                            opacity: resourcesOpen ? 1 : 0,
                            transition: resourcesOpen 
                                ? 'transform 700ms cubic-bezier(0.33, 1, 0.68, 1), opacity 500ms ease-out'
                                : 'transform 600ms cubic-bezier(0.32, 0, 0.67, 0), opacity 400ms ease-in',
                        }}
                    >
                        <ResourcesDropdown isOpen={resourcesOpen} blogs={blogs} />
                    </div>
                </div>
            </header>

            {/* Desktop Backdrop */}
            <div 
                className={cn(
                    "fixed inset-0 z-40 hidden lg:block",
                )}
                style={{ 
                    top: "65px",
                    background: (servicesOpen || resourcesOpen) ? "rgba(10, 14, 49, 0.12)" : "rgba(10, 14, 49, 0)",
                    backdropFilter: (servicesOpen || resourcesOpen) ? "blur(12px)" : "blur(0px)",
                    WebkitBackdropFilter: (servicesOpen || resourcesOpen) ? "blur(12px)" : "blur(0px)",
                    opacity: (servicesOpen || resourcesOpen) ? 1 : 0,
                    visibility: (servicesOpen || resourcesOpen || isAnimating || isResourcesAnimating) ? 'visible' : 'hidden',
                    pointerEvents: (servicesOpen || resourcesOpen) ? 'auto' : 'none',
                    transition: (servicesOpen || resourcesOpen) 
                        ? 'background 600ms ease-out, backdrop-filter 600ms ease-out, opacity 600ms ease-out'
                        : 'background 500ms ease-in, backdrop-filter 500ms ease-in, opacity 500ms ease-in',
                }}
                onClick={handleBackdropClick}
            />

            {/* Apple-style Full Screen Mobile Menu */}
            <div 
                className={cn(
                    "fixed inset-x-0 top-12 sm:top-14 bottom-0 z-40 lg:hidden bg-white",
                    "transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
                    mobileMenuOpen 
                        ? "opacity-100 visible" 
                        : "opacity-0 invisible pointer-events-none"
                )}
                style={{
                    transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(-10px)',
                }}
            >
                {/* Scrollable Content */}
                <div className="h-full overflow-y-auto">
                    {/* Divider at top */}
                    <div className="border-t border-gray-200/80" />
                    
                    {/* Menu Links */}
                    <div className="pt-1">
                        {links.map((link, index) => (
                            <div 
                                key={link.label}
                                style={{
                                    opacity: mobileMenuOpen ? 1 : 0,
                                    transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(-12px)',
                                    transition: `opacity 350ms ease ${80 + index * 40}ms, transform 350ms ease ${80 + index * 40}ms`,
                                }}
                            >
                                {link.isServices ? (
                                    <>
                                        <button
                                            onClick={handleMobileServicesToggle}
                                            className="w-full flex items-center justify-between px-5 py-[14px] text-[17px] font-normal text-[#1d1d1f] active:bg-gray-100/60 transition-colors"
                                        >
                                            <span className="tracking-[-0.01em]">{link.label}</span>
                                            <ChevronRight 
                                                className={cn(
                                                    "h-[18px] w-[18px] stroke-[1.5] text-[#86868b] transition-transform duration-300",
                                                    mobileServicesOpen && "rotate-90"
                                                )} 
                                            />
                                        </button>
                                        
                                        {/* Services Submenu */}
                                        <div 
                                            className="overflow-hidden bg-[#f5f5f7]"
                                            style={{
                                                maxHeight: mobileServicesOpen ? '2000px' : '0',
                                                opacity: mobileServicesOpen ? 1 : 0,
                                                transition: 'max-height 500ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms ease',
                                            }}
                                        >
                                            <ServicesDropdown isOpen={mobileServicesOpen} />
                                        </div>
                                        
                                        {/* Divider */}
                                        <div className="mx-5 border-b border-gray-200/80" />
                                    </>
                                ) : link.isResources ? (
                                    <>
                                        <button
                                            onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                                            className="w-full flex items-center justify-between px-5 py-[14px] text-[17px] font-normal text-[#1d1d1f] active:bg-gray-100/60 transition-colors"
                                        >
                                            <span className="tracking-[-0.01em]">{link.label}</span>
                                            <ChevronRight 
                                                className={cn(
                                                    "h-[18px] w-[18px] stroke-[1.5] text-[#86868b] transition-transform duration-300",
                                                    mobileResourcesOpen && "rotate-90"
                                                )} 
                                            />
                                        </button>
                                        
                                        {/* Resources Submenu */}
                                        <div 
                                            className="overflow-hidden bg-[#f5f5f7]"
                                            style={{
                                                maxHeight: mobileResourcesOpen ? '2000px' : '0',
                                                opacity: mobileResourcesOpen ? 1 : 0,
                                                transition: 'max-height 500ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms ease',
                                            }}
                                        >
                                            <ResourcesDropdown isOpen={mobileResourcesOpen} blogs={blogs} />
                                        </div>
                                        
                                        {/* Divider */}
                                        <div className="mx-5 border-b border-gray-200/80" />
                                    </>
                                ) : (
                                    <>
                                        <a
                                            href={link.href}
                                            className="flex items-center justify-between px-5 py-[14px] text-[17px] font-normal text-[#1d1d1f] active:bg-gray-100/60 transition-colors"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            <span className="tracking-[-0.01em]">{link.label}</span>
                                            {link.hasDropdown && (
                                                <ChevronRight className="h-[18px] w-[18px] stroke-[1.5] text-[#86868b]" />
                                            )}
                                        </a>
                                        
                                        {/* Divider */}
                                        <div className="mx-5 border-b border-gray-200/80" />
                                    </>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Bottom spacer for scroll */}
                    <div className="h-32" />
                </div>
            </div>
        </>
    )
}

const searchItems: CommandItem[] = [
    {
        id: "blog-1",
        title: "The Future of Web Dev",
        description: "A quick look at upcoming web technologies.",
        category: "Web Dev",
    },
    {
        id: "blog-2",
        title: "Minimalist Design Tips",
        description: "Learn how less can often be more in UI design.",
        category: "Design",
    },
]
