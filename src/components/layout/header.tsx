"use client"

import Link from "next/link"
import Image from "next/image"
import { MobileNav } from "./mobile-nav"
import { ThemeToggle } from "./theme-toggle"
import { ChevronRight } from "lucide-react"

const NAV_ITEMS = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">

        {/* Logo — switches between light and dark variants */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="https://droomdroom.com/wp-content/uploads/2022/05/DroomDroom-Logo.png"
            alt="DroomDroom"
            width={140}
            height={30}
            className="block dark:hidden"
            style={{ height: "25px", width: "auto" }}
            unoptimized
          />
          <Image
            src="https://droomdroom.com/wp-content/uploads/2022/05/DroomDroom-Logo-Dark.png"
            alt="DroomDroom"
            width={140}
            height={30}
            className="hidden dark:block"
            style={{ height: "25px", width: "auto" }}
            unoptimized
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#setup"
            className="flex items-center gap-1 rounded-md px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "hsl(176 59% 43%)" }}
          >
            Add to Your Site
            <ChevronRight className="h-4 w-4" />
          </a>
          <ThemeToggle />
        </nav>

        {/* Mobile */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
