'use client'

const skillGroups = [
  {
    label: 'Design Tools',
    items: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Canva', 'Adobe XD'],
  },
  {
    label: 'UI/UX',
    items: ['Wireframing', 'Prototyping', 'User Flows', 'Responsive Design', 'Design Systems'],
  },
  {
    label: 'Visual & Graphic',
    items: ['Logo Design', 'Typography', 'Poster Design', 'Banner Design', 'Social Media Design', 'Mockup Design'],
  },
  {
    label: 'Brand & Marketing',
    items: ['Branding & Identity', 'Visual Storytelling', 'Marketing Collateral', 'YouTube Thumbnails', 'Packaging Design'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="bg-background py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-12 gap-3">
          <span className="px-4 py-1.5 rounded-full border border-border text-foreground text-sm font-medium">
            Skills
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-center text-foreground"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Tools & Expertise
          </h2>
          <p className="text-muted-foreground text-center max-w-lg text-sm leading-relaxed">
            A focused toolkit built around design, craft, and communication — every tool chosen to serve the work.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillGroups.map(({ label, items }) => (
            <div
              key={label}
              className="rounded-3xl border border-border bg-surface p-6 flex flex-col gap-4"
            >
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
                {label}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full border border-border text-foreground text-xs font-medium bg-background"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
