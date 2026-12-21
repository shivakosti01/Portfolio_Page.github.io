import React, { useState } from 'react';

const skills = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Bootstrap'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'EJS'] },
  { title: 'Databases', items: ['MongoDB', 'MySQL'] },
  { title: 'Programming & Tools', items: ['Python', 'C', 'C++', 'Git', 'GitHub', 'VS Code'] }
];

const projects = [
  { n: '01', type: 'FULL-STACK E-COMMERCE', name: 'Craft With Astha', desc: 'A full-stack e-commerce website for handmade crafts, featuring user authentication and email notifications.', stack: ['Node.js', 'Express', 'MongoDB', 'EJS'], url: 'https://craft-with-astha-0taj.onrender.com/', accent: 'mint' },
  { n: '02', type: 'WEB DESIGN', name: 'Hotel Website', desc: 'A responsive hotel website designed with clear navigation, clean presentation and a user-friendly browsing experience.', stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'], url: 'https://shivakosti01.github.io/Spring-hotel-spa.ithub.io/', accent: 'blue' },
  { n: '03', type: 'PERSONAL PROJECT', name: 'Portfolio Website', desc: 'A personal portfolio project showcasing web development skills, experience and selected work.', stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'], url: 'https://shivakosti01.github.io/Portfolio_Page.github.io/', accent: 'violet' }
];

function App() {
  const [open, setOpen] = useState(false);
  const links = [['About', 'about'], ['Skills', 'skills'], ['Experience', 'experience'], ['Projects', 'projects'], ['Education', 'education'], ['Contact', 'contact']];
  return <div className="portfolio-shell">
    <aside className="side-rail">
      <a className="brand-mark" href="#top">SK<span>.</span></a>
      <div className="rail-line"></div>
      <span className="rail-text">PORTFOLIO / 2026</span>
      <div className="rail-social"><a href="https://github.com/shivakosti01" target="_blank" rel="noreferrer">GH</a><a href="https://www.linkedin.com/in/shiva-kosti-321492214/" target="_blank" rel="noreferrer">IN</a></div>
    </aside>
    <header className="topbar">
      <a className="top-name" href="#top">SHIVA KOSTI <span>— WEB DEVELOPER</span></a>
      <button className="nav-toggle" onClick={() => setOpen(!open)}>{open ? 'CLOSE −' : 'MENU +'}</button>
      <nav className={open ? 'top-nav show' : 'top-nav'}>{links.map(([label, id]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}</nav>
      <a className="top-cta" href="mailto:shivakosti2003@gmail.com">LET'S TALK <b>↗</b></a>
    </header>
    <main id="top">
      <section className="intro section-wrap">
        <div className="intro-copy">
          <div className="availability"><i></i> AVAILABLE FOR WEB DEVELOPMENT OPPORTUNITIES</div>
          <p className="intro-kicker">HELLO, I'M SHIVA KOSTI</p>
          <h1>Building digital<br/><span>experiences</span><br/>that work.</h1>
          <p className="intro-summary">A software development graduate with hands-on frontend and full-stack web development experience. I turn ideas into responsive, useful and thoughtfully built websites.</p>
          <div className="intro-actions"><a className="btn-solid" href="#projects">Explore projects <b>↗</b></a><a className="btn-text" href="mailto:shivakosti2003@gmail.com">Get in touch <span>→</span></a></div>
          <div className="intro-facts"><div><strong>02</strong><span>INTERNSHIPS</span></div><div><strong>03</strong><span>PROJECTS</span></div><div><strong>12+</strong><span>TECHNOLOGIES</span></div></div>
        </div>
        <div className="intro-art" aria-label="Abstract SK monogram">
          <div className="art-cross cross-a"></div><div className="art-cross cross-b"></div>
          <div className="art-frame"><div className="art-top">DESIGN / DEVELOP / DELIVER</div><div className="art-initials">S<span>K</span></div><div className="art-bottom"><span>WEB DEVELOPER</span><span>INDIA · 2026</span></div></div>
          <div className="art-bubble bubble-one">CREATIVE<br/>THINKING</div><div className="art-bubble bubble-two">CLEAN<br/>CODE</div>
          <div className="art-index">01 — 06</div>
        </div>
      </section>

      <section className="about block-section" id="about"><div className="section-wrap">
        <div className="section-heading"><span>01 / ABOUT</span><p>A little about my journey</p></div>
        <div className="about-grid"><h2>Curious mind.<br/><em>Practical builder.</em></h2><div className="about-body"><p className="about-lead">I enjoy creating digital experiences that are simple to use, responsive and built with care.</p><p>My technical foundation includes Python, C, C++, JavaScript and full-stack web development. During my internships at iPrompt Solution and Code Alpha, I worked on responsive user interfaces, usability improvements and development collaboration. I’m passionate about learning new technologies and solving real-world problems through code.</p><div className="about-location"><span>BASED IN</span><strong>Sagar, Madhya Pradesh, India</strong></div></div></div>
      </div></section>

      <section className="skills block-section" id="skills"><div className="section-wrap">
        <div className="section-heading"><span>02 / SKILLS</span><p>My development toolkit</p></div>
        <h2 className="section-title">The tools behind<br/><em>the work.</em></h2>
        <div className="skill-panels">{skills.map((group, i) => <article className="skill-panel" key={group.title}><div className="panel-top"><span>0{i + 1}</span><span>SKILL SET</span></div><h3>{group.title}</h3><div className="skill-chips">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
      </div></section>

      <section className="experience block-section" id="experience"><div className="section-wrap">
        <div className="section-heading"><span>03 / EXPERIENCE</span><p>Where I have learned and contributed</p></div>
        <h2 className="section-title">Experience that<br/><em>moves me forward.</em></h2>
        <div className="experience-list">
          <article className="experience-item"><div className="exp-date">SEP — DEC<br/>2025</div><div className="exp-content"><p className="exp-type">INTERNSHIP / 01</p><h3>Frontend Developer</h3><h4>iPrompt Solution</h4><ul><li>Built responsive and user-friendly interfaces using HTML, CSS and JavaScript, with focus on performance and clean UI.</li><li>Collaborated with team members to implement modern features and improve overall user experience.</li></ul></div><span className="exp-arrow">↗</span></article>
          <article className="experience-item"><div className="exp-date">JAN — FEB<br/>2025</div><div className="exp-content"><p className="exp-type">INTERNSHIP / 02</p><h3>Frontend Developer</h3><h4>Code Alpha</h4><ul><li>Developed and optimized responsive user interfaces using HTML, CSS and JavaScript.</li><li>Supported senior developers with documentation and project coordination for a smooth workflow.</li></ul></div><span className="exp-arrow">↗</span></article>
        </div>
      </div></section>

      <section className="projects block-section" id="projects"><div className="section-wrap">
        <div className="section-heading"><span>04 / PROJECTS</span><p>A selection of my work</p></div>
        <div className="projects-heading"><h2 className="section-title">Selected work<span>.</span></h2><p>From responsive websites to a full-stack commerce experience, each project helped me grow as a developer.</p></div>
        <div className="project-list">{projects.map(p => <article className={'project-row ' + p.accent} key={p.n}><div className="project-number">{p.n}</div><div className="project-main"><span className="project-type">{p.type}</span><h3>{p.name}</h3><p>{p.desc}</p><div className="project-stack">{p.stack.map(t => <span key={t}>{t}</span>)}</div></div><a className="project-open" href={p.url} target="_blank" rel="noreferrer" aria-label={'Open ' + p.name}>↗</a></article>)}</div>
      </div></section>

      <section className="education block-section" id="education"><div className="section-wrap">
        <div className="section-heading"><span>05 / EDUCATION</span><p>Learning is ongoing</p></div>
        <div className="education-grid"><h2 className="section-title">The foundation<br/><em>of my journey.</em></h2><div className="education-records">
          <article><span>2025</span><div><h3>Bachelor of Science</h3><p>Maharaja Chhatrasal Bundelkhand University, Sagar (M.P.)</p></div><b>GRADUATE</b></article>
          <article><span>2019 — 2021</span><div><h3>Class XII · Science</h3><p>Govt. H.S. School, Sagar · 71.0%</p></div></article>
          <article><span>2018 — 2019</span><div><h3>Class X</h3><p>Sanjevni Bal Vidyalay, Sagar · 72.2%</p></div></article>
        </div></div>
        <div className="cert-wrap"><div className="cert-heading"><span>CERTIFICATIONS</span><a href="https://drive.google.com/drive/folders/1PS0BGHuIkEoH2yDhEGSFZNiv4xg6TiPC?usp=drive_link" target="_blank" rel="noreferrer">VIEW ALL CERTIFICATES ↗</a></div><div className="cert-grid"><span>Frontend Developer Internship <b>iPrompt Solution</b></span><span>C, C++ and Python <b>Xansa IT Solutions Pvt. Ltd.</b></span><span>Web Design <b>Xansa IT Solutions Pvt. Ltd.</b></span><span>Frontend Development Internship <b>Code Alpha</b></span></div></div>
      </div></section>

      <section className="contact block-section" id="contact"><div className="section-wrap"><div className="section-heading"><span>06 / CONTACT</span><p>Let's make something meaningful</p></div><p className="contact-overline">HAVE A PROJECT OR AN OPPORTUNITY?</p><h2>Let’s build<br/><em>what’s next.</em></h2><a className="contact-mail" href="mailto:shivakosti2003@gmail.com">shivakosti2003@gmail.com <span>↗</span></a><div className="contact-grid"><a href="tel:+918817532182"><small>PHONE</small>+91 88175 32182</a><a href="https://www.linkedin.com/in/shiva-kosti-321492214/" target="_blank" rel="noreferrer"><small>LINKEDIN</small>Connect with me ↗</a><a href="https://github.com/shivakosti01" target="_blank" rel="noreferrer"><small>GITHUB</small>Explore my code ↗</a><div><small>LOCATION</small>Sagar, Madhya Pradesh</div></div></div></section>
    </main>
    <footer className="footer"><a className="brand-mark" href="#top">SK<span>.</span></a><span>© {new Date().getFullYear()} SHIVA KOSTI · BUILT WITH PURPOSE</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>;
}
export default App;
