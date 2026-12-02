import { SplitText } from "@/components/SplitText";
import { ClipboardCheck, HeartHandshake, MessageCircle, Phone } from "lucide-react";
import { contact, copy, expectations, methodSteps } from "@/data/content";

const stepIcons = [MessageCircle, ClipboardCheck, HeartHandshake];

export function Method() {
  return (
    <section id="jornada" className="method-section section-panel panel-depth" data-panel="depth" aria-labelledby="method-title">
      <div className="method-bg" aria-hidden="true" />
      <div className="section-container method-layout">
        <div className="method-sticky" data-reveal>
          <p className="eyebrow">{copy.methodEyebrow}</p>
          <SplitText as="h2" id="method-title">{copy.methodTitle}</SplitText>
          <p>{copy.methodDescription}</p>
          <a className="button button-primary" href={contact.phoneHref}>
            <Phone size={18} aria-hidden="true" />
            Conversar sobre atendimento
          </a>
        </div>

        <div className="method-steps" data-stagger>
          {methodSteps.map((step, index) => {
            const Icon = stepIcons[index] ?? HeartHandshake;
            return (
              <article className="method-step" key={step.title}>
                <span className="method-step-icon"><Icon size={36} strokeWidth={1.55} aria-hidden="true" /></span>
                <div>
                  <SplitText as="h3">{step.title}</SplitText>
                  <p>{step.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="section-container expectations-wrap" data-reveal>
        <div className="expectations-heading">
          <p className="eyebrow">Informações importantes</p>
          <SplitText as="h3">Atendimento com clareza e responsabilidade.</SplitText>
        </div>
        <div className="expectations-grid" data-stagger>
          {expectations.map((item, index) => (
            <div className="expectation-item" key={item}>
              {index % 2 === 0 ? <HeartHandshake size={25} aria-hidden="true" /> : <ClipboardCheck size={25} aria-hidden="true" />}
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
