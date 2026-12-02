import { ArrowUp, Instagram, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { contact, navItems, copy } from "@/data/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>Fisioterapia e acupuntura com cuidado individualizado em Veleiros, Zona Sul de São Paulo.</p>
          <span>Rosiane Jorgeto</span>
        </div>

        <nav className="footer-nav" aria-label="Navegação do rodapé">
          <strong>Navegação</strong>
          {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>

        <div className="footer-contact">
          <strong>Contato</strong>
          <a href={contact.phoneHref}><Phone size={17} aria-hidden="true" />{contact.phoneDisplay}</a>
          <a href={contact.instagramHref} target="_blank" rel="noreferrer"><Instagram size={17} aria-hidden="true" />{contact.instagramDisplay}</a>
          <a href={contact.addressHref} target="_blank" rel="noreferrer"><MapPin size={17} aria-hidden="true" />{contact.address}</a>
          <span>{contact.addressLine}</span>
        </div>
      </div>

      <div className="section-container footer-bottom">
        <span>© {new Date().getFullYear()} Rosiane Jorgeto. Todos os direitos reservados.</span>
        <span>{copy.footerNote}</span>
        <a href="#inicio">Voltar ao topo <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
