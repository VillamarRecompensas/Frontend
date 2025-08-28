import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const useGsapAnimations = () => {
  useEffect(() => {
    // Configuración global de GSAP
    gsap.defaults({
      duration: 0.8,
      ease: "power2.out"
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const fadeInUp = (element, options = {}) => {
    return gsap.fromTo(element, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8,
        ease: "power2.out",
        ...options
      }
    )
  }

  const fadeInLeft = (element, options = {}) => {
    return gsap.fromTo(element,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power2.out",
        ...options
      }
    )
  }

  const staggerAnimation = (elements, options = {}) => {
    return gsap.fromTo(elements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1,
        ...options
      }
    )
  }

  return {
    fadeInUp,
    fadeInLeft,
    staggerAnimation
  }
}