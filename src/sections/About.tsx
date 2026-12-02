import { SplitText } from "@/components/SplitText";
import { Ear, ClipboardCheck, HeartHandshake } from "lucide-react";
import { copy } from "@/data/content";

const principles = [
  { icon: Ear, title: "Escuta", text: "Um atendimento atento à sua história." },
  { icon: ClipboardCheck, title: "Avaliação", text: "Às suas necessidades e ao que você deseja recuperar no dia a dia." },
  { icon: HeartHandshake, title: "Acompanhamento", text: "Conversar sobre suas prioridades e definir os próximos passos do acompanhamento." },
];

export function About() {
  return (
    <section id="sobre" className="about-section section-panel panel-drop" data-panel="drop" aria-labelledby="about-title">
      <div className="section-container about-layout">
        <div className="about-story" data-reveal>
          <p className="eyebrow light">Um olhar individual</p>
          <SplitText as="h2" id="about-title">Cuidar é entender cada história.</SplitText>
          <p className="about-lead">{copy.careLead}</p>
          <p>{copy.careBody}</p>
        </div>

        <div className="about-visual" data-stagger>
          <div className="about-orbital-card">
            <span className="orbit-ring ring-one" />
            <span className="orbit-ring ring-two" />
            <div className="about-initials" aria-hidden="true">RJ</div>
            <div className="about-orbital-copy">
              <strong>Rosiane Jorgeto</strong>
              <span>Fisioterapia · Acupuntura</span>
            </div>
          </div>

          <div className="credential-list">
            {principles.map(({ icon: Icon, title, text }) => (
              <article className="credential-card" key={title}>
                <span className="credential-icon"><Icon size={30} strokeWidth={1.6} aria-hidden="true" /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
