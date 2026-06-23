'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const nowWorking = [
  { src: '/images/project-crm.png', alt: 'Inteezo CRM' },
  { src: '/images/project-interiors.png', alt: 'Universal Interiors' },
  { src: '/images/project-yoga.png', alt: 'Yoga Neram' },
  { src: '/images/project-crm.png', alt: 'Inteezo CRM' },
]

const projects = [
  {
    title: 'Inteezo CRM',
    description:
      'Contributed to the design of Inteezo CRM by creating user flows, wireframes, prototypes, and high-fidelity interfaces. Collaborated with product and development teams to deliver user-friendly, responsive experiences.',
    client: 'Snapdeek Technologies',
    date: 'Oct 2025',
    tags: ['CRM Dashboard', 'Saas Application', 'Inteezo CRM', 'Figma'],
    image: '/images/project-crm.png',
    behance: 'https://www.behance.net/arunesh-e',
    iconBg: '#1a1a2e',
    iconText: 'IC',
  },
  {
    title: 'Universal Interiors',
    description:
      'Designed high-impact marketing creatives including posters, social media carousels, and promotional banners. Created visually engaging assets that strengthened brand identity and enhanced audience engagement.',
    client: 'Universal Interiors, Chennai',
    date: 'Aug 2025',
    tags: ['Social Media', 'Poster Design', 'Brand Identity', 'Adobe Illustrator'],
    image: '/images/project-interiors.png',
    behance: 'https://www.behance.net/arunesh-e',
    iconBg: '#c8a96e',
    iconText: 'UI',
  },
  {
    title: 'Yoga Neram',
    description:
      'Designed impactful brand and marketing assets including logo concepts, logo mockups, YouTube thumbnails, promotional posters, and creative banners. Developed a cohesive visual identity resonating with wellness.',
    client: 'Yoga Neram',
    date: 'Jun 2025',
    tags: ['Logo Design', 'Branding', 'YouTube Thumbnail', 'Visual Identity'],
    image: '/images/project-yoga.png',
    behance: 'https://www.behance.net/arunesh-e',
    iconBg: '#2e7d32',
    iconText: 'YN',
  },
]

export default function Projects() {
  return (
    <>
      {/* ── "Now Working On" marquee section ── */}
      <section className="bg-background py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center mb-6 gap-3">
            <span className="px-4 py-1.5 rounded-full border border-border text-foreground text-sm font-medium">
              Now Working On
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-center text-foreground"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Projects I&apos;m building at the moment
            </h2>
          </div>

          {/* Rounded card with horizontal scroll row */}
          <div className="rounded-3xl bg-surface border border-border p-6 overflow-hidden">
            <div className="overflow-x-auto pb-2 scroll-snap-x flex gap-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {nowWorking.map((t, i) => (
                <div
                  key={i}
                  className="scroll-snap-item flex-shrink-0 w-60 h-44 sm:w-72 sm:h-52 rounded-2xl overflow-hidden bg-muted"
                >
                  <Image
                    src={t.src}
                    alt={t.alt}
                    width={288}
                    height={208}
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Projects list ── */}
      <section id="projects" className="bg-background py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header row */}
          <div className="flex items-start justify-between gap-6 mb-12">
            <div>
              <span className="px-4 py-1.5 rounded-full border border-border text-foreground text-sm font-medium inline-block mb-4">
                Projects
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold text-foreground leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Showcasing Digital
                <br />
                Experiences Crafted for Impact
              </h2>
            </div>
            <a
              href="https://www.behance.net/arunesh-e"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-foreground text-sm font-medium hover:border-foreground transition-colors flex-shrink-0 mt-2"
            >
              All Projects
              <ArrowRight className="size-4" />
            </a>
          </div>

          {/* Project list — each is a full-width two-column card */}
          <div className="flex flex-col gap-6">
            {projects.map((project) => (
              <div
                key={project.title}
                className="rounded-3xl border border-border bg-surface overflow-hidden grid md:grid-cols-2"
              >
                {/* Left: meta */}
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    {/* Icon */}
                    <div
                      className="size-12 rounded-2xl flex items-center justify-center text-white font-bold text-sm mb-5"
                      style={{ background: project.iconBg }}
                    >
                      {project.iconText}
                    </div>

                    <h3
                      className="text-2xl font-bold text-foreground mb-3"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                      {project.description}
                    </p>

                    {/* Client & Date */}
                    <div className="space-y-3 mb-8">
                      <div className="flex items-center justify-between border-t border-border pt-3">
                        <span className="text-muted-foreground text-sm">Client</span>
                        <span className="text-foreground text-sm font-medium">{project.client}</span>
                      </div>
                      <div className="flex items-center justify-between border-t border-border pt-3">
                        <span className="text-muted-foreground text-sm">Date</span>
                        <span className="text-foreground text-sm font-medium">{project.date}</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full border border-border text-muted-foreground text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={project.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center bg-foreground text-background text-sm font-semibold py-3.5 rounded-xl hover:bg-foreground/85 transition-colors"
                  >
                    View on Behance
                  </a>
                </div>

                {/* Right: image */}
                <div className="relative min-h-[260px] md:min-h-0">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Mobile "All Projects" link */}
          <div className="mt-8 flex justify-center md:hidden">
            <a
              href="https://www.behance.net/arunesh-e"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-foreground text-sm font-medium hover:border-foreground transition-colors"
            >
              All Projects
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
