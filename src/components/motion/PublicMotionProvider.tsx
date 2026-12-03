'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PUBLIC_PATHS = new Set([
  '/',
  '/farmer-services',
  '/become-a-center',
  '/partnerships',
  '/platform',
  '/about',
  '/team',
]);

export default function PublicMotionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const isPublicRoute = PUBLIC_PATHS.has(pathname);

  // Initialize Lenis smooth scroll & sync with GSAP ScrollTrigger on public routes
  useEffect(() => {
    if (!isPublicRoute) {
      document.documentElement.style.scrollBehavior = '';
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      document.documentElement.style.scrollBehavior = 'auto';
      return;
    }

    // Prevent CSS smooth scrolling from fighting Lenis wheel interpolation
    document.documentElement.style.scrollBehavior = 'auto';

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smoothly handle same-page hash navigation via Lenis with sticky header offset
    const handleHashClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href) return;

      let hash = '';
      if (href.startsWith('#')) {
        hash = href.slice(1);
      } else if (href.startsWith('/#') && window.location.pathname === '/') {
        hash = href.slice(2);
      }

      if (!hash) return;
      const destEl = document.getElementById(hash);
      if (!destEl) return;

      e.preventDefault();
      lenis.scrollTo(destEl, { offset: -80, duration: 1.05 });
    };

    document.addEventListener('click', handleHashClick);

    return () => {
      document.removeEventListener('click', handleHashClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.style.scrollBehavior = '';
    };
  }, [isPublicRoute]);

  // Apply clean GSAP ScrollTrigger choreography on route changes across public pages
  useEffect(() => {
    if (!isPublicRoute) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    // Handle smooth scroll on initial load / cross-route navigation when URL contains #hash, else reset top
    const hash = window.location.hash ? window.location.hash.slice(1) : '';
    if (hash && lenisRef.current) {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(hash);
        if (target && lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -80, duration: 0.9 });
        }
      });
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }

    const ctx = gsap.context(() => {
      const mainEl = document.getElementById('main-content');
      if (!mainEl) return;

      // Subtle hero settle for first section
      const heroSection = mainEl.querySelector<HTMLElement>('section:first-of-type');
      if (heroSection && !heroSection.querySelector('[data-gsap-managed="true"]')) {
        const heroHeading = heroSection.querySelector('h1');
        if (heroHeading) {
          gsap.fromTo(
            heroHeading,
            { y: 14, opacity: 0.9 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      }

      // Scroll-triggered entrance for public page sections not already wrapped in ScrollReveal
      const sections = gsap.utils.toArray<HTMLElement>('main section');
      sections.forEach((section, index) => {
        if (index === 0) return;
        if (section.querySelector('[data-gsap-managed="true"]')) return;

        const targets = section.querySelectorAll<HTMLElement>(
          'h2, article, figure, blockquote'
        );

        if (targets.length > 0) {
          gsap.fromTo(
            targets,
            { y: 20, opacity: 0.85 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.06,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: section,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      });

      // Subtle editorial parallax zoom on media frame images
      const mediaImages = gsap.utils.toArray<HTMLElement>('main .ds-media-frame .ds-media-img');
      mediaImages.forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.04 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    });

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, [pathname, isPublicRoute]);

  return <>{children}</>;
}
