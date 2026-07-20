'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Props {
  children: React.ReactNode;
  effect?: 'rise' | 'tilt' | 'zoom' | 'slide';
}

export default function ScrollRevealWrapper({ children, effect = 'rise' }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;

    const getFrom = () => {
      switch (effect) {
        case 'tilt':
          return { rotateX: 6, y: 80, opacity: 0, scale: 0.96 };
        case 'zoom':
          return { scale: 0.88, opacity: 0, y: 40 };
        case 'slide':
          return { x: -60, opacity: 0, rotateY: 4 };
        default:
          return { y: 100, opacity: 0 };
      }
    };

    const getTo = () => {
      switch (effect) {
        case 'tilt':
          return { rotateX: 0, y: 0, opacity: 1, scale: 1 };
        case 'zoom':
          return { scale: 1, opacity: 1, y: 0 };
        case 'slide':
          return { x: 0, opacity: 1, rotateY: 0 };
        default:
          return { y: 0, opacity: 1 };
      }
    };

    const ctx = gsap.context(() => {
      gsap.fromTo(el, getFrom(), {
        ...getTo(),
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    }, el);

    return () => ctx.revert();
  }, [effect]);

  return (
    <div
      ref={ref}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1200px',
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}
