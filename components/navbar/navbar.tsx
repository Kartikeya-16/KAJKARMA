"use client"

import React from "react"
import { Grid2x2PlusIcon, MenuIcon, SearchIcon, ChevronDown } from "lucide-react"
import { Sheet, SheetContent, SheetFooter } from "@/components/ui/sheet"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CommandItem, SearchModal } from "@/components/ui/search-modal"

import Image from "next/image"

export function Navbar() {
    const [open, setOpen] = React.useState(false)

    const links = [
        { label: "Home", href: "#" },
        { label: "About Us", href: "#" },
        { label: "Our Services", href: "#", hasDropdown: true },
        { label: "Automations", href: "#", hasDropdown: true },
        { label: "Resources", href: "#", hasDropdown: true },
        { label: "Products", href: "#", hasDropdown: true },
        { label: "Contact Us", href: "#" },
    ]

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full border-b bg-white",
            )}
        >
            <nav className="mx-auto flex h-14 sm:h-16 md:h-[60px] lg:h-[65px] w-full max-w-[1298px] items-center justify-between lg:justify-center lg:gap-8 px-4 sm:px-6 lg:px-0">
                {/* Logo Section - Wrapped to match Search width (w-9 = 36px) for perfect centering */}
                <div className="flex cursor-pointer items-center lg:w-9 lg:justify-center">
                    <Image src="/logo.svg" alt="Logo" width={20} height={20} className="size-5 sm:size-6" />
                </div>

                {/* Desktop Links - Adjusted spacing visually as per image analysis (approx 100-120px) */}
                {/* Desktop Links - Centered because of flex layout and balanced outer items */}
                <div className="hidden items-center justify-center gap-4 lg:gap-5 lg:flex">
                    {links.map((link) => (
                        <a
                            key={link.label}
                            className={cn(
                                "text-[14px] font-medium text-black hover:text-black/70 transition-colors flex items-center gap-1",
                                "leading-[100%] tracking-[0%]", // Exact font properties
                                "font-sans"
                            )}
                            href={link.href}
                        >
                            {link.label}
                            {link.hasDropdown && <ChevronDown className="h-3.5 w-3.5 text-black stroke-[3]" />}
                        </a>
                    ))}
                </div>

                {/* Search Icon */}
                {/* Search Icon - Width fixed to w-9 (36px) by the button size itself */}
                <div className="flex items-center gap-1 sm:gap-2">
                    <SearchModal data={blogs}>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="size-8 sm:size-9 hover:bg-transparent"
                        >
                            <SearchIcon className="size-4 sm:size-5 text-black" />
                            <span className="sr-only">Search</span>
                        </Button>
                    </SearchModal>

                    <Sheet open={open} onOpenChange={setOpen}>
                        <Button
                            size="icon"
                            variant="outline"
                            onClick={() => setOpen(!open)}
                            className="lg:hidden"
                        >
                            <MenuIcon className="size-4" />
                        </Button>
                        <SheetContent
                            className="bg-background/95 supports-[backdrop-filter]:bg-background/80 gap-0 backdrop-blur-lg"
                            showClose={false}
                            side="left"
                        >
                            <div className="grid gap-y-2 overflow-y-auto px-4 pt-12 pb-5">
                                {links.map((link) => (
                                    <a
                                        key={link.label}
                                        className={buttonVariants({
                                            variant: "ghost",
                                            className: "justify-start",
                                        })}
                                        href={link.href}
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                            <SheetFooter>
                                <Button variant="outline">Sign In</Button>
                                <Button>Get Started</Button>
                            </SheetFooter>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>

        </header>
    )
}

const blogs: CommandItem[] = [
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
