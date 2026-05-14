import React from 'react'
import Section from './components/Section'
import Nav from './components/Nav'
import Footer from './components/Footer'

function GlobalSpotlight() {
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 })

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-150"
      style={{
        background: `radial-gradient(circle 250px at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,0.06), transparent 60%)`
      }}
    />
  )
}

function Badge({ children }) {
  return (
    <span className="inline-block border border-ink px-3 py-1 text-sm rounded-full mr-2 mb-2">
      {children}
    </span>
  )
}

function ProjectCard({ title, children }) {
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = React.useState(false)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
  }

  return (
    <div
      className="relative border border-ink p-5 rounded-lg hover:shadow-[6px_6px_0_0_#000] transition-shadow bg-paper overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Spotlight overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-lg transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 150px at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,0.08), transparent 70%)`
        }}
      />
      {/* Glowing border effect */}
      <div
        className="pointer-events-none absolute inset-0 rounded-lg transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 100px at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,0.25), transparent 60%)`,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          padding: '2px'
        }}
      />
      <h3 className="relative text-xl font-semibold mb-2">{title}</h3>
      <p className="relative text-sm leading-relaxed">{children}</p>
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <GlobalSpotlight />
      <Nav />

      <main className="flex-1">
        {/* Hero */}
        <Section id="hero" className="pt-28">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                Cybersecurity Enthusiast, Full Stack Developer & UI/UX Designer.
              </h1>
              <p className="mt-4 text-lg md:text-xl">
                BCA Student at Assam Downtown University.
              </p>
              <div className="mt-8 flex gap-4">
                <a href="#projects" className="border border-ink px-5 py-2 rounded hover:bg-ink hover:text-paper transition-colors">See Projects</a>
                <a href="#contact" className="px-5 py-2 rounded border border-ink/40 hover:border-ink hover:bg-ink hover:text-paper transition-colors">Contact</a>
              </div>
            </div>
            <div className="justify-self-center">
              <img src="/zaimon1.png" alt="Flork at a laptop, thinking" className="w-80 md:w-[28rem] lg:w-[32rem]" />
            </div>
          </div>
        </Section>

        {/* About */}
        <Section id="about" className="bg-paper">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">About Me</h2>
          <p className="max-w-3xl leading-relaxed">
            I'm a Bachelor of Computer Applications student exploring the exciting intersection of cybersecurity, full-stack web development, and design. My current focus includes Ethical Hacking practices, Linux customization with Kali, building web apps, and crafting clean visuals in Canva. I like my UIs like my terminal themes: monochrome, minimal, and slightly sarcastic.
          </p>
        </Section>

        {/* Experience */}
        <Section id="experience" className="bg-paper">
          <div className="grid md:grid-cols-[1fr_2fr] gap-8 items-center">
            <div className="justify-self-center">
              <img src="/zaimon2.png" alt="Flork confused with hands on head" className="w-56 md:w-72 lg:w-80" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Professional Experience</h2>
              <p className="mt-3">
                No formal experience yet, but I am the Design Lead at my college Chess Club, Maybe this counts as experience?
              </p>
              <blockquote className="mt-4 border-l-4 border-ink pl-4 italic">
                "Currently searching for freelance jobs to earn some cash and finally get that 'real-world' experience."
              </blockquote>
            </div>
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Projects</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProjectCard title="Agri-tech Application">
              Focused on farmers in North-East India. Helping with crop info, market prices, and basic tools to make decisions simpler.
            </ProjectCard>
            <ProjectCard title="Ride Sharing App">
              A simple, secure ride-sharing concept focusing on safety and reliability, built with clean UI and modular architecture.
            </ProjectCard>
            <ProjectCard title="Library Management System">
              CRUD for books and members with borrowing history and quick search. Built to be straightforward and fast.
            </ProjectCard>
            <ProjectCard title="Chess Club Designs (Canva)">
              A collection of posters, event banners, and social posts made for the college Chess Club, all in crisp black and white.
            </ProjectCard>
          </div>
        </Section>

        {/* Tech Stack */}
        <Section id="stack" className="bg-paper">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Tech Stack</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-3">Cybersecurity</h3>
              <Badge>Kali Linux</Badge>
              <Badge>Automation Tools</Badge>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Web Dev</h3>
              <Badge>MongoDB</Badge>
              <Badge>Express</Badge>
              <Badge>React</Badge>
              <Badge>Node.js</Badge>
              <Badge>HTML</Badge>
              <Badge>CSS</Badge>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Design</h3>
              <Badge>Canva</Badge>
              <Badge>Figma</Badge>
              <Badge>Affinity</Badge>
              <Badge>WordPress</Badge>
            </div>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact">
          <h2 className="text-2xl md:text-3xl font-bold mb-10">Contact</h2>
          <div className="grid md:grid-cols-[1fr_auto] gap-10 items-start">

            {/* Left column: form + social links */}
            <div>
              <form action="mailto:hrishikeshborsaikia@gmail.com" method="post" encType="text/plain" className="max-w-2xl">
                {/* Row 1: Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 mb-8">
                  <div>
                    <label className="block text-xs font-black tracking-widest uppercase mb-3">Name *</label>
                    <input
                      required name="name" placeholder="Jane Smith"
                      className="w-full bg-transparent border-0 border-b border-ink pb-2 text-sm placeholder-ink/40 focus:outline-none focus:border-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black tracking-widest uppercase mb-3">Email *</label>
                    <div className="relative">
                      <input
                        required type="email" name="email" placeholder="jane@example.com"
                        className="w-full bg-transparent border-0 border-b border-ink pb-2 text-sm placeholder-ink/40 focus:outline-none pr-6"
                      />
                      <span className="absolute right-0 bottom-2 text-ink/50 text-xs">✉</span>
                    </div>
                  </div>
                </div>

                {/* Row 2: Phone + Where From */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 mb-8">
                  <div>
                    <label className="block text-xs font-black tracking-widest uppercase mb-3">Phone Number</label>
                    <div className="relative">
                      <input
                        type="tel" name="phone" placeholder="+91"
                        className="w-full bg-transparent border-0 border-b border-ink pb-2 text-sm placeholder-ink/40 focus:outline-none pr-6"
                      />
                      <span className="absolute right-0 bottom-2 text-ink/50 text-xs">✉</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-black tracking-widest uppercase mb-3">Where From?</label>
                    <input
                      name="origin" placeholder="Company / Organization"
                      className="w-full bg-transparent border-0 border-b border-ink pb-2 text-sm placeholder-ink/40 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 3: About Project */}
                <div className="mb-10">
                  <label className="block text-xs font-black tracking-widest uppercase mb-3">About Your Project</label>
                  <textarea
                    required name="message" placeholder="What you'd like to create..." rows="5"
                    className="w-full bg-transparent border-0 border-b border-ink pb-2 text-sm placeholder-ink/40 focus:outline-none resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="bg-ink text-paper text-sm font-black tracking-widest uppercase px-8 py-4 hover:bg-ink/80 transition-colors"
                >
                  [ SEND A REQUEST ]
                </button>
              </form>

              {/* Social links */}
              <div className="mt-10 flex gap-4 flex-wrap">
                <a href="https://www.linkedin.com/in/hrishikesh-bor-saikia-112b94289" target="_blank" rel="noreferrer" className="border border-ink px-4 py-2 text-sm hover:bg-ink hover:text-paper transition-colors">LinkedIn</a>
                <a href="https://github.com/Rishikesh-bor-saikia" target="_blank" rel="noreferrer" className="border border-ink px-4 py-2 text-sm hover:bg-ink hover:text-paper transition-colors">GitHub</a>
                <span className="border border-ink px-4 py-2 text-sm">hrishikeshborsaikia@gmail.com</span>
              </div>
            </div>

            {/* Right column: Zaimon image */}
            <div className="hidden md:flex justify-center items-start pt-2">
              <img src="/zaimon3.png" alt="Flork sending mail" className="w-64 lg:w-80" />
            </div>

          </div>
        </Section>
      </main>

      <Footer />
    </div >
  )
}
