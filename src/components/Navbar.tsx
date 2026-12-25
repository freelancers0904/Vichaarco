import { useState, useEffect } from 'react';
import WhatsAppSelector from './WhatsAppSelector';
import vichaarLogo from '@/assets/vichaar-logo-transparent.png';
import vichaarLogoLight from '@/assets/vichaar-logo-light-mode.png';

const navLinks = [
  { label: 'Work', href: '#portfolio' },
  { label: 'Services', href: '#solutions' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isLight, setIsLight] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
      setIsLight(true);
      document.documentElement.classList.add('light-mode');
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    if (next) {
      document.documentElement.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    }
  };

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 60);

      if (y < 120) {
        setActiveSection('');
        return;
      }

      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    update();
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const handleClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <>
      <nav
        className="studio-nav fixed top-0 left-0 right-0 z-[1000] h-[76px] flex items-center transition-all duration-300"
        style={{
          background: scrolled
            ? (isLight ? 'rgba(248,246,240,0.96)' : 'rgba(15,15,13,0.94)')
            : (isLight ? 'rgba(248,246,240,0.9)' : 'rgba(15,15,13,0.88)'),
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled
            ? `1px solid rgba(149,124,61,${isLight ? '0.2' : '0.15'})`
            : '1px solid transparent',
        }}
      >
        <div className="studio-nav-inner mx-auto w-full flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="relative flex flex-shrink-0 items-center" aria-label="Vichaar Co — Home">
            <img
              src={vichaarLogo}
              alt="Vichaar Co"
              decoding="sync"
              {...{ fetchpriority: 'high' }}
              className="h-14 md:h-16 w-auto block transition-opacity duration-75"
              style={{ opacity: isLight ? 0 : 1 }}
            />
            <img
              src={vichaarLogoLight}
              alt=""
              aria-hidden="true"
              decoding="sync"
              {...{ fetchpriority: 'high' }}
              className="h-14 md:h-16 w-auto block absolute inset-0 transition-opacity duration-75"
              style={{ opacity: isLight ? 1 : 0 }}
            />
          </a>

          {/* Center nav */}
          <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-5 lg:gap-7 lg:flex">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleClick(link.href)}
                aria-current={activeSection === link.href.slice(1) ? 'true' : undefined}
                className="font-body font-medium text-sm transition-colors duration-200"
                style={{
                  color: activeSection === link.href.slice(1) ? '#C9A84C' : (isLight ? '#524c40' : '#c1b9aa'),
                }}
                onMouseEnter={(e) => {
                  if (activeSection !== link.href.slice(1))
                    (e.target as HTMLElement).style.color = (isLight ? '#1A2332' : '#C9A84C');
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== link.href.slice(1))
                    (e.target as HTMLElement).style.color = (isLight ? '#524c40' : '#c1b9aa');
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Theme toggle + CTA + hamburger */}
          <div className="ml-auto flex items-center gap-4">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
              className="hidden lg:flex items-center w-[52px] h-[28px] rounded-full p-[3px] transition-all duration-300"
              style={{
                background: isLight ? '#E8E4DC' : '#001A3D',
                border: '1px solid rgba(149,124,61,0.3)',
              }}
            >
              <div
                className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-[12px] transition-transform duration-300"
                style={{
                  background: 'linear-gradient(135deg, #957C3D, #C9A84C)',
                  transform: isLight ? 'translateX(0)' : 'translateX(24px)',
                }}
              >
                {isLight ? '☀️' : '🌙'}
              </div>
            </button>

            <button
              onClick={() => setWhatsappOpen(true)}
              className="studio-button studio-button-primary studio-nav-cta desktop-whatsapp-cta"
            >
              Start a project ↗
            </button>

            {/* Hamburger */}
            <button
              className="relative z-[1001] flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-[5px] rounded-full border px-0 py-0 lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              aria-controls="studio-mobile-menu"
              aria-expanded={menuOpen}
              style={{
                background: 'hsl(var(--bg-secondary) / 0.84)',
                borderColor: 'hsl(var(--border))',
                boxShadow: '0 10px 28px hsl(var(--background) / 0.35)',
              }}
            >
              <span className={`block h-[2.5px] w-[22px] rounded-full transition-all duration-300 ${menuOpen ? 'translate-y-[7.5px] rotate-45' : ''}`} style={{ background: 'hsl(var(--accent-gold))', boxShadow: '0 0 8px hsl(var(--accent-gold) / 0.55)' }} />
              <span className={`block h-[2.5px] w-[22px] rounded-full transition-all duration-300 ${menuOpen ? 'scale-0 opacity-0' : ''}`} style={{ background: 'hsl(var(--accent-gold))', boxShadow: '0 0 8px hsl(var(--accent-gold) / 0.55)' }} />
              <span className={`block h-[2.5px] w-[22px] rounded-full transition-all duration-300 ${menuOpen ? '-translate-y-[7.5px] -rotate-45' : ''}`} style={{ background: 'hsl(var(--accent-gold))', boxShadow: '0 0 8px hsl(var(--accent-gold) / 0.55)' }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="studio-mobile-menu" role="navigation" aria-label="Mobile navigation"
          className="studio-mobile-menu fixed inset-0 z-[999] flex flex-col items-center justify-center gap-5 px-6 py-16 text-center animate-fade-in"
          style={{
            background: isLight ? 'rgba(248,246,240,0.98)' : 'rgba(15,15,13,0.98)',
            backdropFilter: 'blur(22px)',
          }}
        >
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => handleClick(link.href)}
              className="font-display font-semibold text-3xl text-agency-text animate-fade-slide-up w-full max-w-[88vw] leading-tight"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {link.label}
            </button>
          ))}
          {/* Mobile theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            className="flex items-center w-[52px] h-[28px] rounded-full p-[3px] transition-all duration-300 mt-4"
            style={{
              background: isLight ? '#E8E4DC' : '#001A3D',
              border: '1px solid rgba(149,124,61,0.3)',
            }}
          >
            <div
              className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-[12px] transition-transform duration-300"
              style={{
                background: 'linear-gradient(135deg, #957C3D, #C9A84C)',
                transform: isLight ? 'translateX(0)' : 'translateX(24px)',
              }}
            >
              {isLight ? '☀️' : '🌙'}
            </div>
          </button>
        </div>
      )}

      <WhatsAppSelector isOpen={whatsappOpen} onClose={() => setWhatsappOpen(false)} />
    </>
  );
};

export default Navbar;
