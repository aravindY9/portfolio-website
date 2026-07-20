'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './AboutSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const METRICS = [
  { value: '4+', label: 'Years Experience' },
  { value: '93%', label: 'Effort Reduction' },
  { value: '1.4M+', label: 'Daily Transactions' },
  { value: '60+', label: 'Fulfillment Centers' },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const elements = sectionRef.current!.querySelectorAll('[data-reveal]');
      elements.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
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
    <section ref={sectionRef} id="about" className={styles.section}>
      <div className={styles.container}>
        <span data-reveal className={styles.label}>About</span>
        <div className={styles.text}>
          <p data-reveal>
            I build the systems that let machines think, decide, and act autonomously.
          </p>
          <p data-reveal>
            At Amazon, I design multi-agent orchestration platforms that replace
            days of manual engineering with intelligent, fail-safe automation —
            powered by AWS Bedrock, Model Context Protocol, and event-driven
            serverless architectures.
          </p>
          <p data-reveal>
            My work spans the full depth of distributed systems: from fault-tolerant
            pipelines processing millions of transactions daily, to production RAG
            systems and LLM-powered applications that serve real users at scale.
          </p>
        </div>

        <div className={styles.metrics}>
          {METRICS.map((m) => (
            <div key={m.label} data-reveal className={styles.metricCard}>
              <span className={styles.metricValue}>{m.value}</span>
              <span className={styles.metricLabel}>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
