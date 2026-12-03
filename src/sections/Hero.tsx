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
            <a className="button button-primary" hre¶»§q«^