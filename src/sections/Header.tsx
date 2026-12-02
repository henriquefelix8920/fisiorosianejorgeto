import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { contact, copy, navItems } from "@/data/content";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) closeButtonRef.current?.focus();
    else if (wasOpenRef.current) menuButtonRef.current?.focus();
    wasOpenRef.current = menuOpen;

    const onKeyDown = (event: KeyboardEvent) => {
      if (!menuOpen) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const elements = mobileMenuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!elements?.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (!mobileMenuRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" data-site-header>
      <a className="brand" href="#inicio" aria-label="Ir para o início">
        <Logo />
      </a>

      <nav className="desktop-nav" aria-label="Navegação principal">
        {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>

      <a className="header-cta" href={contact.phoneHref}>
        <Phone size={17} aria-hidden="true" />
        <span>{copy.headerCta}</span>
      </a>

      <button
        ref={menuButtonRef}
        className="menu-button"
        type="button"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
        aria-controls="menu-mobile"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>

      <div
        ref={mobileMenuRef}
        className={menuOpen ? "mobile-menu is-open" : "mobile-menu"}
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
        aria-label="Menu de navegação"
        onClick={(event) => {
          if (event.target === event.currentTarget) setMenuOpen(false);
        }}
      >
        <div className="mobile-menu-panel">
          <div className="mobile-menu-top">
            <Logo compact />
            <button ref={closeButtonRef} type="button" className="menu-close" aria-label="Fechar menu" onClick={() => setMenuOpen(false)}>
              <X size={22} aria-hidden="true" />
              <span>Fechar</span>
            </button>
          </div>
          <nav aria-label="Navegação móvel">
            {navItems.map((item, index) => (
              <a key={item.href} href={item.href} style={{ transitionDelay: `${index * 35}ms` }} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="mobile-menu-cta" href={contact.phoneHref} onClick={() => setMenuOpen(false)}>
            <Phone size={19} aria-hidden="true" />
            Ligar para agendar
          </a>
        </div>
      </div>
    </header>
  );
}
