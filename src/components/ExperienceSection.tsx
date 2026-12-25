'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './ExperienceSection.module.css';

gsap.registerPlugin(ScrollTrigger);

import { EXPERIENCES } from '@/app/portfolio';

function ExperienceCard({ exp }: { exp: typeof EXPERIENCES[0] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div data-reveal className={styles.card}>
      <div className={styles.cardDot} />
      <div className={styles.cardContent}>
        <div className={styles.cardMeta}>
          <span className={styles.period}>{exp.period}</span>
          <span className={styles.location}>{exp.location}</span>
        </div>
        <h3 className={styles.cardTitle}>{exp.title}</h3>
        <p className={styles.cardCompany}>{exp.company}</p>
        <ul className={styles.bullets}>
          {exp.highlights.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
          {expanded && exp.more.map((bullet, i) => (
            <li key={`more-${i}`}>{bullet}</li>
          ))}
        </ul>
        {exp.more.length > 0 && (
          <button
            className={styles.expandBtn}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? 'Show less' : `+${exp.more.length} more`}
          </button>
        )}
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const elements = sectionRef.current!.querySelectorAll('[data-reveal]');
      elements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 40%',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className={styles.section}>
      <span data-reveal className={styles.label}>Experience</span>
      <div className={styles.timeline}>
        <div ref={lineRef} className={styles.timelineLine} />
        {EXPERIENCES.map((exp) => (
          <ExperienceCard key={exp.company} exp={exp} />
        ))}
      </div>
    </section>
  );
}
