import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

let activeContext: gsap.MatchMedia | undefined;

export function initScrollMotion(): void {
  if (activeContext) {
    activeContext.revert();
  }

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const isRtl = document.documentElement.dir === 'rtl';

    const progressBar = document.querySelector<HTMLElement>('[data-scroll-progress]');
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15
        }
      });
    }

    const heroImage = document.querySelector<HTMLElement>('[data-hero-parallax]');
    const heroSection = document.querySelector<HTMLElement>('[data-hero-section]');
    if (heroImage && heroSection) {
      gsap.to(heroImage, {
        yPercent: isDesktop ? 12 : 6,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.3
        }
      });
    }

    const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');
    reveals.forEach((el) => {
      gsap.from(el, {
        y: isDesktop ? 28 : 20,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true
        }
      });
    });

    const groups = gsap.utils.toArray<HTMLElement>('[data-stagger-group]');
    groups.forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
      if (items.length === 0) return;

      gsap.from(items, {
        y: isDesktop ? 26 : 18,
        opacity: 0,
        duration: 0.65,
        stagger: isDesktop ? 0.1 : 0.08,
        ease: 'power2.out',
        force3D: true,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 88%',
          once: true
        }
      });
    });

    const frames = gsap.utils.toArray<HTMLElement>('[data-reveal-frame]');
    frames.forEach((frame) => {
      gsap.from(frame, {
        scale: 1.06,
        opacity: 0.72,
        duration: 0.85,
        ease: 'power2.out',
        force3D: true,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: frame,
          start: 'top 88%',
          once: true
        }
      });
    });

    const horizonLines = gsap.utils.toArray<HTMLElement>('[data-horizon-line]');
    horizonLines.forEach((line) => {
      gsap.from(line, {
        scaleX: 0,
        transformOrigin: isRtl ? 'right center' : 'left center',
        duration: 0.7,
        ease: 'power2.out',
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: line,
          start: 'top 92%',
          once: true
        }
      });
    });
  });

  activeContext = mm;
}
