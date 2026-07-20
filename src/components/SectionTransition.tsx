'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './SectionTransition.module.css';

gsap.registerPlugin(ScrollTrigger);

interface Props {
  variant?: 'warp' | 'horizon' | 'shatter' | 'vortex';
}

export default function SectionTransition({ variant = 'warp' }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      const el = ref.current!;
      const lines = el.querySelectorAll(`.${styles.line}`);
      const orb = el.querySelector(`.${styles.orb}`);

      gsap.fromTo(
        lines,
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'bottom 50%',
            scrub: 1,
          },
        }
      );

      if (orb) {
        gsap.fromTo(
          orb,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 70%',
              end: 'bottom 60%',
              scrub: 1,
            },
          }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [variant]);

  return (
    <div ref={ref} className={`${styles.transition} ${styles[variant]}`}>
      <div className={styles.lineGroup}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className={styles.line} />
        ))}
      </div>
      <div className={styles.orb} />
    </div>
  );
}
