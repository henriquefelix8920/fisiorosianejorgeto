import { Ear, ClipboardCheck, HeartHandshake, ArrowRight } from "lucide-react";
import { SplitText } from "@/components/SplitText";
import { contact, copy, carePoints } from "@/data/content";

const pointIcons = [Ear, ClipboardCheck, HeartHandshake];

export function PainSection() {
  return (
    <section id="cuidado" className="pain-section section-panel panel-drop" data-panel="drop" aria-labelledby="care-title">
      <div className="pain-ribbon" aria-hidden="true" />
      <div className="section-container pain-layout">
        <div className="section-intro" data-reveal>
          <p className="eyebrow">{copy.careEyebrow}</p>
          <SplitText as="h2" id="care-title">{copy.careTitle}</SplitText>
          <p className="care-lead">{copy.careLead}</p>
          <p>{copy.careBody}</p>
          <a className="text-link gold-action-button pain-complaint-button" href={contact.phoneHref}>
            <span>Conversar sobre atendimento</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="pain-quotes" data-stagger>
          {carePoints.map((point, index) => {
            const Icon = pointIcons[index] ?? HeartHandshake;
            return (
              <article className="pain-quote" key={point.title}>
                <div className="pain-quote-heading">
                  <Icon className="care-point-icon" size={48} strokeWidth={1.55} aria-hidden="true" />
                  <h3>{point.title}</h3>
                </div>
                <p>{point.text}</p>
              </article>
            );
          })}
        </div>
      </div>

      <div className="pain-mini-cta" data-reveal>
        <HeartHandshake size={25} aria-hidden="true" />
        <p>{copy.careLead}</p>
        <a href={contact.phoneHref}>Entre em contato</a>
      </div>
    </section>
  );
}
