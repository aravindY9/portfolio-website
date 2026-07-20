'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './ProjectsSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    number: '01',
    title: 'Enterprise Knowledge Retrieval',
    subtitle: 'RAG-Powered Semantic Search',
    description:
      'Scalable retrieval-augmented generation platform enabling semantic search across enterprise documentation with vector embedding pipelines and contextual query answering.',
    tags: ['Python', 'FastAPI', 'LangChain', 'Pinecone', 'FAISS'],
    color: '#9b7ae8',
  },
  {
    number: '02',
    title: 'E-Commerce Backend Engine',
    subtitle: 'High-Performance Transaction System',
    description:
      'Scalable backend handling 10K+ daily transactions with Redis caching (40% read boost), async Celery + RabbitMQ job processing, and CI/CD production deployment.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    color: '#4fd1a5',
  },
  {
    number: '03',
    title: 'Distributed Log Analytics',
    subtitle: 'Real-Time Stream Processing',
    description:
      'Distributed system processing 2M+ log events/hour with fault-tolerant Kafka queues, Spark stream processing, and real-time anomaly detection dashboards.',
    tags: ['Python', 'Kafka', 'Spark', 'REST APIs'],
    color: '#e8a84f',
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = sectionRef.current!.querySelectorAll(`.${styles.card}`);

      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 120,
            rotateX: 8,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );

        // Parallax depth on scroll
        gsap.to(card, {
          y: -30 * (i + 1) * 0.3,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className={styles.section}>
      <div className={styles.bgGrid} />
      <div className={styles.header}>
        <span className={styles.label}>Academic Projects</span>
        <h2 className={styles.title}>Research & Engineering</h2>
      </div>

      <div className={styles.cards}>
        {PROJECTS.map((project) => (
          <article
            key={project.number}
            className={styles.card}
            style={{ '--project-color': project.color } as React.CSSProperties}
          >
            <div className={styles.cardInner}>
              <div className={styles.cardLeft}>
                <span className={styles.cardNumber}>{project.number}</span>
                <div className={styles.cardLine} />
              </div>
              <div className={styles.cardRight}>
                <p className={styles.cardSubtitle}>{project.subtitle}</p>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDescription}>{project.description}</p>
                <div className={styles.cardFooter}>
                  <div className={styles.cardTags}>
                    {project.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                  </div>
                  <a
                    href="https://github.com/aravindY9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardLink}
                  >
                    View on GitHub
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <div className={styles.cardGlow} />
          </article>
        ))}
      </div>
    </section>
  );
}
