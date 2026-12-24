import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import WhatsAppSelector from './WhatsAppSelector';

const featured = [
  { name: 'IPRO Coworking', type: 'Hospitality & workspace', image: '/project-previews/ipro.webp', href: 'https://ipro-coworking.vercel.app/' },
  { name: 'Alpha Industries', type: 'Industrial & engineering', image: '/project-previews/alpha.webp', href: 'https://alpha-industries-1.vercel.app/' },
];

const Hero = () => {
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  return (
    <section id="home" className="studio-hero" aria-labelledby="studio-hero-title">
      <div className="studio-hero-gridlines" aria-hidden="true" />
      <div className="studio-wrap studio-hero-inner">
        <div className="studio-hero-copy">
          <div className="studio-kicker studio-hero-kicker"><span className="studio-kicker-dot" /> Independent digital studio <span className="studio-kicker-sep" /> India</div>
          <h1 id="studio-hero-title" className="studio-hero-title">Make your<br className="hero-desktop-break" /> first impression<br className="hero-desktop-break" /> <em>unforgettable.</em></h1>
          <p className="studio-hero-text">We design digital experiences that make businesses stand out: premium websites, social media management and personal digital invitations.</p>
          <div className="studio-hero-actions">
            <a className="studio-button studio-button-primary" href="#portfolio">Explore our work <ArrowDownRight size={19} aria-hidden="true" /></a>
            <button type="button" className="studio-button studio-button-ghost" onClick={() => setWhatsappOpen(true)}>Let's talk <ArrowUpRight size={18} aria-hidden="true" /></button>
          </div>
          <p className="studio-hero-note"><Sparkles size={15} aria-hidden="true" /> Thoughtful design. Real projects. Direct collaboration.</p>
        </div>

        <div className="studio-hero-art" aria-label="Featured Vichaar Co website projects">
          <div className="studio-orbit orbit-one" aria-hidden="true" />
          <div className="studio-orbit orbit-two" aria-hidden="true" />
          <div className="hero-art-label"><span>SELECTED WORK</span><span>01 — 02</span></div>
          {featured.map((project, i) => (
            <a key={project.name} href={project.href} target="_blank" rel="noopener noreferrer" className={`hero-case hero-case-${i + 1}`} aria-label={`View ${project.name} website (new tab)`}>
              <div className="hero-case-top"><span><i /><i /><i /></span><span>{project.name}</span><ArrowUpRight aria-hidden="true" size={16} /></div>
              <img src={project.image} width={1200} height={824} alt={`Screenshot of the ${project.name} website`} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'low'} decoding="async" />
              <div className="hero-case-bottom"><span>{project.type}</span><span className="hero-case-number">0{i + 1}</span></div>
            </a>
          ))}
          <div className="hero-art-footer">Design that speaks before you do. <span aria-hidden="true">✦</span></div>
        </div>
      </div>
      <div className="studio-wrap studio-hero-foot"><span>WHERE IDEAS MEET TECHNOLOGY</span><a href="#portfolio">SCROLL TO EXPLORE <ArrowDownRight size={14} aria-hidden="true" /></a></div>
      <WhatsAppSelector isOpen={whatsappOpen} onClose={() => setWhatsappOpen(false)} />
    </section>
  );
};
export default Hero;
