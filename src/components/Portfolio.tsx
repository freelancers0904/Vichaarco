import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import WhatsAppSelector from './WhatsAppSelector';

const ProjectPreview = ({ url, liveUrl, previewSrc, title }: { url: string; liveUrl: string; previewSrc: string; title: string }) => (
  <a href={liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} live website (new tab)`} className="studio-project-preview">
    <div className="studio-browser-bar"><span className="studio-browser-dots"><i/><i/><i/></span><span>{url}</span><ArrowUpRight aria-hidden="true" size={16}/></div>
    <img src={previewSrc} alt={`Screenshot of the ${title} website homepage`} width={1200} height={824} loading="lazy" decoding="async" />

  </a>
);

type Project = {
  tag: string;
  name: string;
  location: string;
  tags: string[];
  desc: string;
  bestFor: string;
  liveUrl: string;
  browserUrl: string;
  previewSrc: string;
};

type Category = 'featured' | 'interior' | 'restaurant' | 'gym' | 'wedding';

type Filter = 'all' | Category;

const categories: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'featured', label: 'Featured Projects' },
  { id: 'interior', label: 'Interior Design' },
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'gym', label: 'Gym & Fitness' },
  { id: 'wedding', label: 'Wedding & Events' },
];

const projectsByCategory: Record<Category, Project[]> = {
  featured: [
    {
      tag: 'FEATURED PROJECT · INDUSTRIAL & MANUFACTURING',
      name: 'Alpha Industries',
      location: '📍 Kolhapur, Maharashtra · Industrial Engineering',
      tags: ['Multi-Page Website', 'Service Showcase', 'Project Gallery', 'Mobile-Friendly', 'Enquiry Options'],
      desc: 'A corporate website for an industrial engineering and FRP/CFRP specialist. It brings service information, project showcases, sectors, team profiles and contact enquiries together in a professional, easy-to-navigate website.',
      bestFor: 'Manufacturers, Engineering Firms, B2B Service Providers',
      liveUrl: 'https://alpha-industries-1.vercel.app/',
      browserUrl: 'alpha-industries-1.vercel.app',
      previewSrc: '/project-previews/alpha.webp',
    },
    {
      tag: 'FEATURED PROJECT · CO-WORKING & COMMERCIAL SPACE',
      name: 'IPRO Coworking',
      location: '📍 Kolhapur, Maharashtra · Co-working Space',
      tags: ['Workspace Gallery', 'Membership Pricing', 'Visit Enquiry Form', 'WhatsApp Integration', 'Responsive Design'],
      desc: 'A premium co-working website with real workspace photography, clear desk and meeting-room information, pricing, location and a visit request form that prepares a WhatsApp enquiry for the team.',
      bestFor: 'Coworking Spaces, Commercial Real Estate, Office & Event Spaces',
      liveUrl: 'https://ipro-coworking.vercel.app/',
      browserUrl: 'ipro-coworking.vercel.app',
      previewSrc: '/project-previews/ipro.webp',
    },
  ],
  interior: [
    {
      tag: 'DEMO PROJECT · INTERIOR DESIGN',
      name: 'Noor Interior Studio',
      location: '📍 Premium Residential & Commercial Interiors',
      tags: ['Elegant Layout', 'Project Gallery', 'Lead Form', 'Mobile-First', 'Brand Storytelling'],
      desc: 'A refined interior design studio website built to showcase premium projects with a clean, editorial layout that turns visitors into design consultations.',
      bestFor: 'Interior Designers, Studios, Architects',
      liveUrl: 'https://noor-interior-studio.vercel.app/',
      browserUrl: 'noor-interior-studio.vercel.app',
      previewSrc: '/project-previews/noor.webp',
    },
    {
      tag: 'DEMO PROJECT · INTERIOR DESIGN',
      name: 'Vaastu Interior Studio',
      location: '📍 Vaastu-aligned Interior Solutions',
      tags: ['Service Showcase', 'Portfolio Grid', 'Contact CTA', 'Responsive Design', 'Trust Signals'],
      desc: 'A modern interior studio site blending traditional Vaastu principles with contemporary design — built to attract premium homeowners and builders.',
      bestFor: 'Vaastu Consultants, Interior Studios, Home Designers',
      liveUrl: 'https://vaastu-interior-studio.vercel.app/',
      browserUrl: 'vaastu-interior-studio.vercel.app',
      previewSrc: '/project-previews/vaastu.webp',
    },
    {
      tag: 'DEMO PROJECT · INTERIOR DESIGN',
      name: 'Digital Interio',
      location: '📍 Modern Interior Design Agency',
      tags: ['Hero Animation', 'Project Showcase', 'Service Packages', 'Lead Capture', 'Premium Look'],
      desc: 'A bold, modern interior design agency website with smooth animations, structured service packages, and a layout engineered for high-intent enquiries.',
      bestFor: 'Interior Agencies, Design Firms, Decor Brands',
      liveUrl: 'https://digital-interio.vercel.app/',
      browserUrl: 'digital-interio.vercel.app',
      previewSrc: '/project-previews/digital-interio.webp',
    },
  ],
  restaurant: [
    {
      tag: 'DEMO PROJECT · RESTAURANT',
      name: 'Purna Kolhapuri Tadka',
      location: '📍 Kolhapur, Maharashtra',
      tags: ['Menu Showcase', 'Reservation CTA', 'Location Map', 'Mobile-First', 'Authentic Branding'],
      desc: 'An authentic Kolhapuri restaurant website designed to highlight the menu, drive reservations, and bring more walk-ins through a warm, appetite-driven design.',
      bestFor: 'Restaurants, Cafés, Food Brands',
      liveUrl: 'https://purna-kolhapuri-tadka.lovable.app/',
      browserUrl: 'purna-kolhapuri-tadka.lovable.app',
      previewSrc: '/project-previews/purna.webp',
    },
  ],
  gym: [
    {
      tag: 'DEMO PROJECT · GYM & FITNESS',
      name: 'IronForge Gym',
      location: '📍 Kolhapur, Maharashtra',
      tags: ['Responsive Design', 'Membership Pricing', 'Contact Form', 'Mobile-First', 'Premium Dark Theme'],
      desc: 'A premium fitness center website for a gym in Kolhapur. Bold dark design, clear membership plans, and a layout engineered to convert visitors into walk-in trials.',
      bestFor: 'Gym owners, Fitness centers',
      liveUrl: 'https://ironforge-gym-five.vercel.app',
      browserUrl: 'ironforge-gym-five.vercel.app',
      previewSrc: '/project-previews/ironforge.webp',
    },
    {
      tag: 'DEMO PROJECT · GYM & FITNESS',
      name: 'FitZone Pro',
      location: '📍 Delhi',
      tags: ['AI Chatbot', 'Lead Capture Form', 'Before/After Slider', 'Trainer Profiles', 'Membership Plans', 'FAQ Section', 'WhatsApp Integration', 'Animated UI'],
      desc: "Delhi's elite fitness club website — complete with an AI-powered chatbot (FitBot), animated before/after transformation slider, trainer profiles, tiered membership pricing, and a lead capture popup. A full-system demo of what we build.",
      bestFor: 'Fitness Brands, Personal Trainers, Gyms',
      liveUrl: 'https://gym-demo-web-9n2c.vercel.app/',
      browserUrl: 'gym-demo-web-9n2c.vercel.app',
      previewSrc: '/project-previews/fitzone.webp',
    },
  ],
  wedding: [
    {
      tag: 'DEMO PROJECT · WEDDING & EVENTS',
      name: 'Wedding Visuals',
      location: '📍 Wedding Planning & Event Management',
      tags: ['Elegant Visual Design', 'Event Gallery', 'Package Showcase', 'Enquiry Form', 'Mobile-First'],
      desc: 'An elegant wedding planning website built to showcase real events, packages and visuals — designed to turn browsing couples into booked consultations.',
      bestFor: 'Wedding Planners, Event Managers, Decorators',
      liveUrl: 'https://wedding-visuals-ten.vercel.app/',
      browserUrl: 'wedding-visuals-ten.vercel.app',
      previewSrc: '/project-previews/wedding.webp',
    },
  ],
};

const allProjects = Object.values(projectsByCategory).flat();

const Portfolio = () => {
  const sectionRef = useScrollAnimation();
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState('');
  const [activeCategory, setActiveCategory] = useState<Filter>('all');
  const layoutRef = useRef<HTMLDivElement>(null);
  const projects = activeCategory === 'all' ? allProjects : projectsByCategory[activeCategory];
  const selectCategory = (category: Filter) => {
    if (category === activeCategory) return;
    const layout = layoutRef.current;
    if (layout && window.scrollY > 0 && layout.getBoundingClientRect().top < 84) {
      const top = layout.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
    }
    setActiveCategory(category);
  };
  const openEnquiry = (name: string) => {
    setSelectedProject(name);
    setWhatsappOpen(true);
  };

  return (
    <section id="portfolio" className="studio-section studio-work">
      <div ref={sectionRef} className="studio-wrap">
        <div className="studio-heading studio-heading-split">
          <div><span className="studio-kicker">01 / SELECTED WORK</span><h2>Work that speaks<br /><em>for itself.</em></h2></div>
          <p>Real projects, distinct brands and live demos. Explore the websites we’ve built and see what a digital experience could look like for you.</p>
        </div>
        <div className="studio-work-layout" ref={layoutRef}>
          <aside className="studio-work-filters" aria-label="Filter projects">
            <div className="studio-filter-heading">
              <span className="studio-small-label studio-filter-desktop-title">Explore by industry</span><span className="studio-small-label studio-filter-mobile-title">Swipe categories →</span>
              <span className="studio-filter-count" aria-live="polite">Showing {projects.length} of {allProjects.length}</span>
            </div>
            <div className="studio-filter-options">
              {categories.map(cat => (
                <button key={cat.id} type="button" aria-pressed={activeCategory === cat.id} onClick={() => selectCategory(cat.id)}>
                  <span>{cat.label}</span><span className="studio-category-number">{cat.id === 'all' ? allProjects.length : projectsByCategory[cat.id].length}</span>
                </button>
              ))}
            </div>
          </aside>
          <div className="studio-work-grid" key={activeCategory}>
            {projects.map((p,i) => (
              <article className="studio-work-card" key={p.name}>
                <div className="studio-project-meta"><span>{p.tag}</span><span>{String(i+1).padStart(2,'0')}</span></div>
                <ProjectPreview url={p.browserUrl} liveUrl={p.liveUrl} previewSrc={p.previewSrc} title={p.name}/>
                <div className="studio-project-info">
                  <div className="studio-project-title"><div><h3>{p.name}</h3><p>{p.location}</p></div></div>
                  <div className="studio-project-actions">
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="studio-inline-link">View live site <ArrowUpRight size={15} aria-hidden="true" /></a>
                    <button type="button" className="studio-inline-link" onClick={() => openEnquiry(p.name)}>Enquire <ArrowUpRight size={15} aria-hidden="true" /></button>
                  </div>
                  <details className="studio-project-details">
                    <summary>Project details <ChevronDown size={16} aria-hidden="true" /></summary>
                    <p className="studio-project-description">{p.desc}</p>
                    <div className="studio-tags">{p.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                    <p className="studio-project-best"><strong>Best for:</strong> {p.bestFor}</p>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="studio-work-enquire">
          <div><span className="studio-small-label">Your business could be next</span><h3>Have something in mind?</h3><p>Tell us about your idea. Let’s build something that feels like your business.</p></div>
          <a className="studio-button studio-button-primary" href="#contact">Discuss your project <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <WhatsAppSelector isOpen={whatsappOpen} onClose={() => setWhatsappOpen(false)} prefilledMessage={selectedProject ? `Hi Vichaar Co! I saw your ${selectedProject} project and would like to discuss a similar website for my business.` : null} />
    </section>
  );
};
export default Portfolio;
