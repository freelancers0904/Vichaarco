import { ArrowUpRight, Globe2, Instagram, Mail, MessageCircle, LifeBuoy } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const services = [
  { number: '01', title: 'Websites', icon: Globe2, description: 'Responsive, thoughtfully designed business websites that communicate your work clearly and make it easy for customers to enquire.', tags: ['Business websites', 'E-commerce', 'Mobile-first', 'SEO foundations'] },
  { number: '02', title: 'Social media management', icon: Instagram, description: 'A consistent, recognisable brand presence with content planning, professional posts, captions and account management.', tags: ['Content strategy', 'Post design', 'Scheduling'] },
  { number: '03', title: 'Digital wedding invitations', icon: Mail, description: 'Personal, shareable digital invitations with your theme, event details and venue information, designed around your celebration.', tags: ['Custom design', 'Online cards', 'Shareable invitations'] },
];
const support = [
  { title: 'Smart enquiry systems', icon: MessageCircle, description: 'Helpful contact forms, WhatsApp handoffs and AI chat options based on your project’s needs.' },
  { title: 'Launch & ongoing support', icon: LifeBuoy, description: 'Setup guidance, clear timelines and support options so your digital presence can grow with your business.' },
];

const Solutions = () => {
  const ref = useScrollAnimation(0.06);
  return (
    <section id="solutions" className="studio-section studio-services">
      <div ref={ref} className="studio-wrap">
        <div className="studio-heading studio-heading-split">
          <div><span className="studio-kicker">02 / WHAT WE DO</span><h2>Ideas into <em>digital reality.</em></h2></div>
          <p>From a first website to a fresh social presence or a wedding invitation that feels like you, we create experiences with a clear purpose.</p>
        </div>
        <div className="studio-service-grid">
          {services.map(({ number, title, icon: Icon, description, tags }) => (
            <article key={title} className="studio-service-card studio-reveal scroll-hidden">
              <div className="studio-service-top"><span className="studio-small-label">SERVICE {number}</span><span className="studio-icon"><Icon size={28} strokeWidth={1.35} aria-hidden="true" /></span></div>
              <h3>{title}</h3><p>{description}</p>
              <div className="studio-tags">{tags.map(t => <span key={t}>{t}</span>)}</div>
              <a href="#contact" className="studio-inline-link">Discuss your project <ArrowUpRight size={15} aria-hidden="true" /></a>
            </article>
          ))}
        </div>
        <div className="studio-support-grid">
          {support.map(({ title, icon: Icon, description }) => (
            <div className="studio-support" key={title}><span className="studio-icon"><Icon size={24} strokeWidth={1.4} aria-hidden="true" /></span><div><h3>{title}</h3><p>{description}</p></div></div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Solutions;
