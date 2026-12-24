import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useState } from 'react';
import WhatsAppSelector from './WhatsAppSelector';

const ProjectPreview = ({ url, liveUrl, previewSrc, title }: { url: string; liveUrl: string; previewSrc: string; title: string }) => (
  <a
    href={liveUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Open ${title} live website (new tab)`}
    className="group block rounded-item overflow-hidden transition-shadow duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A84C]"
    style={{ background: 'hsl(var(--bg-primary))', border: '1px solid rgba(149,124,61,0.25)', boxShadow: '0 20px 45px rgba(0,0,0,0.25)' }}
  >
    <div className="h-10 flex items-center px-3 sm:px-4 gap-1.5 sm:gap-2" style={{ background: 'hsl(var(--bg-secondary))' }}>
      <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] shrink-0" />
      <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] shrink-0" />
      <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#27C93F] shrink-0" />
      <span className="ml-1 px-2 py-1 rounded-md flex-1 min-w-0 font-body text-[10px] sm:text-xs text-agency-text-secondary truncate" style={{ background: 'hsl(var(--bg-primary))' }}>
        {url}
      </span>
      <span className="font-body font-semibold text-[10px] text-[#C9A84C] shrink-0">PREVIEW ↗</span>
    </div>
    <img
      src={previewSrc}
      alt={`Screenshot of the ${title} website homepage`}
      width={1200}
      height={824}
      loading="lazy"
      decoding="async"
      className="block w-full h-auto transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
    />
    <span className="block text-center font-body text-xs py-3 text-agency-text-secondary group-hover:text-agency-text" style={{ background: 'hsl(var(--bg-secondary))' }}>
      Open the interactive website ↗
    </span>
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

const categories: { id: Category; label: string }[] = [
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

const Portfolio = () => {
  const sectionRef = useScrollAnimation();
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category>('featured');

  const projects = projectsByCategory[activeCategory];

  return (
    <section id="portfolio" className="py-28 md:py-32" style={{ background: 'hsl(var(--bg-primary))' }}>
      <div ref={sectionRef} className="max-w-[1100px] mx-auto px-6">
        <div className="text-center">
          <span className="scroll-hidden section-label mx-auto">OUR WORK</span>
          <h2 className="scroll-hidden font-display font-bold text-fluid-h2 text-center mt-6 text-agency-text" style={{ wordSpacing: '0.04em' }}>
            Real projects.<br />Ideas for your business.
          </h2>
          <p className="scroll-hidden font-body text-sm sm:text-base text-agency-text-secondary text-center max-w-[620px] mx-auto mt-5 leading-[1.8]">
            Explore our featured work and live website demos by industry. See the design, functionality and experience we can build for your business.
          </p>

        </div>

        {/* Sticky Category Tabs */}
        <div className="portfolio-tabs-sticky">
          <div className="portfolio-tabs-grid justify-center gap-2 sm:gap-3 md:flex md:flex-wrap">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={active}
                  className="w-full md:w-auto font-body font-medium text-xs sm:text-sm px-3 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300"
                  style={
                    active
                      ? {
                          background: 'hsla(var(--card-bg), 0.65)',
                          color: '#C9A84C',
                          border: '1.5px solid #C9A84C',
                        }
                      : {
                          background: 'hsla(var(--card-bg), 0.35)',
                          color: 'hsl(var(--text-secondary))',
                          border: '1.5px solid rgba(201,168,76,0.25)',
                        }
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {projects.map((p, i) => {
          const reversed = i % 2 === 1;
          return (
            <div key={`${activeCategory}-${i}`} className="mt-10 rounded-card p-6 md:p-8 lg:p-12 overflow-hidden animate-fade-slide-up" style={{
              background: `hsla(var(--card-bg), var(--card-bg-alpha))`,
              border: '1px solid rgba(149,124,61,0.2)',
            }}>
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center ${reversed ? 'md:grid-flow-dense' : ''}`}>
                <div className={reversed ? 'md:col-start-2' : ''}>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider capitalize font-body" style={{
                    background: 'rgba(201,168,76,0.1)',
                    border: '1px solid rgba(201,168,76,0.25)',
                    color: '#C9A84C',
                  }}>
                    {p.tag.toLowerCase()}
                  </span>
                  <h3 className="font-display font-bold text-fluid-h3 text-agency-text mt-4">{p.name}</h3>
                  <p className="font-body text-xs sm:text-sm text-agency-text-secondary mt-1">{p.location}</p>

                  <div className="flex flex-wrap gap-3 mt-5">
                    {p.tags.map((tag) => (
                      <span key={tag} className="px-2 sm:px-3 py-1 rounded-full font-body text-xs" style={{
                        background: 'hsla(var(--card-bg),0.35)',
                        border: '1px solid rgba(149,124,61,0.2)',
                        color: 'hsl(var(--text-secondary))',
                        backdropFilter: 'blur(6px)',
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="font-body text-[13px] sm:text-[15px] text-agency-text-secondary leading-[1.7] mt-4 sm:mt-5 text-left">{p.desc}</p>

                  <p className="font-body text-[13px] sm:text-[15px] text-agency-text-secondary leading-[1.7] mt-2">
                    <strong>Best for:</strong> {p.bestFor}
                  </p>

                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch gap-2 sm:gap-3 mt-5 sm:mt-7">
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer"
                      className="btn-gold-outline px-4 sm:px-5 py-2 sm:py-3 text-sm flex-1 whitespace-nowrap inline-flex items-center justify-center"
                      
                    >
                      View Live Site →
                    </a>
                    <button
                      onClick={() => setWhatsappOpen(true)}
                      className="btn-gold px-4 sm:px-5 py-2 sm:py-3 text-sm flex-1 whitespace-nowrap inline-flex items-center justify-center"
                      
                    >
                      Want something like this?
                    </button>
                  </div>
                </div>

                <div className={reversed ? 'md:col-start-1 md:row-start-1' : ''}>
                  <ProjectPreview url={p.browserUrl} liveUrl={p.liveUrl} previewSrc={p.previewSrc} title={p.name} />
                </div>
              </div>
            </div>
          );
        })}

        <p className="scroll-hidden text-center font-body text-sm text-agency-text-muted italic mt-12">
          Thoughtfully designed. Built around real business needs.
        </p>
      </div>

      <WhatsAppSelector isOpen={whatsappOpen} onClose={() => setWhatsappOpen(false)} />
    </section>
  );
};

export default Portfolio;
