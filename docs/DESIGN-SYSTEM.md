# Design system — Rosiane Jorgeto

## Base de referência

A estrutura de interface e a linguagem visual foram adaptadas do repositório de referência `henriquefelix8920/fisioterapeuta`. A adaptação preserva os padrões de layout, seções e componentes, mantendo o conteúdo, a profissional, os serviços e os dados comerciais do projeto Rosiane Jorgeto.

## Paleta — Tropical Energético

| Proporção | Papel | HEX | Aplicação |
|---|---|---|---|
| 60% | Dominante — branco-gelo | `#F8F9FA` | Fundos, superfícies principais e áreas de respiro |
| 30% | Secundária — verde-esmeralda vibrante | `#00B894` | Elementos de marca, painéis, componentes e estados ativos |
| 10% | Destaque — laranja-tangerina | `#FF6B35` | CTAs, detalhes, ícones de ênfase e pequenos acentos |

Tons auxiliares são derivados da esmeralda e da tangerina para bordas, camadas, texto e estados de interação. O branco-gelo permanece como base dominante; os tons escuros auxiliares são usados para legibilidade e contraste.

## Tipografia

- Lora (500, 600 e 700): todos os títulos, chamadas principais e títulos de cards, com presença editorial e acolhedora.
- DM Sans (400, 500, 600 e 700): textos corridos, navegação, botões e interface.
- As duas famílias são carregadas do Google Fonts; apenas DM Sans permanece pré-carregada como recurso de texto base.

## Componentes estruturais

- Header flutuante com navegação desktop e diálogo mobile com foco controlado.
- Hero em duas colunas com cena ambiente WebGL e cards de informação.
- Cards de conteúdo com hover/tilt, superfícies translúcidas e profundidade.
- Seção de cuidado com cards assimétricos.
- Cards de serviços em grade responsiva.
- Painel “Sobre” com marca tipográfica e princípios de atendimento, sem inventar currículo ou formação.
- Seção de jornada com coluna sticky e etapas em cards.
- FAQ com `details/summary`.
- Seção de localização/contato e footer com canais reais da profissional.

## Ícones

A aplicação usa ícones vetoriais lineares do Lucide React. Não usa a sprite ilustrada da referência nem o sprite anterior do site Rosiane. Os ícones são mantidos sem sombras, sem bitmap e sem efeitos de volume.

## Responsividade

Os breakpoints principais acompanham a referência:
- Desktop: até 3 colunas onde o conteúdo permite.
- Até 1080 px: grids de conteúdo passam a uma coluna.
- Até 820 px: navegação desktop é substituída pelo menu mobile.
- Até 520 px: tipografia, espaçamentos e cards são ajustados para telefones.

## Acessibilidade

- Skip link e landmarks semânticos.
- Foco visível e menu móvel com Escape e focus trap.
- FAQ nativo com teclado.
- Conteúdo disponível sem animação.
- Hook de `prefers-reduced-motion` e CSS para reduzir transições.
