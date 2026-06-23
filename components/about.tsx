'use client'

import Image from 'next/image'

const stats = [
  {
    value: '8+',
    label: 'Months',
    sub: 'Hands-on experience building user-centric websites and interfaces that balance creativity with measurable business impact.',
  },
  {
    value: '3+',
    label: 'Projects',
    sub: 'Delivered across diverse industries, each tailored to unique brand goals and technical requirements.',
  },
  {
    value: '100%',
    label: 'Satisfaction',
    sub: 'Achieved through clear communication, precise execution, and a strong focus on client satisfaction.',
  },
]

export default function About() {
  return (
    <section id="about" className="bg-surface py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Bento grid: dark bio card + stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Dark bio card */}
          <div className="rounded-3xl bg-foreground text-background p-8 md:p-10 flex flex-col justify-between min-h-[340px]">
            <div className="flex items-start gap-4 mb-6">
              <div className="size-14 rounded-2xl overflow-hidden border-2 border-white/20 flex-shrink-0">
                <Image
                  src="/images/profile-white.png"
                  alt="Arunesh E"
                  width={56}
                  height={56}
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <p className="text-white/50 text-xs uppercase tracking-widest">Designer</p>
                <p className="text-white font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                  Arunesh E
                </p>
                <p className="text-white/50 text-sm">Chennai, India</p>
              </div>
            </div>

            <div>
              <h2 className="text-white text-xl font-bold leading-snug mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                {"I'm Arunesh E,"}
              </h2>
              <p className="text-white/65 text-sm leading-relaxed mb-8">
                A UI/UX Designer who transforms ideas into intuitive, visually striking digital experiences. With a background in Computer Science and Design, I craft products that are as beautiful as they are functional — every detail driven by user needs, storytelling, and precision.
              </p>
            </div>

            <a
              href="https://www.linkedin.com/in/arunesh-e"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-white text-foreground text-sm font-semibold py-3 rounded-xl hover:bg-white/90 transition-colors"
            >
              Linked In
            </a>
          </div>

          {/* Stat cards */}
          {stats.map(({ value, label, sub }) => (
            <div key={label} className="rounded-3xl bg-background border border-border p-8 flex flex-col justify-between min-h-[260px] md:min-h-[340px]">
              <div>
                <div className="flex items-end gap-1 mb-1">
                  <span
                    className="text-6xl font-bold text-foreground leading-none"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {value}
                  </span>
                </div>
                <p className="text-muted-foreground text-base font-medium mt-1">{label}</p>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
