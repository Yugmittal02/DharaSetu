'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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
      // 1. Hero staggered editorial entrance
      const heroItems = gsap.utils.toArray<HTMLElement>(
        '[data-team-anim="hero-item"]'
      );
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 20, opacity: 0.78 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      // 2. Numeric count-up metrics in hero card
      const counters = gsap.utils.toArray<HTMLElement>('[data-count-to]');
      counters.forEach((el) => {
        const targetVal = Number(el.dataset.countTo || '0');
        const prefix = el.dataset.countPrefix || '';
        const pad = el.dataset.countPad === 'true';
        if (!targetVal) return;

        const state = { val: 0 };
        gsap.to(state, {
          val: targetVal,
          duration: 1.05,
          ease: 'power2.out',
          onUpdate: () => {
            const current = Math.round(state.val);
            const formatted =
              pad && current < 10 ? `0${current}` : `${current}`;
            el.textContent = `${prefix}${formatted}`;
          },
        });
      });

      // 3. Dedicated Member Spotlight Left Card Animations
      const profileCards = gsap.utils.toArray<HTMLElement>(
        '[data-team-anim="profile-card"]'
      );
      profileCards.forEach((card) => {
        gsap.fromTo(
          card,
          { x: -20, y: 12, opacity: 0.8 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      // 4. Dedicated Member Narrative Columns
      const narrativeBlocks = gsap.utils.toArray<HTMLElement>(
        '[data-team-anim="narrative"]'
      );
      narrativeBlocks.forEach((block) => {
        gsap.fromTo(
          block,
          { x: 20, y: 10, opacity: 0.82 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: block,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      // 5. Staggered Grid Cards inside Member & Internship Sections
      const staggerGroups = gsap.utils.toArray<HTMLElement>(
        '[data-team-anim="stagger-group"]'
      );
      staggerGroups.forEach((group) => {
        const cards = group.querySelectorAll<HTMLElement>(
          '[data-team-anim="stagger-card"]'
        );
        if (cards.length === 0) return;

        gsap.fromTo(
          cards,
          { y: 22, opacity: 0.8 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} data-gsap-managed="true">
      {children}
    </div>
  );
}
