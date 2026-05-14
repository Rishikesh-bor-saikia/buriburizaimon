import React from 'react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-10 border-t border-ink/10 py-8">
      <div className="container-narrow flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <p className="text-ink/70">© {year} Hrishikesh Bor Saikia. Built with React + Tailwind in pure black & white.</p>
        <div className="flex gap-4">
          <a href="#hero">Top</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  )
}
