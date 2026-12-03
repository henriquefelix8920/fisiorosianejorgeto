import { Activity, ArrowDown, HeartHandshake, MapPin, Phone, Sparkles } from "lucide-react";
import { BlurText } from "@/components/BlurText";
import { TiltCard } from "@/components/TiltCard";
import { LazyBackgroundVideo } from "@/components/LazyBackgroundVideo";
import { contact, copy, heroCards } from "@/data/content";

const cardIcons = [HeartHandshake, Activity, MapPin];

export function Hero({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="inicio" className="hero-section section-panel panel-depth" data-panel="depth" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-orb orb-a" />
        <span className="hero-orb orb-b" />
        <span className="hero-grid" />
      </div>

      <div className="section-container hero-grid-layout">
        <div className="hero-copy">
          <p className="eyebrow" data-hero-fade>
            <span className="hero-eyebrow-dot" />
            {copy.heroEyebrow}
          </p>

          <BlurText id="hero-title" className="hero-title" ariaLabel={copy.heroTitle}>
            <span className="hero-title-line">Fisioterapia e acupuntura.</span>
            <span className="hero-title-line hero-title-accent">Cuidado atento ao seu movimento.</span>
          </BlurText>

          <p className="hero-subtitle" data-hero-fade>{copy.heroSubtitle}</p>

          <div className="hero-actions" data-hero-fade>
            <a className="button button-primary" href={contact.phoneHref}>
              <Phone size={19} aria-hidden="true" />
              {copy.heroPrimaryCta}
            </a>
            <a className="button button-secondary" href="#atuacao">
              {copy.heroSecondaryCta}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-credentials" data-hero-fade>
            <span>Fisioterapia</span>
            <span>Acupuntura</span>
            <span>Veleiros · São Paulo</span>
          </div>
          <p className="hero-note">{copy.heroNote}</p>
        </div>

        <div className="hero-visual" data-hero-scene>
          <div className="hero-scene-frame">
            <div className="ambient-orbit-caption">{copy.heroVisualCaption}</div>
            <LazyBackgroundVideo
              className="hero-background-video"
              src="/HappyHorse%201.1_1795616853351.mp4?v=20261203"
              reducedMotion={reducedMotion}
            />
            <div className="floating-card-stack" aria-label="Informações sobre o atendimento">
              {heroCards.map((card, index) => {
                const Icon = cardIcons[index] ?? Sparkles;
                return (
                  <div className={`floating-card-position float-${index + 1}`} data-hero-card data-float-speed={1 + index * 0.22} key={card.title}>
                    <div className="floating-drift" style={{ animationDelay: `${index * 0.7}s` }}>
                      <TiltCard className={`hero-float-card float-${index + 1}`} intensity={6}>
                        <span className="hero-float-icon"><Icon size={27} strokeWidth={1.8} aria-hidden="true" /></span>
                        <div>
                          <strong>{card.title}</strong>
                          <p>{card.text}</p>
                        </div>
                      </TiltCard>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#cuidado" aria-label={copy.heroScrollCue}>
        <span>{copy.heroScrollCue}</span>
        <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
