import { SplitText } from "@/components/SplitText";
import { Ear, ClipboardCheck, HeartHandshake } from "lucide-react";
import { aboutPrinciples, copy } from "@/data/content";

const principleIcons = [Ear, ClipboardCheck, HeartHandshake];

export function About() {
  return (
    <section id="sobre" className="about-section section-panel panel-drop" data-panel="drop" aria-labelledby="about-title">
      <div className="section-container about-layout">
        <div className="about-story" data-reveal>
          <p className="eyebrow light">{copy.aboutEyebrow}</p>
          <SplitText as="h2" id="about-title">{copy.aboutTitle}</SplitText>
          <p className="about-lead">{copy.aboutLead}</p>
          <p>{copy.aboutBody}</p>
        </div>

        <div className="about-visual" data-stagger>
          <div className="about-orbital-card">
            <span className="orbit-ring ring-one" />
            <span className="orbit-ring ring-two" />
            <img
              className="about-portrait"
              src="/rosiane-portrait-900.webp"
              srcSet="/rosiane-portrait-540.webp 540w, /rosiane-portrait-900.webp 900w"
              sizes="(max-width: 520px) 260px, (max-width: 1100px) 28vw, 290px"
              width="900"
              height="900"
              alt="Rosiane Jorgeto"
              loading="lazy"
              decoding="async"
            />
            <div className="about-orbital-copy">
              <strong>Rosiane Jorgeto</strong>
          ¶»§q«^