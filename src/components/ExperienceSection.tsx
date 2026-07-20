'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './ExperienceSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    title: 'Software Development Engineer',
    company: 'Amazon',
    period: 'Jun 2025 — Present',
    location: 'Redmond, WA',
    highlights: [
      'Architected end-to-end Agentic AI workflow using AWS Bedrock, EventBridge, and DynamoDB — reducing SDE effort per site from 2 days to under 1 hour across 31 planned sites',
      'Designed multi-agent orchestration system (Execution Agent, QA Agent, Validation Agent) leveraging Model Context Protocol to autonomously manage phased postal code expansions across 60+ fulfillment stations',
      'Built reusable Expansion MCP Server exposing RABL/Sable APIs as agent tools with full traceability and automatic Sev2 escalation on anomaly detection',
      'Developed Validation Agent on Amazon Bedrock monitoring site health signals, enforcing bake-time windows, autonomously triggering rollback — eliminating mandatory 5 AM engineer oversight',
      'Designed fault-tolerant rollback platform using Java and AWS serverless technologies — reducing incident recovery time by 80%',
    ],
    more: [
      'Architected distributed orchestration system using AWS Step Functions replacing legacy monolith — processing 1.4M+ offers/day across 60+ fulfillment centers',
      'Developed serverless event-driven attribution pipeline maintaining sub-600ms p99 latency under sustained high-throughput workloads',
      'Owned production reliability for services impacting 120K+ merchants and 7M+ active offers',
    ],
  },
  {
    title: 'Software Engineer (ML / GenAI)',
    company: 'Charter Communications',
    period: 'Jul 2024 — Jun 2025',
    location: 'USA',
    highlights: [
      'Designed backend services for AI-powered applications using Python, FastAPI, and microservices architecture',
      'Built RAG pipelines integrating Pinecone and semantic search — improving document retrieval accuracy by 35%',
      'Developed ML and NLP models using OpenAI APIs, LangChain, and Hugging Face — reducing manual query resolution by 40%',
      'Implemented scalable data ingestion pipelines using Python and Azure for real-time ML inference',
      'Containerized ML services with Docker for production cloud deployment',
    ],
    more: [],
  },
  {
    title: 'Software Engineer',
    company: 'Tata Consultancy Services',
    period: 'Nov 2020 — Aug 2022',
    location: 'Hyderabad, India',
    highlights: [
      'Developed full-stack components using React, Next.js, and Node.js — improving development velocity by 30% with HIPAA-compliant data handling',
      'Optimized PostgreSQL and MongoDB data models for high-throughput patient data — reducing response times by 30%',
      'Integrated GraphQL with Kafka and RabbitMQ event-driven architecture — reducing API latency by 20%',
      'Automated CI/CD pipelines with Jenkins and GitHub Actions — shortening release cycles by 40%',
      'Integrated observability tooling with ELK Stack and New Relic for production issue detection',
    ],
    more: [],
  },
];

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
