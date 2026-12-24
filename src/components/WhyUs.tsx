import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowUpRight, Compass, MonitorSmartphone, MessageSquareText, ShieldCheck } from 'lucide-react';

const values = [
  { icon: Compass, title: 'Purpose before pixels', desc: 'Understand your audience, message and goals before we design.' },
  { icon: MonitorSmartphone, title: 'Every screen matters', desc: 'Careful layouts and attention to detail, across desktop and mobile.' },
  { icon: MessageSquareText, title: 'Clear communication', desc: 'Work directly with the team and know what happens at every stage.' },
  { icon: ShieldCheck, title: 'Built to be useful', desc: 'Features, contact routes and handover that make sense for your business.' },
];

const WhyUs = () => {
  const ref = useScrollAnimation(0.06);
  return (
  <section className="studio-section studio-why">
    <div ref={ref} className="studio-wrap studio-why-grid">
      <div className="studio-why-statement scroll-hidden">
        <span className="studio-kicker">03 / THE VICHAAR WAY</span>
        <h2>Small team.<br /> <em>Thoughtful work.</em><br /> No shortcuts.</h2>
        <p>Good design is more than looking premium. It is how clearly people understand what you do, trust your business and know what to do next.</p>
        <a className="studio-inline-link" href="#contact">Let's make something meaningful <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <div className="studio-values">
        {values.map(({icon: Icon,title,desc},i) => <article key={title} className="scroll-hidden"><span className="studio-value-number">0{i+1}</span><Icon size={24} strokeWidth={1.5} aria-hidden="true" /><div><h3>{title}</h3><p>{desc}</p></div></article>)}
      </div>
    </div>
  </section>
);
};
export default WhyUs;
