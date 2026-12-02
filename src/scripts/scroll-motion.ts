import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeContext: gsap.MatchMedia | undefined;

export function initScrollMotion(): void {
  if (activeContext) {
    activeContext.revert();
  }

  const mm = gsap.matchMedia();

  mm.add(
    '(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    () => {
      const heroImage = document.querySelector<HTMLElement>('[data-hero-parallax]');
      const heroSection = document.querySelector<HTMLElement>('[data-hero-section]');

      if (heroImage && heroSection) {
        gsap.to(heroImage, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.4
          }
        });
      }

      const frames = gsap.utils.toArray<HTMLElement>('[data-reveal-frame]');
      frames.forEach((frame) => {
        gsap.from(frame, {
          scale: 1.04,
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: frame,
            start: 'top 86%',
            once: true
          }
        });
      });
    }
  );

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const horizonLines = gsap.utils.toArray<HTMLElement>('[data-horizon-line]');
    horizonLines.forEach((line) => {
      gsap.from(line, {
        scaleX: 0.25,
        transformOrigin: document.documentElement.dir === 'rtl' ? 'right center' : 'left center',
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: line,
          start: 'top 90%',
          once: true
        }
      });
    });
  });

  activeContext = mm;
}
