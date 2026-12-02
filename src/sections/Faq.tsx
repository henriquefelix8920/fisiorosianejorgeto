import { SplitText } from "@/components/SplitText";
import { Phone, Plus } from "lucide-react";
import { contact, copy, faqs } from "@/data/content";

export function Faq() {
  return (
    <section id="duvidas" className="faq-section section-panel panel-drop" data-panel="drop" aria-labelledby="faq-title">
      <div className="section-container faq-layout">
        <div className="faq-intro" data-reveal>
          <p className="eyebrow">Antes de agendar</p>
          <SplitText as="h2" id="faq-title">{copy.faqTitle}</SplitText>
          <p>Para informações sobre disponibilidade e detalhes do atendimento, entre em contato diretamente.</p>
          <a className="button button-secondary" href={contact.phoneHref}>
            <Phone size={18} aria-hidden="true" />
            Ligar para tirar dúvidas
          </a>
        </div>

        <div className="faq-list" data-stagger>
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>
                <span>{faq.question}</span>
                <Plus size={21} aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
