'use client'

import Image from 'next/image'
import { Phone } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
]

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arunesh-e' },
  { label: 'Behance', href: 'https://www.behance.net/arunesh-e' },
  { label: 'Instagram', href: '#' },
]

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer id="contact" className="bg-foreground px-6 pt-20 pb-10">
      <div className="max-w-6xl mx-auto">
        {/* Top section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="size-12 rounded-2xl overflow-hidden border border-white/20 flex-shrink-0">
                <Image
                  src="/images/profile-white.png"
                  alt="Arunesh E"
                  width={48}
                  height={48}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            <h2
              className="text-white text-2xl sm:text-3xl font-bold mb-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Ready to create with purpose?
            </h2>
            <p className="text-white/55 text-sm leading-relaxed mb-8 max-w-sm">
              If you&apos;re looking for a design partner who listens, understands, and crafts with
              intention, let&apos;s start the conversation.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                <Phone className="size-4" />
                {"Let's Talk"}
              </button>
              <a
                href="mailto:aruneshelay@gmail.com"
                className="px-5 py-3 rounded-full bg-white text-foreground text-sm font-semibold hover:bg-white/90 transition-colors"
              >
                Email Me
              </a>
            </div>
          </div>

          {/* Right: nav + social */}
          <div className="flex gap-16 justify-start md:justify-end">
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-5">Navigation</p>
              <ul className="space-y-3">
                {navLinks.map(({ label, href }) => (
                  <li key={label}>
                    <button
                      onClick={() => scrollTo(href)}
                      className="text-white/70 text-sm hover:text-white transition-colors"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-5">Social</p>
              <ul className="space-y-3">
                {socialLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-white/70 text-sm hover:text-white transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} All rights reserved
          </p>
          <p className="text-white/40 text-xs">
            Designed by{' '}
            <span className="text-white/70 font-medium">Arunesh E</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
