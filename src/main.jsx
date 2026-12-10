import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, Code2, Database,
  Layers3, Server, Sparkles, BriefcaseBusiness, ExternalLink, Menu, Sun, Moon, Cpu
} from 'lucide-react'
import './style.css'

const skills = {
  'Backend': ['C#', 'ASP.NET MVC', '.NET Core', 'REST APIs', 'FastAPI'],
  'Frontend': ['React', 'Angular', 'JavaScript', 'jQuery', 'HTML5', 'CSS3'],
  'Database': ['SQL Server', 'PostgreSQL', 'SQL', 'Query Optimization'],
  'Tools & Practices': ['Docker', 'Git', 'Azure DevOps', 'JWT', 'Agile']
}

const projects = [
  {
    number: '01',
    name: 'Quality Management System',
    type: 'Business application · Team of 2',
    description: 'Built a QMS for daily progress reports, project activity tracking and streamlined reporting. Developed responsive Angular interfaces and validation/business logic; the system also supports role-based tenant/user reports and Excel or CSV exports.',
    tags: ['.NET', 'SQL Server', 'Angular', 'Reporting', 'Excel / CSV'],
    icon: BriefcaseBusiness
  },
  {
    number: '02',
    name: 'Sanion',
    type: 'Machine diagnostics · Team of 2',
    description: 'Built Nuxt.js and Vue frontend features and ASP.NET Core APIs for machine diagnostics. Integrated AmCharts 5 for interactive machine-status views and used Entity Framework, LINQ and SQL Server for data operations and query tuning.',
    tags: ['ASP.NET Core Web API', 'Nuxt.js', 'Vue.js', 'AmCharts 5', 'Entity Framework', 'LINQ', 'SQL Server'],
    icon: Server
  },
  {
    number: '03',
    name: 'Dealer Benchmarking System (DBS)',
    type: 'Enterprise web application · Team of 5',
    description: 'Maintained and enhanced the enterprise Dealer Benchmarking System as part of a five-person team. Independently delivered assigned development work, business-driven features and jQuery interface updates, and resolved bugs across business logic and data processing.',
    tags: ['ASP.NET MVC', 'C#', 'SQL Server', 'jQuery'],
    icon: Database
  },
  {
    number: '04',
    name: 'LuminaAI - Next-Generation DBS Platform',
    type: 'Platform modernization · Team of 8',
    description: 'Working with an eight-person team to modernize the legacy DBS platform. Building ASP.NET Core APIs and business logic, Angular components and PostgreSQL features, while supporting legacy data migration and Docker-based environments.',
    tags: ['ASP.NET Core', 'C#', 'Angular', 'PostgreSQL', 'Docker'],
    icon: Layers3
  }
  
]

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')
  const [jarvisMode, setJarvisMode] = useState(() => localStorage.getItem('portfolio-jarvis-mode') === 'true')
  const [cursor, setCursor] = useState({ x: -100, y: -100 })
  useEffect(() => {
    localStorage.setItem('portfolio-theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])
  useEffect(() => {
    localStorage.setItem('portfolio-jarvis-mode', String(jarvisMode))
    localStorage.removeItem('portfolio-thor-mode')
  }, [jarvisMode])
  useEffect(() => {
    if (!jarvisMode) return
    const move = event => setCursor({ x: event.clientX, y: event.clientY })
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [jarvisMode])
  const email = 'amitkumar@gmail.com'
  const github = 'https://github.com/yourusername'
  const linkedin = 'https://www.linkedin.com/in/amit-kumar-dotnet01/'
  return (
    <div className={`site-shell ${theme === 'light' ? 'theme-light' : 'theme-dark'} ${jarvisMode ? 'jarvis-mode' : ''}`}>
      <header className="navbar">
        <a className="brand" href="#home"><span className="brand-mark">AK</span><span>Amit Kumar<span className="brand-dot">.</span></span></a>
        <nav>
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Experience</a>
        </nav>
        <div className="nav-controls">
          <button className="mode-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}<span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <button className={`mode-toggle jarvis-toggle ${jarvisMode ? 'is-active' : ''}`} type="button" onClick={() => setJarvisMode(!jarvisMode)} aria-pressed={jarvisMode} aria-label={`Switch to ${jarvisMode ? 'Normal' : 'JARVIS AI'} theme`}>
            <Cpu size={16}/><span>{jarvisMode ? 'JARVIS' : 'JARVIS AI'}</span>
          </button>
          <a className="nav-contact" href={`mailto:${email}`}>Let's talk <ArrowUpRight size={16}/></a>
        </div>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES</div>
            <h1>Building digital<br/>experiences with <span className="gradient-text">purpose.</span></h1>
            <p className="hero-intro">Hi, I'm <strong>Amit Kumar</strong> — a Full Stack .NET Developer with 4 years of experience building reliable web applications, APIs and user-focused solutions.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button secondary" href={`${import.meta.env.BASE_URL}amit-kumar-resume.pdf`} download="Amit-Kumar-Resume.pdf"><Download size={17}/> Download resume</a>
              <a className="button secondary" href={`mailto:${email}`}><Mail size={17}/> Get in touch</a>
            </div>
            <div className="hero-socials">
              <a href={github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
              <a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Developer code illustration">
            <div className="orb orb-one"/><div className="orb orb-two"/>
            <div className="code-card">
              <div className="code-top"><span/><span/><span/><label>developer.cs</label></div>
              <div className="code-lines">
                <p><i>01</i> <b>public class</b> <em>Developer</em></p>
                <p><i>02</i> {'{'}</p>
                <p><i>03</i> &nbsp; <b>public string</b> Name =</p>
                <p><i>04</i> &nbsp; <s>"Amit Kumar"</s>;</p>
                <p><i>05</i> &nbsp; <b>public string</b> Role =</p>
                <p><i>06</i> &nbsp; <s>".NET Developer"</s>;</p>
                <p><i>07</i> &nbsp; <b>public int</b> Experience = <strong>4</strong>;</p>
                <p><i>08</i> {'}'}</p>
              </div>
              <div className="code-footer"><span><span className="status-dot"/> Building what's next</span><span>C# · React</span></div>
            </div>
            <div className="floating-chip chip-top"><Code2 size={16}/> Clean code, thoughtful design</div>
            <div className="floating-chip chip-bottom"><span className="chip-icon">4+</span> Years of development</div>
          </div>
          <a className="scroll-hint" href="#about">SCROLL TO EXPLORE <span/></a>
        </section>

        <section id="about" className="section about-section">
          <div className="section-heading"><span className="section-label">01 / ABOUT</span><h2>Developer by craft.<br/><span className="muted">Problem-solver by nature.</span></h2></div>
          <div className="about-content">
            <p>I'm a Full Stack .NET Developer who enjoys turning business requirements into practical, dependable software. My experience spans backend development, frontend interfaces, database work, debugging and modernizing existing applications.</p>
            <p>I value readable code, continuous learning and collaboration. From maintaining enterprise systems to integrating AI-powered workflows, I enjoy taking ownership and delivering improvements that make a real difference.</p>
            <div className="stats">
              <div><strong>4<span>+</span></strong><small>Years experience</small></div>
              <div><strong>4</strong><small>Featured projects</small></div>
              <div><strong>Full Stack</strong><small>Development focus</small></div>
            </div>
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <div className="section-heading"><span className="section-label">02 / TOOLKIT</span><h2>Technologies I <span className="muted">work with.</span></h2></div>
          <div className="skill-grid">
            {Object.entries(skills).map(([group, list]) => <div className="skill-card" key={group}>
              <h3>{group}</h3><div className="skill-tags">{list.map(skill=><span key={skill}>{skill}</span>)}</div>
            </div>)}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="section-heading project-heading"><div><span className="section-label">03 / SELECTED WORK</span><h2>Projects that <span className="muted">make an impact.</span></h2></div><span className="project-count">05 PROJECTS</span></div>
          <div className="projects-grid">
            {projects.map(project => {const Icon=project.icon; return <article className="project-card" key={project.number}>
              <div className="project-card-top"><span className="project-number">{project.number}</span><div className="project-icon"><Icon size={21}/></div></div>
              <span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p>
              <div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
              <div className="project-bottom"><span>Case study overview</span><ArrowUpRight size={17}/></div>
            </article>})}
          </div>
          <p className="privacy-note">Project details are summarized to respect client and company confidentiality.</p>
        </section>

        <section id="experience" className="section experience-section">
          <div className="section-heading"><span className="section-label">04 / EXPERIENCE</span><h2>My professional <span className="muted">journey.</span></h2></div>
          <div className="timeline">
            <div className="timeline-marker"/>
            <div className="timeline-entry">
              <div className="timeline-meta"><span>FULL STACK DEVELOPER · .NET</span><span>4 YEARS</span></div>
              <h3>Software Development</h3>
              <p>Working on enterprise application maintenance, enhancements and modernization. Building backend features and APIs, working with databases, improving frontend functionality, resolving bugs and collaborating through development workflows.</p>
              <div className="experience-tags"><span>Feature Development</span><span>Bug Fixing</span><span>API Development</span><span>Database</span><span>Modernization</span></div>
            </div>
          </div>
        </section>

        <section className="cta-section section">
          <div className="cta-glow"/>
          <span className="section-label">05 / LET'S CONNECT</span>
          <h2>Have a challenge<br/>in mind? <span className="gradient-text">Let's build.</span></h2>
          <p>I'm open to opportunities where I can contribute, learn and build meaningful products with a great team.</p>
          <a className="button primary" href={`mailto:${email}`}>Say hello <ArrowUpRight size={17}/></a>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">AK</span><span>Amit Kumar<span className="brand-dot">.</span></span></a><div className="footer-links"><a href={github} target="_blank" rel="noreferrer"><Github size={16}/></a><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/></a><a href={`mailto:${email}`}><Mail size={16}/></a></div><span className="copyright">© {new Date().getFullYear()} Amit Kumar</span></footer>
      {jarvisMode && <div className="jarvis-cursor" style={{ left: cursor.x, top: cursor.y }} aria-hidden="true"><svg viewBox="0 0 64 64"><defs><linearGradient id="gauntlet-red" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ff866a"/><stop offset=".4" stopColor="#d9362c"/><stop offset="1" stopColor="#781b22"/></linearGradient><linearGradient id="gauntlet-gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff0a8"/><stop offset=".45" stopColor="#e8b84f"/><stop offset="1" stopColor="#9b6824"/></linearGradient><radialGradient id="repulsor-blue"><stop stopColor="#fff"/><stop offset=".24" stopColor="#aafaff"/><stop offset=".68" stopColor="#23c8f3"/><stop offset="1" stopColor="#0870b9"/></radialGradient></defs><path d="m23 43 20 1 4 16H18Z" fill="url(#gauntlet-red)" stroke="#4a1a19" strokeWidth="2"/><path d="m22 49 22 1 1 5-24-1Z" fill="url(#gauntlet-gold)" stroke="#74491d" strokeWidth="1.4"/><path d="M20 44c-3-2-4-5-3-9l3-13c.7-3.3 5.5-3.1 6.1.2l1 6L28 8c.2-4.2 6.1-4.5 6.5-.2l.2 19 2.1-15c.5-4 6.2-3.6 6.2.5l-1 16 3.5-11.2c1.2-3.7 6.5-2.2 5.9 1.8l-2.1 14.6.8-3c1.1-3.9 6.5-2.5 5.7 1.5l-2.2 11c-.8 4.5-4.7 7.4-9 7.2l-17-.7c-4.3-.2-7.4-2.7-7.6-6.4Z" fill="url(#gauntlet-red)" stroke="#4a1a19" strokeWidth="2" strokeLinejoin="round"/><path d="m21 31 7 1-1 9-8-1Zm9-5 6 .3-.3 8.3-6-.3Zm9 1 6 .4-.6 8-6-.4Zm8 1 5 1-1 7-5-.5Z" fill="url(#gauntlet-gold)" stroke="#7d4b20" strokeWidth="1.1" strokeLinejoin="round"/><path d="M24 41c2-4 5-6 10-6s9 2 11 6l-2 8H26Z" fill="#a72426" stroke="#551719" strokeWidth="1.5"/><circle cx="35" cy="42" r="7" fill="#153d59" stroke="#e8b84f" strokeWidth="2"/><circle className="repulsor-core" cx="35" cy="42" r="4.7" fill="url(#repulsor-blue)"/><path d="m17 37-6-3 3-5 6 3m25 17-1 8m-15-8-1 8" fill="none" stroke="#ffd875" strokeWidth="1.5" strokeLinecap="round"/></svg></div>}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
