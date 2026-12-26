import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import MTPhoto from '../assets/MT.jpg';
import PSPhoto from '../assets/PS.jpg';

const founders = [
  { name: 'Palak Shah', role: 'Co-Founder & Product Designer', bio: 'Leads creative direction, product design and user experience at Vichaar Co. Collaborates on project vision and brings ideas to life through thoughtful visuals and intuitive digital experiences.', photo: PSPhoto },
  { name: 'Mahesh Tolanur', role: 'Co-Founder & Lead Developer', bio: 'Leads client relationships, business development and technical direction at Vichaar Co. Collaborates with clients to understand their vision and brings ideas to life through modern, reliable digital solutions.', photo: MTPhoto },
];
const About = () => {
  const ref = useScrollAnimation(0.08);
  return (
  <section id="about" className="studio-section studio-about">
    <div ref={ref} className="studio-wrap studio-about-layout">
      <div className="studio-about-copy scroll-hidden">
        <span className="studio-kicker">05 / THE PEOPLE</span>
        <h2>Meet the minds<br /> <em>behind Vichaar Co.</em></h2>
        <p>We’re Palak and Mahesh, the two people behind Vichaar Co. We started with one simple idea: help businesses build a strong digital presence with design, technology and honest communication.</p>
        <p>You'll work directly with the people creating your project.</p>
      </div>
      <div className="studio-founders">
        {founders.map((founder) => <article className="studio-founder scroll-hidden" key={founder.name}>
          <div className="studio-founder-image"><img src={founder.photo} alt={founder.name} loading="lazy" decoding="async" width={480} height={600} /></div>
          <h3>{founder.name}</h3><span className="studio-founder-role">{founder.role}</span><p>{founder.bio}</p>
        </article>)}
      </div>
    </div>
  </section>
);
};
export default About;
