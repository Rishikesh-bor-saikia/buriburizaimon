import React from 'react'

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur border-b border-ink/10">
      <div className="container-narrow flex items-center justify-between py-3">
        <a href="#hero" className="font-bold tracking-tight">Hrishikesh Bor Saikia</a>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#stack">Tech Stack</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="md:hidden border border-ink px-3 py-1 rounded hover:bg-ink hover:text-paper transition-colors">Contact</a>
      </div>
    </header>
  )
}
