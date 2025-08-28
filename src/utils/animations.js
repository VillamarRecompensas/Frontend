import { gsap } from 'gsap'

// Fade in animation
export const fadeIn = (element, options = {}) => {
  return gsap.fromTo(element, 
    { opacity: 0 },
    { 
      opacity: 1, 
      duration: 0.6, 
      ease: "power2.out",
      ...options 
    }
  )
}

// Slide up animation
export const slideUp = (element, options = {}) => {
  return gsap.fromTo(element,
    { opacity: 0, y: 50 },
    { 
      opacity: 1, 
      y: 0, 
      duration: 0.8, 
      ease: "power2.out",
      ...options 
    }
  )
}

// Slide in from left
export const slideInLeft = (element, options = {}) => {
  return gsap.fromTo(element,
    { opacity: 0, x: -50 },
    { 
      opacity: 1, 
      x: 0, 
      duration: 0.8, 
      ease: "power2.out",
      ...options 
    }
  )
}

// Scale animation
export const scaleIn = (element, options = {}) => {
  return gsap.fromTo(element,
    { opacity: 0, scale: 0.8 },
    { 
      opacity: 1, 
      scale: 1, 
      duration: 0.6, 
      ease: "back.out(1.7)",
      ...options 
    }
  )
}

// Stagger animation for multiple elements
export const staggerAnimation = (elements, options = {}) => {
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