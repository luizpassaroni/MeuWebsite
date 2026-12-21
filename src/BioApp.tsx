import { ArrowLeft, ArrowRight, Code2, Mail, Sparkles } from 'lucide-react';
import { Glass } from 'glisse';
import { AppearanceControls } from './AppearanceControls';
import { copy } from './content';
import { usePreferences } from './preferences';
import { SocialLinks } from './SocialLinks';
import { AmbientBackground } from './AmbientBackground';

export function BioApp() {
  const { language, theme, changeLanguage, changeTheme } = usePreferences('bio');
  const t = copy[language];

  return <div className="bio-page">
    <a className="skip-link" href="#links">{t.bioSkip}</a>
    <AmbientBackground theme={theme} className="bio-ambient" />
    <header className="bio-header">
      <a href="/" className="brand" aria-label={t.bioBack}><span className="brand-mark">lp<span>.</span></span></a>
      <AppearanceControls t={t} language={language} theme={theme} onLanguageChange={changeLanguage} onThemeChange={changeTheme} />
    </header>
    <main className="bio-shell" id="links">
      <section className="bio-profile" aria-labelledby="bio-name">
        <div className="bio-avatar-wrap">
          <img src="/perfil-352.jpg" className="bio-avatar" alt={t.portrait} width="120" height="120" fetchPriority="high" />
          <span className="bio-avatar-spark" aria-hidden="true"><Sparkles size={17} /></span>
        </div>
        <h1 id="bio-name">Luiz Passaroni<span>.</span></h1>
        <Glass variant="regular" className="bio-role"><span className="availability-dot" />{t.bioRole}</Glass>
        <p>{t.bioIntro}</p>
      </section>

      <a href="/" className="bio-portfolio">
        <Glass variant="regular" className="bio-portfolio-surface">
          <div className="bio-portfolio-top"><span className="eyebrow">{t.bioPortfolioEyebrow}</span><Code2 size={22} aria-hidden="true" /></div>
          <div className="bio-portfolio-bottom"><div><h2>{t.bioPortfolio}</h2><p>{t.bioPortfolioDescription}</p></div><span className="bio-portfolio-arrow" aria-hidden="true"><ArrowRight size={21} /></span></div>
        </Glass>
      </a>

      <section className="bio-links-section" aria-labelledby="bio-professional-title">
        <div className="bio-section-heading"><h2 id="bio-professional-title">{t.bioProfessional}</h2><span>01 — 02</span></div>
        <SocialLinks t={t} scope="professional" glass includeEmail={false} />
      </section>
      <section className="bio-links-section" aria-labelledby="bio-personal-title">
        <div className="bio-section-heading"><h2 id="bio-personal-title">{t.bioPersonal}</h2><span>03 — 08</span></div>
        <p className="bio-section-description">{t.bioPersonalSubtitle}</p>
        <SocialLinks t={t} scope="personal" glass includeEmail={false} />
      </section>
      <div className="bio-contact">
        <span className="bio-contact-symbol" aria-hidden="true"><Mail size={18} /></span>
        <p>{t.bioFooter}</p>
        <a href="mailto:luiz@luizpassaroni.com">luiz@luizpassaroni.com<ArrowRight size={16} aria-hidden="true" /></a>
      </div>
    </main>
    <footer className="bio-footer"><a href="/"><ArrowLeft size={14} aria-hidden="true" />{t.bioBack}</a><span>© Luiz Passaroni</span></footer>
  </div>;
}
