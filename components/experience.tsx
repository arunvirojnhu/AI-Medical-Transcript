'use client'

import { Phone } from 'lucide-react'

const jobs = [
  {
    icon: '🎨',
    iconBg: '#1a1a2e',
    title: 'UX Designer — Snapdeek Technologies',
    description:
      'Designed responsive SaaS interfaces and led the Universal Interiors Website redesign, introducing a cost calculator that reduced estimation time by 80%. Conducted user research, competitor analysis, and built scalable design systems to ensure consistent UI, while collaborating with developers in Agile sprints for seamless delivery.',
    tags: ['CRM Dashboard', 'Saas Application', 'Inteezo CRM', '+more'],
  },
  {
    icon: '🌐',
    iconBg: '#2e4057',
    title: 'Graphic Designer — Freelance',
    description:
      'Designed high-impact marketing creatives for Universal Interiors and Yoga Neram — social media carousels, posters, banners, logo concepts, and brand identity systems. Delivered cohesive visuals that strengthened brand presence across digital and print platforms.',
    tags: ['Social Media', 'Brand Identity', 'Logo Design', '+more'],
  },
  {
    icon: '🖥️',
    iconBg: '#1b5e20',
    title: 'UI/UX Design — Internship',
    description:
      'Created a comprehensive style guide for brand consistency and designed marketing assets like posters, certificates, and letterheads, while collaborating with developers to strengthen visual identity across print and digital media.',
    tags: ['Style Guide', 'Print Design', 'Brand Assets', '+more'],
  },
]

const skills = [
  'Figma', 'Adobe XD', 'Adobe Illustrator', 'Adobe Photoshop',
  'Canva', 'Wireframing', 'Prototyping', 'User Research',
  'Design Systems', 'Logo Design', 'Brand Identity', 'UI Design',
  'UX Design', 'Motion Graphics', 'Social Media Design', 'Typography',
]

export default function Experience() {
  return (
    <section id="experience" className="bg-foreground py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Left column: header */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="px-4 py-1.5 rounded-full border border-white/20 text-white/70 text-sm font-medium inline-block mb-8">
                Work Experience
              </span>
              <h2
                className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-snug mb-10"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Turning ideas into functional experiences that improve usability and engagement.
              </h2>
            </div>

            {/* Skills marquee strip */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 py-5 mb-10">
              <div className="flex gap-3 animate-marquee whitespace-nowrap">
                {[...skills, ...skills].map((s, i) => (
                  <span
                    key={i}
                    className="flex-shrink-0 px-4 py-1.5 rounded-full border border-white/15 text-white/70 text-xs font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors w-fit"
            >
              <Phone className="size-4" />
              {"Let's Talk"}
            </button>
          </div>

          {/* Right column: job entries */}
          <div className="flex flex-col gap-8">
            {jobs.map((job) => (
              <div key={job.title} className="flex gap-5">
                {/* Icon */}
                <div
                  className="size-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 mt-1"
                  style={{ background: job.iconBg }}
                  aria-hidden="true"
                >
                  {job.icon}
                </div>

                <div>
                  <h3
                    className="text-white font-bold text-base mb-2 leading-snug"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {job.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">{job.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full border border-white/15 text-white/60 text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Education entry */}
            <div className="flex gap-5 pt-4 border-t border-white/10">
              <div
                className="size-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 mt-1"
                style={{ background: '#4a148c' }}
                aria-hidden="true"
              >
                🎓
              </div>
              <div>
                <h3
                  className="text-white font-bold text-base mb-2 leading-snug"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  B.E. Computer Science & Engineering — SNS College of Technology
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  Pursuing a Bachelor of Engineering (2022–2026) in Coimbatore, India. Blending technical computer science skills with creative design thinking to build functional, user-centered digital products.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Computer Science', 'Design Thinking', '2022–2026'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-white/15 text-white/60 text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
