import { useEffect, useState, type ReactNode } from 'react';
import { Glass, TabBar, Toolbar } from 'glisse';
import {
  ArrowDown, ArrowRight, ArrowUpRight, ArrowUp, Award, BriefcaseBusiness,
  Check, Code2, Github, GraduationCap, Languages, Linkedin, Plane, Sparkles,
} from 'lucide-react';
import { certifications, copy, technologies, type Copy } from './content';
import { usePreferences } from './preferences';
import { SpotifyCard } from './SpotifyCard';
import { SocialLinks } from './SocialLinks';
import { AppearanceControls } from './AppearanceControls';
import { AmbientBackground } from './AmbientBackground';

const projectUrl = 'https://github.com/luizpassaroni/FabTheQuiz';

function ExternalLink({ href, children, className = '', label }: {
  href: string; children: ReactNode; className?: string; label?: string;
}) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>{children}</a>;
}

function SectionTitle({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return <div className="section-heading">
    <p className="eyebrow">{eyebrow}</p>
    <h2 id={id}>{title}</h2>
  </div>;
}

function Project({ t }: { t: Copy }) {
  return <section className="section projects" id="projects" aria-labelledby="projects-title">
    <SectionTitle eyebrow={t.projectEyebrow} title={t.projectTitle} id="projects-title" />
    <article className="project-card">
      <div className="project-copy">
        <span className="eyebrow"><span className="small-dot" />{t.featured}</span>
        <h3>FabTheQuiz<span className="project-period">.</span></h3>
        <p className="project-description">{t.projectDescription}</p>
        <p className="challenge"><Award size={17} aria-hidden="true" />{t.challenge}</p>
        <ul className="project-tags" aria-label="Stack">
          {['SwiftUI', 'AVKit', 'SceneKit', 'UIKit'].map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <ExternalLink href={projectUrl} className="project-link">{t.viewProject}<ArrowUpRight size={20} aria-hidden="true" /></ExternalLink>
      </div>
      <div className="project-art" role="img" aria-label={t.projectPreview}>
        <img src="/wallpaper.svg" data-glisse-backdrop="" className="project-wallpaper" alt="" width="1800" height="1400" loading="lazy" />
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="quiz-preview">
          <div className="quiz-status"><span>9:41</span><span>••• ▰</span></div>
          <div className="quiz-emblem"><Plane size={38} strokeWidth={1.3} /></div>
          <span className="eyebrow">{t.quizCategory}</span>
          <h4>{t.quizQuestion}</h4>
          <p>{t.quizText}</p>
          <div className="quiz-label"><span>{t.quizButton}</span><ArrowRight size={17} /></div>
          <div className="phone-home" />
        </div>
        <div className="project-art-footer">
          <Glass className="project-float" variant="regular"><Code2 size={18} /><span>Built with SwiftUI</span></Glass>
          <span className="preview-caption">{t.projectPreview}</span>
        </div>
      </div>
    </article>
  </section>;
}

function Journey({ t }: { t: Copy }) {
  return <section className="section journey" id="journey" aria-labelledby="journey-title">
    <SectionTitle eyebrow={t.journeyEyebrow} title={t.journeyTitle} id="journey-title" />
    <div className="journey-grid">
      <article className="content-card experience-card">
        <div className="card-heading"><BriefcaseBusiness size={19} aria-hidden="true" /><h3>{t.experience}</h3><span className="status-badge"><span />{t.current}</span></div>
        <img src="/globo.png" className="globo-logo" alt="Globo" width="70" height="70" loading="lazy" />
        <h4>Globo</h4>
        <p className="job-title">{t.job}</p>
        <p className="muted job-description">{t.jobDescription}</p>
        <div className="card-bottom"><span className="timeline-dot" /><span>{t.since}</span></div>
      </article>
      <article className="content-card education-card">
        <div className="card-heading"><GraduationCap size={20} aria-hidden="true" /><h3>{t.education}</h3></div>
        <ol className="education-list">
          {[
            { name: 'Universidade Veiga de Almeida', desc: t.degree, date: '2024 — 2027', image: 'veiga-de-almeida.png', current: true },
            { name: 'Richard Montgomery HS', desc: t.highSchool, date: '2021 — 2023', image: 'richard-montgomery.png' },
            { name: 'Colégio Pedro II', desc: t.technical, date: '2019 — 2021', image: 'colegio-pedro-ii.png' },
          ].map((item) => <li key={item.name}>
            <img src={`/assets/education/${item.image}`} alt="" width="42" height="42" loading="lazy" />
            <div><h4>{item.name}</h4><p className="muted">{item.desc}</p><span className="education-date">{item.date}{item.current && <span className="ongoing">{t.ongoing}</span>}</span></div>
          </li>)}
        </ol>
      </article>
      <article className="content-card certifications-card">
        <div className="card-heading"><Award size={20} aria-hidden="true" /><h3>{t.certifications}</h3><span className="count-badge">08</span></div>
        <p className="muted card-intro">{t.certificatesCount}</p>
        <ul className="certification-list">
          {certifications.map((cert) => <li key={`${cert.school}-${cert.course}`}>
            <span className="school-icon" aria-hidden="true"><img src={`/assets/certifications/${cert.logo}`} alt="" width="26" height="26" loading="lazy" decoding="async" /></span>
            <div><h4>{cert.school}</h4><p className="muted">{cert.course}</p></div>
            {cert.apple && <span className="apple-tag">Apple</span>}
          </li>)}
        </ul>
      </article>
      <div className="side-cards">
        <article className="content-card language-card">
          <div className="card-heading"><Languages size={20} aria-hidden="true" /><h3>{t.languages}</h3></div>
          <div className="language-row"><span className="flag" aria-hidden="true">🇧🇷</span><div><h4>{t.portuguese}</h4><span className="muted">{t.native}</span></div><Check size={17} className="green" aria-hidden="true" /></div>
          <div className="language-row"><span className="flag" aria-hidden="true">🇺🇸</span><div><h4>{t.english}</h4><span className="muted">{t.advanced}</span></div></div>
          <p className="language-note">{t.us}</p>
        </article>
        <Glass className="swift-card" variant="regular">
          <img src="/tech/swift.svg" alt="" width="52" height="52" loading="lazy" />
          <span className="muted">{t.primaryLanguage}</span>
          <strong>Swift<span> ♥</span></strong>
          <span className="code-caption">let ideas = possibilities</span>
        </Glass>
        <SpotifyCard t={t} />
      </div>
    </div>
  </section>;
}

export function App() {
  const { language, theme, changeLanguage, changeTheme } = usePreferences();
  const t = copy[language];
  const [active, setActive] = useState('about');

  useEffect(() => {
    const sections = ['about', 'projects', 'journey', 'contact'].map((id) => document.getElementById(id)!);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: '-15% 0px -40% 0px', threshold: [0, 0.15, 0.4] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return <>
    <a href="#main" className="skip-link">{t.skip}</a>
    <AmbientBackground theme={theme} />
    <header className="site-header">
      <a href="#about" className="brand" aria-label="Luiz Passaroni — Home"><span className="brand-mark">lp<span>.</span></span><span className="brand-name">Luiz Passaroni<span>Apple Developer</span></span></a>
      <nav className="main-nav" aria-label={t.navigation}>
        <TabBar value={active} onValueChange={setActive} items={[
          { value: 'about', label: t.home, href: '#about' },
          { value: 'projects', label: t.projects, href: '#projects' },
          { value: 'journey', label: t.journey, href: '#journey' },
          { value: 'contact', label: t.contact, href: '#contact' },
        ]} />
      </nav>
      <AppearanceControls t={t} language={language} theme={theme} onLanguageChange={changeLanguage} onThemeChange={changeTheme} />
    </header>

    <main id="main" className="container">
      <section id="about" className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="small-dot" />{t.eyebrow}</p>
          <h1 id="hero-title">{t.intro}<br /><span>{t.introAccent}</span></h1>
          <p className="hero-about">{t.about}</p>
          <div className="hero-actions">
            <a className="primary-link" href="#projects">{t.cta}<ArrowDown size={17} aria-hidden="true" /></a>
            <a className="text-link" href="mailto:luiz@luizpassaroni.com">{t.mail}<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="hero-work"><span className="availability-dot" /><span>{t.based} <strong>Globo</strong></span><span className="hero-work-line" /><Toolbar aria-label="Social" items={[[{ label: 'GitHub', icon: <Github />, href: 'https://github.com/luizpassaroni', target: '_blank' }, { label: 'LinkedIn', icon: <Linkedin />, href: 'https://www.linkedin.com/in/luizpassaroni/', target: '_blank' }]]} /></div>
        </div>
        <div className="hero-visual">
          <div className="portrait-ring" />
          <Glass className="portrait-card" variant="regular">
            <div className="portrait-top"><span><span className="small-dot" />Luiz's workspace</span><span>⌘</span></div>
            <img className="portrait" src="/perfil-352.jpg" data-glisse-backdrop="" alt={t.portrait} width="352" height="352" fetchPriority="high" />
            <div className="portrait-bottom"><span>{t.cardCaption}</span><Sparkles size={16} aria-hidden="true" /></div>
          </Glass>
          <Glass className="floating-swift" variant="regular"><img src="/tech/swift.svg" width="29" height="29" alt="" /><span>Swift & SwiftUI</span></Glass>
          <Glass className="floating-code" variant="clear"><Code2 size={25} aria-hidden="true" /></Glass>
        </div>
      </section>

      <section className="toolkit" aria-labelledby="toolkit-title">
        <div className="toolkit-heading"><h2 id="toolkit-title">{t.tech}</h2><p className="muted">{t.techSubtitle}</p></div>
        <ul className="tech-list">
          {technologies.map((tech) => <li key={tech.name}><img src={`/tech/${tech.image}.${tech.image === 'swiftui' || tech.image === 'xcode' ? 'png' : 'svg'}`} alt="" width="32" height="32" loading="lazy" /><span>{tech.name}</span></li>)}
        </ul>
      </section>

      <Project t={t} />
      <Journey t={t} />
      <section className="contact-section section" id="contact" aria-labelledby="contact-title">
        <div className="contact-symbol"><Sparkles size={25} aria-hidden="true" /></div>
        <p className="eyebrow">{t.footerEyebrow}</p>
        <h2 id="contact-title">{t.footerTitle}</h2>
        <a className="contact-mail" href="mailto:luiz@luizpassaroni.com">luiz@luizpassaroni.com<ArrowUpRight aria-hidden="true" size={25} /></a>
        <SocialLinks t={t} scope="professional" />
      </section>
    </main>
    <footer className="site-footer container"><span>© Luiz Passaroni</span><span>{t.footerNote}</span><a className="other-networks" href="/bio/">{t.otherSocials}<ArrowUpRight size={14} aria-hidden="true" /></a><a href="#about" aria-label={t.backTop}><ArrowUp size={18} aria-hidden="true" /></a></footer>
  </>;
}
