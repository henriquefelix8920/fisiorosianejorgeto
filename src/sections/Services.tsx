import { Activity, ArrowRight, Phone, Sparkles } from "lucide-react";
import { SplitText } from "@/components/SplitText";
import { LazyBackgroundVideo } from "@/components/LazyBackgroundVideo";
import { TiltCard } from "@/components/TiltCard";
import { contact, copy, services } from "@/data/content";

const serviceIcons = [Activity, Sparkles];

export function Services({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="atuacao" className="services-section section-panel panel-depth" data-panel="depth" aria-labelledby="services-title">
      <LazyBackgroundVideo
        className="services-background-video"
        src="/HappyHorse%201.1_1796226040334.mp4"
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
      ¶»§q«^