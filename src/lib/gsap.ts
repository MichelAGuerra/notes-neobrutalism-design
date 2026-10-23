import gsap from 'gsap';

// Helper to check if motion should be reduced
export const shouldReduceMotion = (userPreference = false): boolean => {
  if (userPreference) return true;
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
};

// Button press tactile GSAP micro-interaction (100-160ms)
export const animateButtonPress = (element: HTMLElement | null, reducedMotion = false) => {
  if (!element || shouldReduceMotion(reducedMotion)) return;
  gsap.timeline()
    .to(element, { scale: 0.94, duration: 0.08, ease: 'power1.out' })
    .to(element, { scale: 1, duration: 0.08, ease: 'back.out(2)' });
};

// Modal pop entrance (200-280ms)
export const animateModalEnter = (element: HTMLElement | null, reducedMotion = false) => {
  if (!element) return;
  if (shouldReduceMotion(reducedMotion)) {
    gsap.set(element, { opacity: 1, scale: 1 });
    return;
  }
  gsap.fromTo(
    element,
    { scale: 0.88, opacity: 0, y: 15, rotation: -1.5 },
    { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 0.24, ease: 'back.out(1.8)' }
  );
};

// Cards stagger entrance
export const animateCardsStagger = (container: HTMLElement | null, reducedMotion = false) => {
  if (!container || shouldReduceMotion(reducedMotion)) return;
  const cards = container.querySelectorAll('.note-card-item');
  if (cards.length === 0) return;

  gsap.fromTo(
    cards,
    { opacity: 0, y: 20, scale: 0.96 },
    { opacity: 1, y: 0, scale: 1, stagger: 0.04, duration: 0.22, ease: 'power2.out' }
  );
};

// Sidebar drawer toggle
export const animateSidebar = (element: HTMLElement | null, open: boolean, reducedMotion = false) => {
  if (!element || shouldReduceMotion(reducedMotion)) return;
  gsap.to(element, {
    x: open ? 0 : -300,
    duration: 0.24,
    ease: 'power2.out'
  });
};

export default gsap;
