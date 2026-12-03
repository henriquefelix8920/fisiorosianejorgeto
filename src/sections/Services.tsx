import { Activity, ArrowRight, Phone, Sparkles } from "lucide-react";
import { SplitText } from "@/components/SplitText";
import { TiltCard } from "@/components/TiltCard";
import { LazyBackgroundVideo } from "@/components/LazyBackgroundVideo";
import { contact, copy, services } from "@/data/content";

const serviceIcons = [Activity, Sparkles];

export function Services({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="atuacao" className="services-section section-panel panel-depth" data-panel="depth" aria-labelledby="services-title">
      <LazyBackgroundVideo
        className="services-background-video"
        src="/HappyHorse%201.1_1796226040334.mp4?v=20261203"
        reducedMotion={reducedMotion}
        loadWhenVisible
      />
      <div className="services-background-overlay" aria-hidden="true" />
      <div className="section-container services-content">
        <div className="services-heading" data-reveal>
          <div>
            <p className="eyebrow">{copy.servicesEyebrow}</p>
            <SplitText as="h2" id="services-title">{copy.servicesTitle}</SplitText>
          </div>
          <p>{copy.servicesDescription}</p>
        </div>

        <div className="services-grid services-grid-two" data-stagger>
          {services.map((service, index) => {
            const Icon = serviceIcons[index] ?? Activity;
            return (
              <TiltCard key={service.title} className={`service-card service-card-${index + 1}`} intensity={5}>
                <div className="service-card-top">
                  <span className="service-icon"><Icon size={49} strokeWidth={1.45} aria-hidden="true" /></span>
                </div>
                <SplitText as="h3">{service.title}</SplitText>
                <p>{service.description}</p>
                <div className="service-result">
                  <strong>{copy.serviceInfoTitle}</strong>
                  <span>{service.result}</span>
                </div>
                <a className="gold-action-button service-card-cta" href={contact.phoneHref}>
                  <span>{copy.serviceCta}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </TiltCard>
            );
          })}
        </div>

        <div className="services-note" data-reveal>
          <Phone size={21} aria-hidden="true" />
          <p>{copy.servicesDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}
