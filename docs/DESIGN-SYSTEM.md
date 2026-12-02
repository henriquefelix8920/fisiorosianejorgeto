# Design system — Rosiane Jorgeto

## Base de referência

A estrutura de interface e a linguagem visual foram adaptadas do repositório privado `henriquefelix8920/fisioterapeuta`. A adaptação preserva os padrões de layout, seções e componentes da referência, mas mantém o conteúdo, a profissional, os serviços e os dados comerciais do projeto Rosiane Jorgeto.

## Paleta

| Papel | HEX | Função |
|---|---|---|
| Dominante | `#F3F0E8` | Fundo claro e superfícies principais |
| Secundária | `#174B46` | Estrutura, cabeçalho, painéis escuros e títulos |
| Destaque | `#D47B5F` | CTAs, detalhes, ícones de ênfase e estados ativos |

Tons auxiliares são derivados dessas cores: creme claro, verde suave, verde profundo e terracota claro. A paleta continua provisória até confirmação da responsável.

## Tipografia

- Sora: títulos do hero e chamadas de alto impacto.
- Cormorant Garamond: títulos editoriais e títulos de cards.
- DM Sans: corpo, navegação e interface.
- Fontes carregadas do Google Fonts como na referência.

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
