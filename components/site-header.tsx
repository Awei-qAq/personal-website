import { site } from "@/lib/site"

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
] as const

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/95 text-foreground backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-3 sm:h-16 sm:flex-row sm:items-center sm:justify-between sm:py-0 md:px-8">
        <a
          href="#top"
          className="font-heading text-lg tracking-[0.08em] uppercase"
        >
          {site.name}
        </a>
        <nav
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
          aria-label="Primary"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs tracking-[0.16em] text-foreground/80 uppercase transition-opacity hover:opacity-70"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${site.email}`}
            className="text-xs tracking-[0.16em] text-foreground/80 uppercase transition-opacity hover:opacity-70"
          >
            Email
          </a>
        </nav>
      </div>
    </header>
  )
}
