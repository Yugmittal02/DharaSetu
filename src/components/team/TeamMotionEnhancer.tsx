'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Restrained editorial reveal choreography scoped strictly to the /team route.
 */
export default function TeamMotionEnhancer({
  children,
}: {
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const heroItems = gsap.utils.toArray<HTMLElement>(
        '[data-team-anim="hero-item"]'
      );
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 14, opacity: 0.85 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const revealBlocks = gsap.utils.toArray<HTMLElement>(
        '[data-team-anim="reveal"]'
      );
      revealBlocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 16, opacity: 0.85 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: block,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      const staggerGroups = gsap.utils.toArray<HTMLElement>(
        '[data-team-anim="stagger-group"]'
      );
      staggerGroups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>(
          '[data-team-anim="stagger-item"]'
        );
        if (items.length === 0) return;

        gsap.fromTo(
          items,
          { y: 14, opacity: 0.85 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} data-team-scope="true">
      {children}
    </div>
  );
}
