import { ArrowUpRight } from 'lucide-react';

const Stats = () => (
  <section className="studio-proof" aria-label="Our work in numbers">
    <div className="studio-wrap studio-proof-inner">
      <a href="#portfolio" className="studio-proof-cell"><strong>02</strong><span>Featured projects</span><ArrowUpRight size={16} aria-hidden="true" /></a>
      <a href="#portfolio" className="studio-proof-cell"><strong>07</strong><span>Live website demos</span><ArrowUpRight size={16} aria-hidden="true" /></a>
      <a href="#solutions" className="studio-proof-cell"><strong>03</strong><span>Core service areas</span><ArrowUpRight size={16} aria-hidden="true" /></a>
      <div className="studio-proof-cell studio-proof-personal"><span className="studio-small-label">Small team, big attention</span><span>Directly from brief to launch.</span></div>
    </div>
  </section>
);
export default Stats;
