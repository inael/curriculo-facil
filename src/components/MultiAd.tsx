'use client'
import { useEffect, useRef } from 'react'

interface MultiAdProps {
  slot?: string
  format?: string
  className?: string
}

export default function MultiAd({ slot = '1982393284', format = 'auto', className = '' }: MultiAdProps) {
  const adRef = useRef<HTMLDivElement>(null)
  const loaded = useRef(false)

  useEffect(() => {
    if (loaded.current || !adRef.current) return
    loaded.current = true
    try {
      const adEl = document.createElement('ins')
      adEl.className = 'adsbygoogle'
      adEl.style.display = 'block'
      adEl.setAttribute('data-ad-client', 'ca-pub-6549371812887411')
      adEl.setAttribute('data-ad-slot', slot)
      adEl.setAttribute('data-ad-format', format)
      adEl.setAttribute('data-full-width-responsive', 'true')
      adRef.current.appendChild(adEl)
      ;(window as any).adsbygoogle = (window as any).adsbygoogle || []
      ;(window as any).adsbygoogle.push({})
    } catch {}
  }, [slot, format])

  return <div ref={adRef} className={`min-h-[90px] ${className}`} />
}
