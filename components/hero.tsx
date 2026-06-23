'use client'

import Image from 'next/image'
import { ArrowDown, Mail, Phone } from 'lucide-react'

const stats = [
  { value: '8+', label: 'Months Experience' },
  { value: '3+', label: 'Projects Delivered' },
  { value: '15+', label: 'Skills Mastered' },
]

export default function Hero() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.72 0.19 38 / 0.12) 0%, transparent 70%), oklch(0.10 0.01 250)',
      }}
    >
      {/* Background decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(oklch(0.95 0.005 250) 1px, transparent 1px), linear-gradient(90deg, oklch(0.95 0.005 250) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-16">
        {/* Left: text content */}
        <div className="flex-1 text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8">
            <span className="size-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
            <span className="text-primary text-sm font-medium">Available for Freelance & Internships</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight mb-6"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Hi, I&apos;m{' '}
            <span className="text-primary">Arunesh E</span>
            <br />
            <span className="text-muted-foreground font-normal text-3xl sm:text-4xl lg:text-5xl">
              Creative Designer
            </span>
          </h1>

          <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
            A passionate UI/UX & Graphic Designer who transforms ideas into intuitive, visually
            striking digital experiences — every pixel driven by user empathy and storytelling.
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-center lg:justify-start gap-8 mb-10">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center lg:text-left">
                <p
                  className="text-2xl font-bold text-primary"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {value}
                </p>
                <p className="text-muted-foreground text-xs">{label}</p>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-12">
            <button
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 active:scale-95 transition-all glow-orange"
            >
              <Phone className="size-4" />
              {"Let's Talk"}
            </button>
            <a
              href="mailto:aruneshelay@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-semibold text-sm hover:border-primary/50 transition-colors"
            >
              <Mail className="size-4" />
              Email Me
            </a>
            <a
              href="https://www.behance.net/arunesh-e"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-semibold text-sm hover:border-primary/50 transition-colors"
            >
              Behance
            </a>
          </div>

          {/* Scroll cue */}
          <button
            onClick={() => scrollTo('#about')}
            className="inline-flex items-center gap-2 text-muted-foreground text-sm hover:text-foreground transition-colors animate-bounce"
            aria-label="Scroll to about section"
          >
            <ArrowDown className="size-4" />
            Scroll to explore
          </button>
        </div>

        {/* Right: profile image */}
        <div className="relative flex-shrink-0">
          {/* Glow ring */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle, oklch(0.72 0.19 38 / 0.25) 0%, transparent 70%)',
              transform: 'scale(1.15)',
            }}
            aria-hidden="true"
          />
          <div className="relative size-72 sm:size-80 lg:size-96 rounded-full overflow-hidden border-2 border-primary/30">
            <Image
              src="/images/profile.png"
              alt="Arunesh E — Creative Designer"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Floating badge — tools */}
          <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-2xl px-4 py-3 shadow-xl">
            <p className="text-muted-foreground text-xs mb-1">Tools</p>
            <p className="text-foreground text-sm font-semibold">Figma · Illustrator · PS</p>
          </div>

          {/* Floating badge — role */}
          <div className="absolute -top-4 -right-4 bg-primary rounded-2xl px-4 py-3 shadow-xl">
            <p className="text-primary-foreground text-xs font-bold">UI/UX & Graphic</p>
            <p className="text-primary-foreground/80 text-xs">Designer</p>
          </div>
        </div>
      </div>
    </section>
  )
}
