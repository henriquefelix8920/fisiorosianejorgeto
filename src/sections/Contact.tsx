import { SplitText } from "@/components/SplitText";
import { ArrowUpRight, Instagram, MapPin, Phone, Route } from "lucide-react";
import { contact, copy } from "@/data/content";

export function Contact() {
  return (
    <section id="localizacao" className="contact-section section-panel panel-depth" data-panel="depth" aria-labelledby="location-title">
      <div className="contact-glow" aria-hidden="true" />
      <div className="section-container contact-layout">
        <div className="contact-copy" data-reveal>
          <p className="eyebrow light">{copy.locationEyebrow}</p>
          <SplitText as="h2" id="location-title">{copy.locationTitle}</SplitText>
          <p>{copy.locationDescription}</p>
          <div className="address-block">
            <span className="address-kicker">{copy.addressKicker}</span>
            <strong>{contact.address}</strong>
            <span>{contact.addressLine}</span>
          </div>
          <a className="button button-sun button-large contact-whatsapp-button" href={contact.phoneHref}>
            <Phone size={18} aria-hidden="true" />
            <span>{copy.contactPhoneCta} {contact.phoneDisplay}</span>
          </a>
          <span className="contact-response">{copy.contactResponse}</span>
        </div>

        <div className="contact-cards" data-stagger>
          <a className="contact-card" href={contact.addressHref} target="_blank" rel="noreferrer">
            <MapPin size={22} aria-hidden="true" />
            <div><strong>Endereço e rota</strong><span>{contact.address}<br />{contact.addressLine}</span></div>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>

          <a className="contact-card" href={contact.phoneHref}>
            <Phone size={22} aria-hidden="true" />
            <div><strong>Telefone</strong><span>{contact.phoneDisplay}</span></div>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>

          <a className="contact-card" href={contact.instagramHref} target="_blank" rel="noreferrer">
            <Instagram size={22} aria-hidden="true" />
            <div><strong>Instagram</strong><span>{contact.instagramDisplay}</span></div>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>

          <a className="contact-card is-static" href={contact.addressHref} target="_blank" rel="noreferrer">
            <Route size={23} aria-hidden="true" />
            <div><strong>Ver rota no Google Maps</strong><span>Planeje sua chegada ao consultório em Veleiros.</span></div>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div id="contato" className="contact-bottom-cta" data-reveal>
        <div>
          <p className="eyebrow light">{copy.contactEyebrow}</p>
          <SplitText as="h3">{copy.contactTitle}</SplitText>
          <p>{copy.contactDescription}</p>
        </div>
        <a className="button button-primary" href={contact.phoneHref}>
          <Phone size={18} aria-hidden="true" />
          Ligar para conversar
        </a>
      </div>
    </section>
  );
}
