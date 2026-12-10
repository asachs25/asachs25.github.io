import { useEffect, useState } from 'react'

// Works out which section is currently in the middle of the screen,
// so the nav can highlight it. Uses the browser's IntersectionObserver.
export default function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      // Only count a section as "active" when it crosses a thin band
      // around the middle of the screen.
      { rootMargin: '-45% 0px -50% 0px' },
    )

    // Include the hero ("home") so nothing is highlighted at the very top.
    ;['home', ...sectionIds].forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}
