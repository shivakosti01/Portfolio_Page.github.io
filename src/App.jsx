import React, { useState } from 'react';

const skillGroups = [
  { title: 'Frontend', skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Bootstrap', 'React.js'] },
  { title: 'Backend', skills: ['Node.js', 'Express.js', 'EJS'] },
  { title: 'Databases', skills: ['MongoDB', 'MySQL'] },
  { title: 'Programming & Tools', skills: ['Python', 'C', 'C++', 'Git', 'GitHub', 'VS Code'] }
];

const projects = [
  { number: '01', name: 'Craft With Astha', category: 'FULL-STACK E-COMMERCE', description: 'A handmade crafts e-commerce website with user authentication and email notifications, built using Node.js, Express, MongoDB and EJS.', tags: ['Node.js', 'Express', 'MongoDB', 'EJS'], link: 'https://craft-with-astha-0taj.onrender.com/' },
  { number: '02', name: 'Hotel Website', category: 'RESPONSIVE WEB DESIGN', description: 'A responsive hotel website experience built with a focus on clean layouts, simple navigation and usability.', tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'], link: 'https://shivakosti01.github.io/Spring-hotel-spa.ithub.io/' },
  { number: '03', name: 'Portfolio Website', category: 'PERSONAL BRANDING', description: 'A personal website to showcase my development skills, internship experience and selected projects.', tags: ['React', 'CSS', 'JavaScript'], link: 'https://shivakosti01.github.io/Portfolio_Page.github.io/' }
];

function App() {
  const [menu, setMenu] = useState(false);
  const close = () => setMenu(false);
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={close}>SHIVA<span>K.</span></a>
        <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? 'CLOSE' : 'MENU'}</button>
        <nav className={menu ? 'navigation is-open' : 'navigation'}>
          {['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map(x => <a key={x} href={'#' + x.toLowerCase()} onClick={close}>{x}</a>)}
        </nav>
        <a className="header-contact" href="mailto:shivakosti2003@gmail.com">LET'S TALK ↗</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-left">
            <p className="eyebrow"><span></span> WEB DEVELOPER · SAGAR, INDIA</p>
            <h1>Building<br/>the web<span className="period">.</span><br/><em>with purpose.</em></h1>
            <p className="hero-description">Hey, I'm <strong>Shiva Kosti</strong> — a web developer who enjoys turning ideas into clean, responsive and engaging digital experiences.</p>
            <div className="hero-buttons"><a className="button button-dark" href="#projects">Explore my work <span>↗</span></a><a className="button button-line" href="mailto:shivakosti2003@gmail.com">Get in touch</a></div>
            <div className="hero-bottom"><span>SCROLL TO EXPLORE ↓</span><span>HTML · CSS · JS · REACT · NODE</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-grid"></div><div className="visual-orbit"></div>
            <div className="hero-monogram"><span>WEB</span><strong>SK</strong><small>DEVELOPER / 2026</small></div>
            <div className="float-note note-one">CREATIVE<br/>DEVELOPMENT</div><div className="float-note note-two">01 — 03<br/>SELECTED WORK</div>
            <div className="visual-caption">Curiosity meets code.</div>
          </div>
        </section>

        <section className="content-section about-section" id="about">
          <div className="section-label">01 / THE INTRODUCTION</div>
          <div className="section-layout"><h2>More than<br/><em>just code.</em></h2><div className="section-copy"><p className="large-copy">I’m a software development graduate with a passion for creating thoughtful web experiences.</p><p>My foundation spans programming, frontend development and backend technologies. Through internships at iPrompt Solution and Code Alpha, I gained practical experience building responsive interfaces, improving usability and collaborating on development tasks. I’m always curious to learn, build and get better.</p><a className="underlined-link" href="mailto:shivakosti2003@gmail.com">Let's create something ↗</a></div></div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-label">02 / MY TOOLKIT</div><div className="section-title-row"><h2>Tools of<br/><em>the trade.</em></h2><p>Technologies I use to bring digital ideas to life.</p></div>
          <div className="skills-grid">{skillGroups.map((group, i) => <article className="skill-box" key={group.title}><span className="skill-number">0{i + 1}</span><h3>{group.title}</h3><div className="skill-list">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div>
        </section>

        <section className="content-section experience-section" id="experience">
          <div className="section-label">03 / EXPERIENCE</div><h2>Learning by<br/><em>doing.</em></h2>
          <div className="timeline">
            <article className="timeline-item"><div className="timeline-date">SEP 2025 — DEC 2025</div><div><h3>Frontend Developer Intern</h3><p className="company">iPrompt Solution</p><ul><li>Built responsive, user-friendly interfaces using HTML, CSS and JavaScript.</li><li>Worked with team members to implement features and improve user experience.</li></ul></div><span className="timeline-arrow">↗</span></article>
            <article className="timeline-item"><div className="timeline-date">JAN 2025 — FEB 2025</div><div><h3>Frontend Developer Intern</h3><p className="company">Code Alpha</p><ul><li>Developed and optimized responsive UI with a focus on performance and usability.</li><li>Supported senior developers with documentation and project coordination.</li></ul></div><span className="timeline-arrow">↗</span></article>
          </div>
        </section>

        <section className="content-section projects-section" id="projects">
          <div className="section-label">04 / SELECTED PROJECTS</div><div className="section-title-row"><h2>Made with<br/><em>intention.</em></h2><p>A few projects that reflect my interest in building useful and engaging experiences.</p></div>
          <div className="projects-grid">{projects.map(p => <article className="project-card" key={p.number}><div className="project-meta"><span>{p.number} / 03</span><span>{p.category}</span></div><div className="project-symbol">{p.number === '01' ? '✳' : p.number === '02' ? '⌂' : '◈'}</div><h3>{p.name}</h3><p>{p.description}</p><div className="project-tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div><a href={p.link} target="_blank" rel="noreferrer">VIEW PROJECT <span>↗</span></a></article>)}</div>
        </section>

        <section className="content-section education-section" id="education">
          <div className="section-label">05 / EDUCATION</div><h2>Built on<br/><em>learning.</em></h2>
          <div className="education-list">
            <article><span>2025</span><div><h3>Bachelor of Science</h3><p>Maharaja Chhatrasal Bundelkhand University, Sagar (M.P.)</p></div><b>GRADUATE</b></article>
            <article><span>2019 — 2021</span><div><h3>Class XII · Science</h3><p>Govt. H.S. School, Sagar · 71.0%</p></div></article>
            <article><span>2018 — 2019</span><div><h3>Class X</h3><p>Sanjevni Bal Vidyalay, Sagar · 72.2%</p></div></article>
          </div>
          <div className="certifications"><p className="section-label">CERTIFICATIONS</p><div><span>Frontend Developer Internship — iPrompt Solution</span><span>C, C++ & Python — Xansa IT Solutions</span><span>Web Design — Xansa IT Solutions</span><span>Frontend Development Internship — Code Alpha</span></div><a className="underlined-link" href="https://drive.google.com/drive/folders/1PS0BGHuIkEoH2yDhEGSFZNiv4xg6TiPC?usp=drive_link" target="_blank" rel="noreferrer">View certificates ↗</a></div>
        </section>

        <section className="contact-section" id="contact"><div className="contact-top"><span className="section-label">06 / SAY HELLO</span><span>OPEN TO OPPORTUNITIES</span></div><h2>Have an idea?<br/><em>Let's build it.</em></h2><a className="contact-email" href="mailto:shivakosti2003@gmail.com">shivakosti2003@gmail.com ↗</a><div className="contact-details"><a href="tel:+918817532182">+91 88175 32182</a><a href="https://www.linkedin.com/in/shiva-kosti-321492214/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://github.com/shivakosti01" target="_blank" rel="noreferrer">GITHUB ↗</a><span>SAGAR, MADHYA PRADESH</span></div></section>
      </main>
      <footer><a className="wordmark" href="#home">SHIVA<span>K.</span></a><span>© {new Date().getFullYear()} SHIVA KOSTI · WEB DEVELOPER</span><a href="#home">BACK TO TOP ↑</a></footer>
    </>
  );
}
