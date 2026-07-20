'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './EducationSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const EDUCATION = [
  {
    degree: 'Master of Science',
    field: 'Computer Science',
    institution: 'University of Texas at Arlington',
    year: '2024',
    side: 'left' as const,
  },
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science',
    institution: 'SRM Institute of Science and Technology',
    year: '2020',
    side: 'right' as const,
  },
];

export default function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Animate the connecting path
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 1.5,
          },
        });
      }

      // Cards 3D flip in
      const cards = sectionRef.current!.querySelectorAll(`.${styles.card}`);
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, rotateY: i === 0 ? -30 : 30, x: i === 0 ? -80 : 80, scale: 0.85 },
          {
            opacity: 1,
            rotateY: 0,
            x: 0,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="education" className={styles.section}>
      <div className={styles.bgGradient} />
      <div className={styles.header}>
        <span className={styles.label}>Education</span>
        <h2 className={styles.title}>Academic Foundation</h2>
      </div>

      <div className={styles.timeline}>
        <svg className={styles.connector} viewBox="0 0 600 200" preserveAspectRatio="none">
          <path
            ref={pathRef}
            d="M 50 100 C 200 100, 200 50, 300 50 C 400 50, 400 100, 550 100"
            fill="none"
            stroke="url(#eduGrad)"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="eduGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e87a2e" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#e87a2e" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#e87a2e" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>

        <div className={styles.cards}>
          {EDUCATION.map((edu) => (
            <div key={edu.year} className={`${styles.card} ${styles[edu.side]}`}>
              <div className={styles.yearBadge}>{edu.year}</div>
              <div className={styles.cardBody}>
                <h3 className={styles.degree}>{edu.degree}</h3>
                <p className={styles.field}>{edu.field}</p>
                <p className={styles.institution}>{edu.institution}</p>
              </div>
              <div className={styles.cardShine} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
