import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let activeCtx: gsap.Context | null = null;

export function destroyMuseumMotion(): void {
  if (activeCtx) {
    activeCtx.revert();
    activeCtx = null;
  }
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

export function initMuseumMotion(): void {
  destroyMuseumMotion();

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Magnetic primary buttons + press ripple (never delays clicks)
  document.querySelectorAll<HTMLElement>('.btn').forEach((btn) => {
    if (btn.dataset.motionBound === '1') return;
    btn.dataset.motionBound = '1';

    btn.addEventListener('pointerdown', (e) => {
      if (prefersReduced) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });

    if (canHover && !prefersReduced && (btn.classList.contains('btn-sun') || btn.classList.contains('btn-electric'))) {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    }
  });

  // Pointer tilt + following coloured light on interactive cards
  if (canHover && !prefersReduced) {
    document.querySelectorAll<HTMLElement>('.tilt-card').forEach((card) => {
      if (card.dataset.tiltBound === '1') return;
      card.dataset.tiltBound = '1';

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        const rotY = (px - 0.5) * 7;
        const rotX = (0.5 - py) * 7;
        card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  if (prefersReduced) {
    return;
  }

  // Hero headline lines reveal immediately; schedule below-the-fold ScrollTriggers after first paint
  activeCtx = gsap.context(() => {
    document.querySelectorAll<HTMLElement>('.hero-universe [data-reveal="lines"], .page-hero [data-reveal="lines"]').forEach((el) => {
      const lines = el.querySelectorAll<HTMLElement>('.reveal-line');
      const targets = lines.length > 0 ? lines : [el];
      gsap.from(targets, {
        y: 28,
        opacity: 0,
        duration: 0.68,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    });
  });

  requestAnimationFrame(() => {
    if (prefersReduced) return;

    // Smooth scrolling via Lenis synced cleanly with ScrollTrigger (never hijacks scroll speed)
    lenisInstance = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    lenisInstance.on('scroll', ScrollTrigger.update);
    tickerCallback = (time: number) => {
      lenisInstance?.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    activeCtx?.add(() => {
      // 1. Section headline line-by-line reveals
      document.querySelectorAll<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        if (el.closest('.hero-universe, .page-hero')) return;
        const lines = el.querySelectorAll<HTMLElement>('.reveal-line');
        const targets = lines.length > 0 ? lines : [el];
        gsap.from(targets, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 2. Photo clip-mask reveals
      document.querySelectorAll<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(12% 0% 12% 0% round 18px)',
          scale: 1.04,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'clipPath,transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 3. Staggered groups
      document.querySelectorAll<HTMLElement>('[data-reveal="stagger"]').forEach((group) => {
        const children = Array.from(group.children) as HTMLElement[];
        if (children.length === 0) return;
        gsap.from(children, {
          y: 26,
          opacity: 0,
          duration: 0.62,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 95%',
            once: true,
          },
        });
      });

      // 4. Directional entrances for variety between sections
      document.querySelectorAll<HTMLElement>('[data-reveal="slide-left"]').forEach((el) => {
        gsap.from(el, {
          x: -32,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });

      document.querySelectorAll<HTMLElement>('[data-reveal="slide-right"]').forEach((el) => {
        gsap.from(el, {
          x: 32,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });

      document.querySelectorAll<HTMLElement>('[data-reveal="zoom"]').forEach((el) => {
        gsap.from(el, {
          scale: 0.94,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });
    });
  });
}
