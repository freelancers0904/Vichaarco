import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowUpRight } from 'lucide-react';

const steps = [
  { title: 'Discover', body: 'We understand the project, audience, objectives and timeline.' },
  { title: 'Define & design', body: 'Agree on the creative direction and make a design preview.' },
  { title: 'Build', body: 'Turn the approved design into a functional experience.' },
  { title: 'Review', body: 'Test, refine and incorporate your feedback.' },
  { title: 'Launch', body: 'Publish the approved work and agree the handover or support plan.' },
];

const Process = () => {
  const ref = useScrollAnimation(0.05);
  return (
  <section id="process" className="studio-section studio-process">
    <div ref={ref} className="studio-wrap">
      <div className="studio-heading studio-heading-split scroll-hidden"><div><span className="studio-kicker">04 / THE PROCESS</span><h2>Simple steps.<br /><em>Exceptional care.</em></h2></div><p>One collaborative journey from your first conversation to the finished project. The timeline is agreed before work begins.</p></div>
      <ol className="studio-process-grid">
        {steps.map((step,i) => <li key={step.title} className="scroll-hidden"><span className="studio-step-number">0{i+1}</span><h3>{step.title}</h3><p>{step.body}</p></li>)}
      </ol>
      <a href="#contact" className="studio-inline-link studio-process-link">Start with a conversation <ArrowUpRight size={17} aria-hidden="true" /></a>
    </div>
  </section>
);
};
export default Process;
