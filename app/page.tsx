import Image from "next/image"

import { FadeIn } from "@/components/fade-in"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { pricing, site, works } from "@/lib/site"
import { cn } from "@/lib/utils"

export default function Page() {
  return (
    <div id="top" className="min-h-svh bg-background text-foreground">
      <SiteHeader />

      <main>
        <section className="relative flex min-h-svh items-end overflow-hidden">
          <Image
            src="/images/hero.jpg"
            alt="Placeholder hero photograph — replace with a signature image"
            fill
            priority
            sizes="100vw"
            className="object-cover animate-hero-zoom"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/55"
            aria-hidden
          />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-32 md:px-8 md:pb-24">
            <p className="mb-4 text-xs tracking-[0.28em] text-white/70 uppercase animate-fade-up">
              {site.role}
            </p>
            <h1 className="font-heading max-w-3xl text-5xl leading-[0.95] text-white sm:text-6xl md:text-7xl lg:text-8xl animate-fade-up [animation-delay:120ms]">
              {site.name}
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/85 md:text-lg animate-fade-up [animation-delay:220ms]">
              {site.tagline}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3 animate-fade-up [animation-delay:320ms]">
              <Button
                nativeButton={false}
                render={<a href="#work" />}
                size="lg"
                className="min-w-36 bg-white text-neutral-950 hover:bg-white/90"
              >
                View work
              </Button>
              <Button
                nativeButton={false}
                render={<a href={`mailto:${site.email}`} />}
                variant="outline"
                size="lg"
                className="min-w-36 border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                Get in touch
              </Button>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-32 border-b border-border/80">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12 md:gap-16 md:px-8 md:py-32">
            <FadeIn className="md:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src="/images/about.jpg"
                  alt="Placeholder still life: a film camera and instant photos on a map — replace with a portrait of you"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn className="flex flex-col justify-center md:col-span-7" delayMs={120}>
              <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">
                Introduction
              </p>
              <h2 className="font-heading mt-4 text-3xl leading-tight md:text-4xl lg:text-5xl">
                {site.intro}
              </h2>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                {site.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        <section id="work" className="scroll-mt-32 border-b border-border/80">
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-8 md:py-32">
            <FadeIn>
              <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">
                Selected work
              </p>
              <h2 className="font-heading mt-4 max-w-xl text-3xl md:text-4xl">
                A small edit of recent photographs.
              </h2>
            </FadeIn>

            <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:gap-5">
              {works.map((work, index) => (
                <FadeIn
                  key={work.src}
                  delayMs={index * 60}
                  className="mb-4 break-inside-avoid lg:mb-5"
                >
                  <figure className="group relative overflow-hidden bg-muted">
                    <div
                      className={cn(
                        "relative w-full",
                        work.span === "tall" && "aspect-[3/4]",
                        work.span === "wide" && "aspect-[16/10]",
                        (!work.span || work.span === "default") && "aspect-[4/5]"
                      )}
                    >
                      <Image
                        src={work.src}
                        alt={work.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="flex items-baseline justify-between gap-4 px-1 pt-3">
                      <span className="text-sm tracking-wide">{work.title}</span>
                      <span className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                        {work.category}
                      </span>
                    </figcaption>
                  </figure>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-32 border-b border-border/80">
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-8 md:py-32">
            <FadeIn className="max-w-2xl">
              <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">
                Pricing
              </p>
              <h2 className="font-heading mt-4 text-3xl md:text-4xl">
                Clear packages for common sessions.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                Travel outside the city and custom briefs are quoted separately.
                Every package includes a planning call and personal delivery.
              </p>
            </FadeIn>

            <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              {pricing.map((tier, index) => (
                <FadeIn key={tier.name} delayMs={index * 90}>
                  <article
                    className={cn(
                      "flex h-full flex-col border-t pt-6",
                      tier.featured ? "border-foreground" : "border-border"
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-heading text-2xl">{tier.name}</h3>
                      {tier.featured ? (
                        <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                          Most booked
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-4 font-heading text-3xl tracking-tight">
                      {tier.price}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {tier.description}
                    </p>
                    <ul className="mt-8 flex-1 space-y-3 text-sm text-foreground/85">
                      {tier.includes.map((item) => (
                        <li key={item} className="border-b border-border/70 pb-3">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Button
                      nativeButton={false}
                      render={
                        <a
                          href={`mailto:${site.email}?subject=${encodeURIComponent(
                            `${tier.name} session inquiry`
                          )}`}
                        />
                      }
                      variant={tier.featured ? "default" : "outline"}
                      size="lg"
                      className="mt-8 w-full"
                    >
                      Inquire
                    </Button>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-32">
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-8 md:py-32">
            <FadeIn className="mx-auto max-w-2xl text-center">
              <p className="text-xs tracking-[0.24em] text-muted-foreground uppercase">
                Contact
              </p>
              <h2 className="font-heading mt-4 text-3xl md:text-5xl">
                Tell me about the photographs you have in mind.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                Share dates, location, and a few references. I usually reply within
                two business days.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="font-heading mt-10 inline-block text-2xl tracking-wide underline decoration-foreground/25 underline-offset-8 transition-colors hover:decoration-foreground md:text-4xl"
              >
                {site.email}
              </a>
            </FadeIn>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <p className="font-heading tracking-[0.12em] text-foreground uppercase">
            {site.name}
          </p>
          <p>© {new Date().getFullYear()} — All photographs placeholder until replaced.</p>
          <a
            href={`mailto:${site.email}`}
            className="transition-colors hover:text-foreground"
          >
            {site.email}
          </a>
        </div>
      </footer>
    </div>
  )
}
