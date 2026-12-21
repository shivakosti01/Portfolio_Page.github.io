import React, { useState } from 'react';

const skills = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Bootstrap', 'React.js'] },
  { title: 'Backend & databases', items: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'EJS'] },
  { title: 'Programming', items: ['Python', 'C', 'C++'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code'] }
];

const projects = [
  { no: '01', name: 'Craft With Astha', type: 'Full-stack e-commerce', desc: 'A handmade-crafts e-commerce website with user authentication and email notifications, built using Node.js, Express, MongoDB and EJS.', stack: ['Node.js', 'Express.js', 'MongoDB', 'EJS'], href: 'https://craft-with-astha-0taj.onrender.com/' },
  { no: '02', name: 'Hotel Website', type: 'Responsive website', desc: 'A hotel website experience created with HTML, CSS, JavaScript and Bootstrap.', stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'], href: 'https://shivakosti01.github.io/Spring-hotel-spa.ithub.io/' },
  { no: '03', name: 'Portfolio Website', type: 'Personal portfolio', desc: 'A personal portfolio website showcasing development skills, internships and selected work.', stack: ['React.js', 'CSS3', 'JavaScript'], href: 'https://shivakosti01.github.io/Portfolio_Page.github.io/' }
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <div className="topline" />
    <nav className="nav">
      <a className="brand" href="#home" onClick={closeMenu}>SK<span>.</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-cta" href="mailto:shivakosti2003@gmail.com">Let's talk <Arrow /></a>
      </div>
    </nav>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
          <p className="hello">Hello, I'm</p>
          <h1>Shiva <em>Kosti.</em></h1>
          <h2 className="hero-role">Frontend Developer <span> / </span> Software Developer</h2>
          <p className="hero-text">I create responsive, user-friendly web experiences and enjoy turning ideas into practical digital solutions. I have hands-on experience in frontend development and a growing foundation in full-stack technologies.</p>
          <div className="hero-actions">
            <a className="button button-fill" href="#projects">Explore projects <Arrow /></a>
            <a className="button button-ghost" href="mailto:shivakosti2003@gmail.com">Contact me</a>
          </div>
          <div className="hero-social"><a href="https://github.com/shivakosti01" target="_blank" rel="noreferrer">GitHub <Arrow /></a><a href="https://www.linkedin.com/in/shiva-kosti-321492214/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a><span>Sagar, Madhya Pradesh, India</span></div>
        </div>
        <div className="hero-art" aria-label="Shiva Kosti initials graphic">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="profile-tile"><span className="tile-label">DEVELOPER</span><strong>SK</strong><span className="tile-bottom">BUILDING FOR THE WEB</span></div>
          <span className="float-tag tag-react">React.js</span><span className="float-tag tag-js">JavaScript</span><span className="float-tag tag-node">Node.js</span>
          <div className="art-caption">Curious mind. Clean code. Better experiences.</div>
        </div>
      </section>

      <section className="section section-wrap" id="about">
        <div className="section-head"><span className="section-no">01 / ABOUT</span><h2>A little <em>about me</em></h2></div>
        <div className="about-grid"><p className="about-lead">Motivated software development graduate with a passion for building useful, accessible and engaging digital products.</p><div className="about-detail"><p>I have a strong technical foundation in Python, C and C++, complemented by hands-on experience in frontend development. During internships at iPrompt Solution and Code Alpha, I worked on responsive interfaces, usability and clean UI implementation.</p><p>I enjoy learning new technologies, collaborating with teams and solving problems through code.</p><div className="mini-facts"><div><b>02</b><span>Internships</span></div><div><b>03</b><span>Featured projects</span></div><div><b>2025</b><span>Graduate</span></div></div></div></div>
      </section>

      <section className="section section-wrap" id="skills">
        <div className="section-head"><span className="section-no">02 / TOOLKIT</span><h2>My tech <em>stack</em></h2></div>
        <p className="section-intro">Technologies and tools I have learned and used across my development work.</p>
        <div className="skills-grid">{skills.map((group, i) => <article className="skill-card" key={group.title}><span className="skill-index">0{i + 1}</span><h3>{group.title}</h3><div className="skill-pills">{group.items.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div>
      </section>

      <section className="section section-wrap" id="experience">
        <div className="section-head"><span className="section-no">03 / EXPERIENCE</span><h2>Where I've <em>grown</em></h2></div>
        <div className="experience-list">
          <article className="experience-item"><div className="exp-date">SEP 2025 — DEC 2025</div><div className="exp-content"><div className="exp-title"><h3>Frontend Developer Intern</h3><span>iPrompt Solution</span></div><ul><li>Built responsive and user-friendly interfaces using HTML, CSS and JavaScript, focusing on performance and clean UI.</li><li>Collaborated with team members to implement modern features and improve the overall user experience.</li></ul></div></article>
          <article className="experience-item"><div className="exp-date">JAN 2025 — FEB 2025</div><div className="exp-content"><div className="exp-title"><h3>Frontend Developer Intern</h3><span>Code Alpha</span></div><ul><li>Developed and optimized responsive user interfaces using HTML, CSS and JavaScript to improve usability.</li><li>Supported senior developers with documentation and project coordination for a smooth workflow.</li></ul></div></article>
        </div>
      </section>

      <section className="section section-wrap" id="projects">
        <div className="section-head"><span className="section-no">04 / SELECTED WORK</span><h2>Things I've <em>built</em></h2></div>
        <div className="project-grid">{projects.map(p => <article className="project-card" key={p.no}><div className="project-top"><span>{p.no} / PROJECT</span><a href={p.href} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}><Arrow /></a></div><p className="project-type">{p.type}</p><h3>{p.name}</h3><p className="project-desc">{p.desc}</p><div className="project-stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div><a className="project-link" href={p.href} target="_blank" rel="noreferrer">View live project <Arrow /></a></article>)}</div>
      </section>

      <section className="section section-wrap" id="education">
        <div className="section-head"><span className="section-no">05 / EDUCATION</span><h2>The learning <em>journey</em></h2></div>
        <div className="education-list">
          <article><span className="edu-year">2025</span><div><h3>Bachelor of Science (B.Sc.)</h3><p>Maharaja Chhatrasal Bundelkhand University · Sagar, Madhya Pradesh</p></div><span className="edu-mark">GRADUATE</span></article>
          <article><span className="edu-year">2019—21</span><div><h3>Class XII · Science</h3><p>Govt. H.S. School, Sagar · 71.0%</p></div></article>
          <article><span className="edu-year">2018—19</span><div><h3>Class X</h3><p>Sanjevni Bal Vidyalay, Sagar · 72.2%</p></div></article>
        </div>
      </section>

      <section className="section section-wrap" id="certifications">
        <div className="section-head"><span className="section-no">06 / CERTIFICATIONS</span><h2>Always <em>learning</em></h2></div>
        <div className="cert-grid"><div>01 <span>Frontend Developer Internship</span><b>iPrompt Solution</b></div><div>02 <span>C, C++ and Python</span><b>Xansa IT Solutions Pvt. Ltd.</b></div><div>03 <span>Web Design</span><b>Xansa IT Solutions Pvt. Ltd.</b></div><div>04 <span>Frontend Development Internship</span><b>Code Alpha</b></div></div>
        <a className="text-link" href="https://drive.google.com/drive/folders/1PS0BGHuIkEoH2yDhEGSFZNiv4xg6TiPC?usp=drive_link" target="_blank" rel="noreferrer">View certificate folder <Arrow /></a>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><span className="section-no">07 / CONTACT</span><h2>Have a project<br/>in <em>mind?</em></h2><p>I'm open to opportunities, collaboration and conversations about technology.</p><a className="contact-email" href="mailto:shivakosti2003@gmail.com">shivakosti2003@gmail.com <Arrow /></a><div className="contact-meta"><a href="tel:+918817532182">+91 88175 32182</a><a href="https://www.linkedin.com/in/shiva-kosti-321492214/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a><a href="https://github.com/shivakosti01" target="_blank" rel="noreferrer">GitHub <Arrow /></a></div></div></section>
    </main>
    <footer className="footer"><span>© {new Date().getFullYear()} Shiva Kosti</span><span>Designed & built with React.</span><a href="#home">Back to top ↑</a></footer>
  </>;
}