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

// Cartoon Delete Animation: card encolhe, gira e desaparece com estrelas Cartoon
export interface AnimateCartoonDeleteOptions {
  cardElement: HTMLElement | null;
  particlesContainer: HTMLElement | null;
  reducedMotion?: boolean;
  onComplete?: () => void;
}

export const animateCartoonDelete = ({
  cardElement,
  particlesContainer,
  reducedMotion = false,
  onComplete,
}: AnimateCartoonDeleteOptions) => {
  if (!cardElement) {
    if (onComplete) onComplete();
    return;
  }

  // Acessibilidade: movimento reduzido
  if (shouldReduceMotion(reducedMotion)) {
    gsap.to(cardElement, {
      opacity: 0,
      duration: 0.15,
      ease: 'power1.out',
      onComplete,
    });
    return;
  }

  const tl = gsap.timeline({
    onComplete,
  });

  // 1. Comic anticipation & shrink + spin + fade out
  tl.to(cardElement, {
    scale: 1.04,
    rotation: 2.5,
    duration: 0.08,
    ease: 'power1.out',
  })
  .to(cardElement, {
    scale: 0.05,
    rotation: -24,
    opacity: 0,
    duration: 0.38,
    ease: 'back.in(2)',
  });

  // 2. Explode cartoon stars simultaneously
  if (particlesContainer) {
    const particles = particlesContainer.querySelectorAll<HTMLElement>('.cartoon-star-particle');
    particles.forEach((p, index) => {
      const angle = (index / particles.length) * Math.PI * 2 + (Math.random() * 0.4 - 0.2);
      const distance = 85 + Math.random() * 65;
      const targetX = Math.cos(angle) * distance;
      const targetY = Math.sin(angle) * distance;
      const randomSpin = (Math.random() - 0.5) * 540;

      gsap.fromTo(
        p,
        {
          x: 0,
          y: 0,
          scale: 0,
          rotation: 0,
          opacity: 1,
        },
        {
          x: targetX,
          y: targetY,
          scale: 1.25 + Math.random() * 0.35,
          rotation: randomSpin,
          opacity: 0,
          duration: 0.46,
          delay: 0.06,
          ease: 'power2.out',
        }
      );
    });
  }
};

// Cartoon Save Animation: button reaction, stamp slam, star burst, and modal launch
export interface AnimateCartoonSaveOptions {
  modalElement: HTMLElement | null;
  buttonElement?: HTMLElement | null;
  stampElement?: HTMLElement | null;
  particlesContainer?: HTMLElement | null;
  reducedMotion?: boolean;
  onComplete?: () => void;
}

export const animateCartoonSave = ({
  modalElement,
  buttonElement,
  stampElement,
  particlesContainer,
  reducedMotion = false,
  onComplete,
}: AnimateCartoonSaveOptions) => {
  if (shouldReduceMotion(reducedMotion)) {
    if (modalElement) {
      gsap.to(modalElement, {
        opacity: 0,
        duration: 0.15,
        ease: 'power1.out',
        onComplete,
      });
    } else {
      onComplete?.();
    }
    return;
  }

  const tl = gsap.timeline({ onComplete });

  // 1. Button pop & bounce
  if (buttonElement) {
    tl.to(buttonElement, {
      scale: 0.92,
      duration: 0.07,
      ease: 'power1.out',
    }, 0)
    .to(buttonElement, {
      scale: 1.08,
      duration: 0.12,
      ease: 'back.out(3)',
    }, 0.07);
  }

  // 2. Cartoon stamp slams down with impact bounce
  if (stampElement) {
    tl.fromTo(
      stampElement,
      {
        scale: 2.5,
        opacity: 0,
        rotation: 16,
      },
      {
        scale: 1,
        opacity: 1,
        rotation: -7,
        duration: 0.22,
        ease: 'back.out(2.5)',
      },
      0.05
    );
  }

  // 3. Explode celebratory cartoon stars around stamp
  if (particlesContainer) {
    const particles = particlesContainer.querySelectorAll<HTMLElement>('.cartoon-star-particle');
    particles.forEach((p, index) => {
      const angle = (index / particles.length) * Math.PI * 2 + (Math.random() * 0.4 - 0.2);
      const distance = 90 + Math.random() * 75;
      const targetX = Math.cos(angle) * distance;
      const targetY = Math.sin(angle) * distance;
      const randomSpin = (Math.random() - 0.5) * 540;

      gsap.fromTo(
        p,
        {
          x: 0,
          y: 0,
          scale: 0,
          rotation: 0,
          opacity: 1,
        },
        {
          x: targetX,
          y: targetY,
          scale: 1.3 + Math.random() * 0.4,
          rotation: randomSpin,
          opacity: 0,
          duration: 0.46,
          delay: 0.08,
          ease: 'power2.out',
        }
      );
    });
  }

  // 4. Modal cartoon squash-and-stretch launch exit
  if (modalElement) {
    tl.to(
      modalElement,
      {
        scaleX: 1.04,
        scaleY: 0.96,
        duration: 0.08,
        ease: 'power1.out',
      },
      0.28
    )
    .to(
      modalElement,
      {
        y: -40,
        scale: 0.85,
        opacity: 0,
        duration: 0.24,
        ease: 'back.in(1.8)',
      },
      0.36
    );
  }
};

// Card Arrival Pop in Grid after saving
export const animateCardSaved = (cardElement: HTMLElement | null, reducedMotion = false) => {
  if (!cardElement || shouldReduceMotion(reducedMotion)) return;
  gsap.fromTo(
    cardElement,
    {
      scale: 0.85,
      rotation: -3,
      y: -12,
    },
    {
      scale: 1,
      rotation: 0,
      y: 0,
      duration: 0.45,
      ease: 'elastic.out(1.2, 0.4)',
    }
  );
};

// Tactile Pin toggle animation (bounce & rotation)
export const animatePinToggle = (element: HTMLElement | null, isPinned: boolean, reducedMotion = false) => {
  if (!element || shouldReduceMotion(reducedMotion)) return;
  gsap.timeline()
    .to(element, { scale: 1.3, rotation: isPinned ? -15 : 12, duration: 0.12, ease: 'back.out(2.5)' })
    .to(element, { scale: 1, rotation: isPinned ? -8 : 0, duration: 0.2, ease: 'elastic.out(1.2, 0.4)' });
};

export default gsap;
