# Componentes e referências

## Regra de procedência

A construção usa composição nativa HTML, CSS, JavaScript e SVG, prevista como alternativa de adaptação no Prompt Mestre quando componentes externos não são adequados à stack e ao conteúdo. Não foram adicionados pacotes de UI, ícones, fontes, backgrounds, bancos de imagem ou embeds de assets.

## Catálogo autorizado consultado

| Fonte | URL | Consulta / decisão |
|---|---|---|
| 21st.dev | https://21st.dev/ | Catálogo consultado para padrões de hero e componentes. Não foi instalado componente: as opções localizadas são implementações React/Tailwind e adicionariam dependências desnecessárias a um site estático. |
| 21st.dev — hero com cards | https://dev.21st.dev/%40scrollxui/components/hero-with-cards | Referência consultada, não utilizada. Depende de React/Tailwind e motion; o padrão de cards fotográficos não é adequado sem fotos autorizadas da profissional. |
| Aceternity UI — explore | https://ui.aceternity.com/explore | Catálogo consultado para hero, seção de recursos, FAQ, fundos e CTA. Nenhum componente ou asset foi copiado/instalado. |
| React Bits — catálogo gratuito | https://reactbits.dev/get-started/index | Catálogo consultado para reveal e motion. Não foi instalado componente; as revelações simples e o scrub de seção foram implementados com APIs nativas, mantendo o site sem dependências. |
| GSAP / ScrollTrigger | https://gsap.com/docs/v3/Plugins/ScrollTrigger/ | Não utilizado. As transições de seção são feitas por JavaScript nativo com requestAnimationFrame, reduzindo o peso da primeira entrega. |
| WCAG 2.2 | https://www.w3.org/TR/WCAG22/ | Referência técnica para foco, semântica e movimento reduzido. |

As páginas acima foram consultadas em 2 de dezembro de 2026. Os itens estão identificados como referência/padrão consultado; nenhum deles é declarado como componente instalado.

## Inventário de implementação

| Página / elemento | Origem | Implementação | Dependências / licença |
|---|---|---|---|
| Cabeçalho e navegação | Composição nativa de adaptação | HTML semântico + CSS + JavaScript | Sem dependência externa |
| Hero | Composição nativa de adaptação | Tipografia do sistema, formas CSS e SVG autoral | Sem dependência externa |
| Marca tipográfica “RJ” | Composição tipográfica provisória | Texto e monograma vetorial original | Não substitui logotipo oficial |
| Cards de fisioterapia e acupuntura | Composição nativa de adaptação | HTML + CSS | Sem dependência externa |
| Etapas da jornada | Composição nativa de adaptação | Grid e linhas CSS | Sem dependência externa |
| FAQ | Elemento nativo do navegador | `details/summary` + CSS | Sem dependência externa |
| Localização | Composição nativa conceitual | SVG/CSS; link para Google Maps fornecido | Não é mapa incorporado |
| Ícone/fav icon | SVG autoral simples | `favicon.svg` | Sem pacote de ícones |
| Transição A/B de painéis | Composição nativa de adaptação | CSS 3D + requestAnimationFrame | Sem dependência externa |
| Scroll reveals | Composição nativa de adaptação | IntersectionObserver | API do navegador |
| Parallax e órbita | Composição nativa de adaptação | CSS custom properties + requestAnimationFrame | API do navegador |
| Fontes | Pilhas nativas | Georgia / system-ui | Sem download / CDN |
| Fundos | Paleta do projeto | CSS sólido e gradientes derivados | Sem textura ou asset externo |

## Assets do cliente

- Instagram fornecido: https://www.instagram.com/fisio.rosianejorgeto/
- Google Maps fornecido: ficha Dra. Rosiane Jorgeto.
- Não foram baixadas ou republicadas fotografias do Instagram porque o perfil não foi acessível nesta execução e não havia arquivos de imagem anexados com autorização explícita de publicação.
- Nenhum retrato, ambiente clínico, equipe ou paciente foi gerado ou simulado.

## Dependências

Nenhuma dependência externa. Não há `package.json`, import de biblioteca visual, `@font-face`, iframe, widget externo ou script remoto.


## Atualização de ícones — pictogramas vetoriais originais

- **Origem:** desenhados como SVG próprio para esta versão, após rejeição da sprite fotográfica anterior pelo usuário.
- **Tratamento visual:** 24 pictogramas 2D de formas planas, traço consistente, sem sombras, sem gradientes, sem brilho, sem perspectiva e sem rasterização.
- **Paleta:** cores principais do site (`#174B46`, `#D47B5F`, `#F3F0E8`).
- **Arquivo:** `assets/physio-icons.svg`, com símbolos reutilizáveis e prancha visual 6 × 4.
- **Uso:** hero, serviços, etapas, controle do FAQ e marcador de localização.
- **CSS:** `physio-icons.css`, dimensões vetoriais e regras responsivas.
- **Dependências:** nenhuma biblioteca ou fonte de ícones externa.
