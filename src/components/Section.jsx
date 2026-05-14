import React from 'react'
import useInView from '../hooks/useInView'

export default function Section({ id, className = '', children }) {
  const { ref, inView } = useInView()
  return (
    <section id={id} ref={ref} className={`section ${inView ? 'in-view' : ''} py-20 ${className}`}>
      <div className="container-narrow">
        {children}
      </div>
    </section>
  )
}
