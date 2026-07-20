'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './SkillsSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    category: 'AI & ML',
    items: ['Generative AI', 'AI Agents', 'Multi-Agent Systems', 'LangChain', 'LangGraph', 'RAG Pipelines', 'NLP', 'PyTorch', 'TensorFlow'],
  },
  {
    category: 'Cloud',
    items: ['AWS Lambda', 'Step Functions', 'Bedrock', 'DynamoDB', 'S3', 'CDK', 'EventBridge', 'Docker', 'Kubernetes'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'Redis', 'Elasticsearch', 'Pinecone', 'FAISS'],
  },
  {
    category: 'Frameworks',
    items: ['FastAPI', 'Flask', 'Node.js', 'React', 'Next.js', 'LangChain', 'MCP', 'GraphQL'],
  },
  {
    category: 'Architecture',
    items: ['System Design', 'Microservices', 'Event-Driven', 'Serverless', 'REST APIs', 'CI/CD', 'Distributed Systems'],
  },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Rotate the orbital rings on scroll
      const rings = sectionRef.current!.querySelectorAll(`.${styles.ring}`);
      rings.forEach((ring, i) => {
        gsap.to(ring, {
          rotateZ: i % 2 === 0 ? 360 : -360,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
          },
        });
      });

      // Fade in category blocks
      const blocks = sectionRef.current!.querySelectorAll(`.${styles.categoryBlock}`);
      blocks.forEach((block, i) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 60, rotateX: 15 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className={styles.section}>
      <div className={styles.backgroundOrb} />
      <div className={styles.header}>
        <span className={styles.label}>Expertise</span>
        <h2 className={styles.title}>Technologies I Work With</h2>
      </div>

      <div className={styles.layout}>
        {/* Orbital decoration */}
        <div ref={orbitalRef} className={styles.orbital}>
          <div className={styles.ring} />
          <div className={styles.ring} />
          <div className={styles.ring} />
          <div className={styles.coreGlow} />
        </div>

        {/* Skill blocks */}
        <div className={styles.grid}>
          {SKILLS.map((skill) => (
            <div key={skill.category} className={styles.categoryBlock}>
              <h3 className={styles.categoryName}>{skill.category}</h3>
              <div className={styles.skillItems}>
                {skill.items.map((item) => (
                  <span key={item} className={styles.skillItem}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
