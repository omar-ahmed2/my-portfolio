import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Floating decorations + strong scroll animation ("العنيف").
 * Always skipped under prefers-reduced-motion or ?snap=1 (screenshot mode).
 */
export function useAnimations(snap: boolean, deps: unknown[] = []) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || snap) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      // floating orbs and asterisks
      document.querySelectorAll('.orb,.ast').forEach((el, i) => {
        gsap.to(el, {
          y: gsap.utils.random(-30, 30),
          x: gsap.utils.random(-20, 20),
          duration: gsap.utils.random(4, 7),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.4,
        })
      })

      // section reveals
      document.querySelectorAll('.reveal').forEach(el => {
        gsap.from(el, {
          y: 110,
          opacity: 0,
          scale: 0.94,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })

      // brush strokes draw on scroll
      document.querySelectorAll('.brush .draw, mark.wm .draw').forEach(p => {
        gsap.fromTo(
          p,
          { strokeDashoffset: 100, strokeDasharray: 100 },
          {
            strokeDashoffset: 0,
            duration: 1.2,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: p.closest('h1,h2,.hero-sub') || p, start: 'top 85%' },
          },
        )
      })

      // hero intro
      gsap.from('.hero-name', { y: 90, opacity: 0, duration: 1.1, ease: 'power4.out', delay: 0.1 })
      gsap.from('.hero-sub,.hero-cta,.eyebrow', { y: 40, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: 0.35 })
      gsap.from('.strip', { y: 70, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.5 })

      // scroll-velocity skew kick
      const skewSetter = gsap.quickSetter('main', 'skewY', 'deg')
      const clampSkew = gsap.utils.clamp(-3.5, 3.5)
      const proxy = { skew: 0 }
      ScrollTrigger.create({
        onUpdate: self => {
          const v = clampSkew(self.getVelocity() / -350)
          if (Math.abs(v) > Math.abs(proxy.skew)) {
            proxy.skew = v
            gsap.to(proxy, {
              skew: 0,
              duration: 0.8,
              ease: 'power3',
              overwrite: true,
              onUpdate: () => skewSetter(proxy.skew),
            })
          }
        },
      })
    })
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snap, ...deps])
}
