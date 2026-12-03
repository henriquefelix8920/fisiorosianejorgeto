import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSiteAnimations } from "@/hooks/useSiteAnimations";
import { Header } from "@/sections/Header";
import { Hero } from "@/sections/Hero";
import { PainSection } from "@/sections/PainSection";
import { Services } from "@/sections/Services";
import { About } from "@/sections/About";
import { Method } from "@/sections/Method";
import { Faq } from "@/sections/Faq";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

export default function Home() {
  const prefersReducedMotion = usePrefersReducedMotion();
  useSiteAnimations();

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero reducedMotion={prefersReducedMotion} />
        <PainSection />
        <Services reducedMotion={prefersReducedMotion} />
        <About />
        <Method />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
