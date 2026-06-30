import { useState, useEffect, RefObject } from 'react'

interface Dimensions {
  width: number
  height: number
}

export function useDimensions(ref: RefObject<HTMLElement | SVGElement | null>): Dimensions {
  const [dimensions, setDimensions] = useState<Dimensions>({ width: 0, height: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const measure = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 || rect.height > 0) {
        setDimensions({ width: rect.width, height: rect.height })
      }
    }

    // Measure once immediately
    measure()

    // Also re-measure on window resize
    let timeoutId: ReturnType<typeof setTimeout>
    const onResize = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(measure, 150)
    }

    // ResizeObserver as primary mechanism
    const ro = new ResizeObserver(measure)
    ro.observe(el)

    window.addEventListener('resize', onResize)

    return () => {
      ro.disconnect()
      window.removeEventListener('resize', onResize)
      clearTimeout(timeoutId)
    }
  }, [ref])

  return dimensions
}
