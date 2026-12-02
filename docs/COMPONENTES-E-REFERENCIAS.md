# Componentes e referências

## Repositório visual de referência

- Repositório: `henriquefelix8920/fisioterapeuta`.
- Branch: `main`.
- Arquitetura observada: React + TypeScript + Vite.
- Componentes e padrões reutilizados/adaptados: Header, Hero, PainSection, Services, About, Method, Faq, Contact, Footer, AmbientScene, BlurText, SplitText, TiltCard e hooks de motion.
- CSS principal: `src/index.css` da referência, adaptado para a paleta da Rosiane.

## Componentes deste projeto

| Caminho | Responsabilidade |
|---|---|
| `src/components/Logo.tsx` | Marca tipográfica Rosiane Jorgeto |
| `src/components/AmbientScene.tsx` | Cena 3D do hero com fallback |
| `src/components/BlurText.tsx` | Animação palavra a palavra do H1 |
| `src/components/SplitText.tsx` | Revelação de títulos de seção |
| `src/components/TiltCard.tsx` | Inclinação sutil de cards no desktop |
| `src/hooks/usePrefersReducedMotion.ts` | Preferência de movimento reduzido |
| `src/hooks/useSiteAnimations.ts` | GSAP, ScrollTrigger, reveals e profundidade |
| `src/data/content.ts` | Copy, navegação e dados comerciais da Rosiane |
| `src/sections/` | Componentes das seções institucionais |

## Ícones

Lucide React é usado para ícones lineares de interface. Não foi copiada a sprite fotográfica/sombreada do projeto de referência; também não é utilizada a sprite anterior do site Rosiane.

## Procedência do conteúdo

Nomes, textos, modalidade de atendimento, telefone, Instagram e endereço são mantidos do site atual da Rosiane. Dados da fisioterapeuta fictícia do projeto de referência, como formação, CREFITO, horários, sessões, atendimento domiciliar, e-mail e depoimentos, não foram importados.
