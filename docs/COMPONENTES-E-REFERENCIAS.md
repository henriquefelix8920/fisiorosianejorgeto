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


## Atualização de ícones — imagem selecionada

- **Origem:** primeira imagem gerada nesta conversa e aprovada pelo usuário como “imagem 1”.
- **Processamento:** 24 equipamentos recortados, organizados em sprite de 6 colunas por 4 linhas com transparência; exportação AVIF otimizada em `assets/fisio-icons.avif`.
- **Uso:** hero (modelo de coluna), cards de fisioterapia (bola de exercício) e acupuntura (bolas de massagem), bloco de cuidado e ícones nas etapas de atendimento.
- **CSS:** `physio-icons.css`, com classes por equipamento e posições na sprite.
- **Origem/licença:** imagem original gerada sob solicitação do usuário nesta conversa; recortes e otimização são derivados dela.
- **Catálogo:** sprite própria do projeto a partir de imagem autorizada nesta conversa; sem ícones externos ou biblioteca de ícones.
