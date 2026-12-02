# Design system

## Conceito

**Movimento com presença:** uma linguagem editorial, humana e tranquila, com bastante espaço negativo, contrastes de escala e grafismos lineares que sugerem mobilidade sem representar uma pessoa real ou uma cena clínica fictícia.

A interface prioriza clareza, segurança de leitura e contato direto. Não há fotografia de banco, retrato gerado ou material visual atribuído à profissional sem autorização.

## Paleta principal 60 / 30 / 10

A paleta foi criada como **hipótese provisória**, pois o briefing não trouxe os três HEX internos solicitados no método.

| Papel | HEX | Aplicação aproximada |
|---|---|---|
| Dominante — 60% | `#F3F0E8` | fundos principais, áreas de leitura e superfícies claras |
| Secundária — 30% | `#174B46` | cabeçalho, painéis escuros, títulos e estrutura |
| Destaque — 10% | `#D47B5F` | CTA prioritário, detalhes, marcadores e ênfases |

Não foi criada uma quarta cor de identidade. Tons translúcidos e gradientes são derivados dessas três cores. Neutros funcionais pontuais (`#1D302D`, `#62706A`, `#FBFAF6` e branco) são usados apenas para legibilidade, texto auxiliar e superfície, sem função de cor de marca.

**Importante:** confirmar a paleta com a responsável antes de considerar a identidade visual definitiva.

## Tipografia

- **Títulos:** Georgia / Times New Roman, pilha serifada nativa do sistema.
- **Corpo e interface:** system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif.
- **Origem:** fontes locais/nativas; nenhum arquivo tipográfico externo, serviço de fontes ou CDN.
- **Escala:** títulos fluidos com `clamp()`; corpo entre 13–19 px conforme hierarquia e contexto.
- **Relação de escala:** referência seletiva à proporção áurea (φ ≈ 1,618), adaptada à legibilidade e às larguras reais do conteúdo.

## Layout e espaçamento

- Largura máxima de conteúdo: 1180 px; cabeçalho até 1380 px.
- Margens laterais fluidas: `clamp(22px, 5.5vw, 88px)`.
- Seções com ritmo vertical amplo: aproximadamente 88–156 px.
- Grid principal: duas colunas em hero, serviços, jornada e localização; uma coluna em mobile.
- Cards com bordas finas, superfícies sólidas e profundidade discreta.
- Escala de espaços recorrentes: 8 / 12 / 18 / 24 / 32 / 48 / 64 px, com adaptações responsivas.

## Componentes próprios

- Cabeçalho com navegação e menu mobile acessível.
- Hero com ilustração vetorial abstrata original.
- Cartões de modalidades.
- Etapas da jornada de atendimento.
- FAQ nativo com `details/summary`.
- Painel conceitual de localização e links diretos para o mapa.
- CTA telefônico e rodapé.

Todos são implementados com HTML, CSS e SVG nativos, sem kit de UI ou biblioteca independente de ícones.

## Fundos e profundidade

- Superfícies planas alternadas entre dominante e secundária.
- Gradientes CSS discretos feitos apenas com a paleta.
- Formas orbitais, arcos e linhas em SVG/CSS como composição nativa.
- Perspectiva e planos 2.5D construídos com `perspective`, `transform-style`, `translate3d`, `rotateX` e `scale`.
- Sem texturas, imagens de fundo, partículas de terceiros ou vídeos externos.

## Breakpoints

- Até 420 px: composição compacta e CTA/links em fluxo vertical.
- Até 760 px: navegação colapsável, grid em uma coluna, motion simplificado.
- Até 980 px: redução das colunas e das dimensões de elementos decorativos.
- Acima de 980 px: composição desktop integral.

## Interações e acessibilidade

- Foco visível em links, botões e resumo de FAQ.
- Contrastes e cores testados por revisão estática; não há medição automatizada de WCAG nesta entrega.
- Menu mobile comunica estado com `aria-expanded` e fecha ao navegar ou pressionar Escape.
- Informações não dependem de hover.
- `prefers-reduced-motion: reduce` elimina transformações contínuas e mantém conteúdo visível.
- CTAs têm destino telefônico ou URL real; não existem botões sem ação.


## Ícones de equipamentos

Os ícones foram refeitos como 24 pictogramas SVG 2D originais. A linguagem visual usa traço consistente e preenchimentos chapados dentro da paleta da marca. Não há sombras, gradientes, perspectiva, filtros, fotos ou biblioteca de ícones de terceiros. Os símbolos são escaláveis sem perda de nitidez.
