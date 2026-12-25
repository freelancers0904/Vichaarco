import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import WhatsAppSelector from './WhatsAppSelector';

const faqs = [
  {
    question: 'Do I need technical knowledge?',
    answer: 'No. You don’t need to handle anything technical. We take care of design, setup, and launch — you just focus on your business.',
  },
  {
    question: 'How long does it take?',
    answer: 'A simple website may be ready in 5–7 days. More complex projects need a tailored timeline, which we agree with you before starting.',
  },
  {
    question: 'Will I get customers immediately?',
    answer: 'A good website makes it easier for customers to discover and contact you. Enquiries depend on your business, audience, marketing and local competition; we focus on making the experience clear and useful.',
  },
  {
    question: 'Do I need hosting/domain?',
    answer: 'Yes, but don’t worry — we guide you step-by-step and help you set everything up correctly.',
  },
  {
    question: 'What if I need help after launch?',
    answer: 'We offer ongoing support options based on your project. We can discuss updates, maintenance and future improvements before launch.',
  },
  {
    question: 'Still have questions?',
    answer: 'Feel free to reach out to us directly on WhatsApp. We’re happy to answer any questions and guide you based on your business needs.',
  },
];

const FAQ = () => {
  const sectionRef = useScrollAnimation();
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <section id="faq" className="py-28 md:py-32" style={{ background: 'hsl(var(--bg-primary))' }}>
      <div ref={sectionRef} className="max-w-6xl mx-auto px-6">
        <div className="text-center mx-auto max-w-3xl">
          <span className="scroll-hidden section-label mx-auto">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="scroll-hidden font-display font-bold text-[28px] sm:text-[36px] md:text-[52px] text-center mt-6 leading-[1.1] tracking-normal text-agency-text">
            Good questions deserve clear answers.
          </h2>
          <p className="scroll-hidden font-body text-sm sm:text-base text-agency-text-secondary mt-6 leading-[1.85]">
            Still unsure? Here’s everything you need to know before getting started.
          </p>
        </div>

        <div className="studio-faq-list">
          {faqs.map((faq) => (
            <details key={faq.question} className="studio-faq-item" open={openQuestion === faq.question}>
              <summary onClick={(event) => {
                event.preventDefault();
                setOpenQuestion(current => current === faq.question ? null : faq.question);
              }}>{faq.question}<ChevronDown size={18} aria-hidden="true" /></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="scroll-hidden flex flex-col items-center mt-16">
          <button
            onClick={() => setWhatsappOpen(true)}
            className="btn-gold px-8 py-4"
            style={{
              background: 'linear-gradient(135deg, #957C3D, #C9A84C)',
              color: '#001020',
              boxShadow: '0 10px 30px rgba(201,168,76,0.2)',
            }}
          >
            Still have questions? Chat on WhatsApp →
          </button>
        </div>
      </div>

      <WhatsAppSelector isOpen={whatsappOpen} onClose={() => setWhatsappOpen(false)} />
    </section>
  );
};

export default FAQ;
