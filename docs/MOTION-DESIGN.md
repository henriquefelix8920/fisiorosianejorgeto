# Motion design — storyboard e implementação

## Conceito

**Ritmo, mobilidade e profundidade serena.** O movimento comunica continuidade e cuidado sem transformar a página em slideshow, limitar o scroll nativo ou competir com a leitura. A cena central é uma composição abstrata de arcos e linhas, não uma representação anatômica ou fotografia real.

## Motor principal

- CSS e APIs nativas do navegador.
- `IntersectionObserver` para revelações de entrada.
- `requestAnimationFrame` com listener de scroll passivo para os estados sincronizados à rolagem.
- CSS transforms e custom properties para a transformação integral dos painéis.
- Nenhuma biblioteca externa, runtime 3D, canvas ou WebGL.

## Storyboard por seção

| Ordem | Seção | Transição do painel | Movimento interno |
|---|---|---|---|
| 1 | Hero | **A — aproximação do fundo** | Entrada coreografada do texto e arte; órbita com rotação vinculada ao scroll; flutuação ambiental discreta |
| 2 | O cuidado | **B — descida de cima para baixo** | Reveal do texto e deslocamento parallax do selo |
| 3 | Atuação | **A — aproximação do fundo** | Entrada dos cartões em sequência e microinteração hover |
| 4 | Como funciona | **B — descida de cima para baixo** | Introdução sticky no desktop; etapas reveladas durante a leitura; órbita decorativa com parallax |
| 5 | Dúvidas | **A — aproximação do fundo** | Perguntas expansíveis por controle nativo; reveal progressivo |
| 6 | Localização | **B — descida de cima para baixo** | Painel conceitual de localização com parallax leve |
| 7 | Contato | **A — aproximação do fundo** | CTA entra após o painel; grafismo orbital decorativo |

## Transições completas de seção — regra 4.0

O atributo `data-panel` identifica o tipo da cena. O script calcula o centro estrutural do painel em relação ao centro da viewport e interpola suas propriedades com base na distância, sem alterar a altura nem o fluxo de layout.

- **Movimento A — `data-panel="approach"`:** escala de aproximadamente 0,88 a 1; profundidade de -150 px a 0; inclinação X suave até 5°; opacidade aproximada de 0,82 a 1.
- **Movimento B — `data-panel="drop"`:** deslocamento Y de cerca de -78 px a 0; profundidade de -70 px a 0; escala de 0,94 a 1; inclinação X suave até -3,5°; opacidade aproximada de 0,86 a 1.
- A alternância é A/B/A/B/A/B/A nas sete seções principais.
- O transform e a opacidade são aplicados ao elemento raiz `.panel`, que contém o fundo e todo o conteúdo da seção.
- O valor é recalculado em rolagem descendente e ascendente e ao redimensionar.
- O cabeçalho permanece em uma camada superior, com z-index próprio.
- Não há scroll-jacking, scroll-snap obrigatório ou captura de gestos.

## Scroll-triggered

Elementos com `data-reveal` são observados por `IntersectionObserver`. A entrada combina opacidade e deslocamento vertical curto. O conteúdo permanece visível por padrão se o JavaScript não executar; a classe de estado de motion só é aplicada quando o script inicia.

## Scroll-linked / scrub

1. **Painéis inteiros:** escala, posição, profundidade, inclinação e opacidade interpolam continuamente com a posição de cada seção no viewport.
2. **Formas de apoio:** elementos `data-parallax` recebem deslocamento vertical proporcional à posição relativa da viewport.
3. **Órbita do hero:** o elemento `data-orbit` recebe rotação progressiva ligada ao scroll.

## Sticky / pinned

A introdução da seção “Como funciona” usa `position: sticky` em desktop enquanto a lista de etapas percorre a coluna ao lado. É uma cena sticky simples, não um pin que captura ou substitui a rolagem. Em mobile ela volta ao fluxo normal.

## 2.5D

A ilustração abstrata do hero combina camadas orbitais, linha vetorial SVG, superfície translúcida, perspectiva e rotações CSS em diferentes planos. É **profundidade 2.5D/CSS**, não um modelo 3D real ou uma cena WebGL.

## Microinterações

- Links e botões: mudança de cor e deslocamento curto em hover.
- Cards: elevação discreta.
- Menu mobile: estado expandido acessível, fecha após navegação e com Escape.
- FAQ: interação nativa de teclado e toque com `details/summary`.

## Adaptação e fallback

- Desktop: amplitudes integrais descritas acima.
- Mobile: transformações de painel reduzidas; sem profundidade Z ou inclinação, deslocamentos curtos e sem sticky.
- `prefers-reduced-motion: reduce`: sem scrub, parallax, rotação ambiental ou reveal ocultando conteúdo; painéis permanecem estáticos.
- Falha de JavaScript: conteúdo integralmente visível, navegação por âncoras e FAQ nativo continuam disponíveis.
- Falha de WebGL: não se aplica; não existe WebGL no projeto.
- Economia de dados: não há imagens ou vídeos externos para descarregar.

## Validação

A implementação foi revisada estaticamente. Não havia navegador automatizado ou ambiente de preview associado à execução para validar visualmente a transição ao rolar devagar/rápido, reverter, pausar no meio ou medir o comportamento em viewports reais. Esses testes estão marcados como não executados no relatório de auditoria.


## Atualização de ícones

A ilustração humana vetorial foi substituída por recortes fotográficos de equipamentos de fisioterapia provenientes da imagem 1 selecionada pelo usuário. Os ícones usam uma sprite AVIF de 24 objetos em fundo transparente e preservam os efeitos de profundidade do hero e o parallax do bloco de cuidado.
