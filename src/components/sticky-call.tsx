import { useEffect, useState } from 'react'
import { BookCall } from '@/components/book-call'

/** Floating booking button, shown only while no in-page button is on screen. */
export function StickyCall() {
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      setHidden(visible.size > 0)
    })
    document
      .querySelectorAll('main .cta')
      .forEach((button) => observer.observe(button))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="sticky-call" data-hidden={hidden}>
      <BookCall />
    </div>
  )
}
