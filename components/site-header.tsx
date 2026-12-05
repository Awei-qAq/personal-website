"use client"

import { useEffect, useState } from "react"

import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
] as const

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled
          ? "border-b border-border/70 bg-background/90 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20 md:px-8">
        <a
          href="#top"
          className={cn(
            "font-heading text-lg tracking-[0.08em] uppercase transition-colors md:text-xl",
            scrolled ? "text-foreground" : "text-white"
          )}
        >
          {site.name}
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-xs tracking-[0.18em] uppercase transition-opacity hover:opacity-70",
                scrolled ? "text-foreground/80" : "text-white/85"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${site.email}`}
          className={cn(
            "text-xs tracking-[0.16em] uppercase transition-opacity hover:opacity-70 md:hidden",
            scrolled ? "text-foreground/80" : "text-white/85"
          )}
        >
          Email
        </a>
      </div>
    </header>
  )
}
