export const EXPERIENCES = [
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

export const PROJECTS = [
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

export const SKILLS = [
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

export const EDUCATION = [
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

