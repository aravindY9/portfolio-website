import { EDUCATION, EXPERIENCES, PROJECTS, SKILLS } from './portfolio';

const resume = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/Aravind_Yalla_Resume.pdf`;

function Print({ index }: { index: number }) {
  return (
    <svg className="print" viewBox="0 0 400 340" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="3">
        {Array.from({ length: 32 }, (_, i) => {
          const angle = i * 5.625;
          if (index === 0) return <ellipse key={i} cx="200" cy="170" rx="142" ry="54" transform={`rotate(${angle} 200 170)`} />;
          if (index === 1) return <rect key={i} x={65+i*3} y={35+i*3} width={270-i*6} height={270-i*6} transform={`rotate(${i*2} 200 170)`} />;
          return <path key={i} d={`M0 ${110+i*6} Q100 ${-90+i*7} 200 ${140+i*2} T400 ${90+i*5}`} />;
        })}
      </g>
    </svg>
  );
}

export default function Home() {
  return (
    <main id="home">
      <nav aria-label="Main">
        <a className="logo" href="#home" aria-label="Aravind Yalla home">AY.</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href={resume} download>Résumé ↓</a>
        <a href="#contact">Contact</a>
      </nav>
      <header>
        <div
          className="portrait"
          aria-hidden="true"
          style={{ backgroundImage: `url("${process.env.NEXT_PUBLIC_BASE_PATH || ''}/aravind.png")` }}
        />
        <h1>Aravind Yalla</h1>
        <div className="lettering" aria-hidden="true">
          <div className="ticker">
            {[0,1,2,3].map(i => <span key={i}>Aravind Yalla</span>)}
          </div>
        </div>
        <div className="caption"><span>Software Engineer</span><a href="#about">Scroll ↓</a></div>
      </header>
      <section id="about">
        <div className="tags"><span>#AI Agents</span><span>#Distributed Systems</span><span>#Cloud</span></div>
        <h2>I build systems that automate engineering work at Amazon.</h2>
        <p>My team expands delivery coverage across 60+ fulfillment stations. I built a workflow that brings engineering time per site down from two days to under an hour. AI agents coordinate the rollout, check site health and trigger a rollback if something goes wrong.</p>
      </section>
      <section id="projects">
        <h2>Selected projects</h2>
        <div className="gallery">
          {PROJECTS.map((project,i) => (
            <article key={project.number}>
              <Print index={i} />
              <small>{project.number} / {project.subtitle}</small>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <small>{project.tags.join(' · ')}</small>
            </article>
          ))}
        </div>
        <a className="link" href="https://github.com/aravindY9">View GitHub ↗</a>
      </section>
      <section id="experience">
        <h2>Experience</h2>
        {EXPERIENCES.map(job => (
          <details key={job.company}>
            <summary><small>{job.period}</small><h3>{job.company}</h3><span>{job.title}</span></summary>
            <ul>{[...job.highlights,...job.more].map(item => <li key={item}>{item}</li>)}</ul>
          </details>
        ))}
      </section>
      <section id="skills">
        <h2>Skills</h2>
        {SKILLS.map(skill => <div className="row" key={skill.category}><strong>{skill.category}</strong><span>{skill.items.join(' · ')}</span></div>)}
      </section>
      <section id="education">
        <h2>Education</h2>
        {EDUCATION.map(e => <div key={e.year} className="row"><strong>{e.year}</strong><div><h3>{e.institution}</h3>{e.degree} in {e.field}</div></div>)}
      </section>
      <footer id="contact">
        <h2>Get in touch</h2>
        <a className="email" href="mailto:aravindyalla99@gmail.com">aravindyalla99@gmail.com ↗</a>
        <div className="links">
          <a href="https://www.linkedin.com/in/aravind-yalla/">LinkedIn ↗</a>
          <a href="https://github.com/aravindY9">GitHub ↗</a>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
