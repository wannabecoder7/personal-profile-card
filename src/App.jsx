import { useEffect, useState } from 'react';
import { isSafeExternalUrl, profile, projects, skills } from './content.js';

function readInitialTheme() {
  try {
    const savedTheme = localStorage.getItem('profile-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  } catch { /* Browser storage may be disabled. */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';
  return (
    <button className="theme-toggle" type="button" onClick={onToggle} aria-pressed={isDark} aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}>
      <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
      <span className="theme-label">{isDark ? 'Light' : 'Dark'} mode</span>
    </button>
  );
}

function Header({ theme, onThemeToggle }) {
  return (
    <header className="topbar">
      <a className="wordmark" href="#home" aria-label={`${profile.name}, home`}>
        <span className="wordmark-mark" aria-hidden="true">{profile.initials.slice(0, 1)}</span>
        <span className="wordmark-name">{profile.name}</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a>
      </nav>
      <ThemeToggle theme={theme} onToggle={onThemeToggle} />
    </header>
  );
}

function ProjectCard({ project, index }) {
  const hasSource = isSafeExternalUrl(project.sourceUrl);
  const hasDemo = isSafeExternalUrl(project.liveUrl);
  return (
    <article className="project-card">
      <div className="project-topline">
        <span className="skill-number">{String(index + 1).padStart(2, '0')} / PROJECT</span>
        <div className="project-actions">
          {hasDemo && <a className="live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>}
          {hasSource && <a className="source-link" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">Source <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <ul className="project-stack" aria-label="Technologies used">
        {project.stack.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </article>
  );
}

export default function App() {
  const [theme, setTheme] = useState(readInitialTheme);
  const [copyMessage, setCopyMessage] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#151713' : '#f5f5f2';
    try { localStorage.setItem('profile-theme', theme); } catch { /* Theme remains active for this visit. */ }
  }, [theme]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyMessage('Email copied to clipboard.');
    } catch {
      setCopyMessage('Copy unavailable. Select the email address to copy it.');
    }
  }

  return (
    <div className="site-shell">
      <Header theme={theme} onThemeToggle={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
      <main id="home">
        <section className="hero" aria-labelledby="profile-name">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" />Personal profile</p>
            <h1 id="profile-name">Hello, I’m<br /><span>{profile.name}.</span></h1>
            <p className="role">{profile.role}</p>
            <p className="intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="primary-link" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
              <span className="availability"><span className="status-dot" />Open to opportunities</span>
            </div>
          </div>
          <aside className="identity-card" aria-label="Profile contact">
            <div className="portrait" aria-label={`${profile.name} initials`}>{profile.initials}</div>
            <p className="card-label">A little about me</p>
            <h2>{profile.cardHeading}</h2>
            <p className="card-copy">{profile.cardDescription}</p>
            <div className="card-rule" />
            <span className="contact-label">Say hello</span>
            <div className="contact-row">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button className="copy-button" type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
                Copy
              </button>
            </div>
            <a className="linkedin-link" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <p className="copy-message" role="status" aria-live="polite">{copyMessage}</p>
          </aside>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="section-heading"><p className="eyebrow">01 / ABOUT</p><h2 id="about-title">{profile.aboutHeading}</h2></div>
          <p className="about-copy">{profile.about}</p>
        </section>

        <section className="skills-section" id="skills" aria-labelledby="skills-title">
          <div className="skills-heading"><div><p className="eyebrow">02 / WHAT I DO</p><h2 id="skills-title">A few things in my toolkit.</h2></div><span className="skills-aside">Core technical skills</span></div>
          <div className="skill-list">{skills.map((skill, index) => (
            <article className="skill-item" key={skill.name}>
              <span className="skill-number">{String(index + 1).padStart(2, '0')}</span><h3>{skill.name}</h3><p>{skill.detail}</p>
            </article>
          ))}</div>
        </section>

        <section className="projects-section" id="projects" aria-labelledby="projects-title">
          <div className="projects-heading"><div><p className="eyebrow">03 / SELECTED WORK</p><h2 id="projects-title">Projects I’ve enjoyed building.</h2></div><span className="skills-aside">A few things made with care</span></div>
          <div className="project-grid">{projects.map((project, index) => <ProjectCard project={project} index={index} key={project.name} />)}</div>
        </section>
      </main>
      <footer><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}
