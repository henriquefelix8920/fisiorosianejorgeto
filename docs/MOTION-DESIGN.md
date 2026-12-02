# Motion design — Rosiane Jorgeto

## Arquitetura

A implementação de animações foi adaptada da base de referência `henriquefelix8920/fisioterapeuta`:
- GSAP para timelines e animações de entrada.
- ScrollTrigger para scrub, profundidade de painéis, reveals e elementos sticky/parallax.
- SplitText para animação por palavras em títulos.
- Three.js para a cena ambiente 3D do hero.
- CSS para hover, microinterações, fallback ambiental e breakpoints.

## Sequência de seções

1. Hero — entrada do cabeçalho, texto, cards e cena 3D.
2. O cuidado — painel em transição descendente, cards em sequência.
3. Atuação — painel de profundidade, cards inclináveis no desktop.
4. Sobre — painel descendente, órbitas e princípios do cuidado.
5. Como funciona — painel de profundidade, sticky de introdução e cards de etapa.
6. Dúvidas — painel descendente, perguntas nativas expansíveis.
7. Localização/contato — painel de profundidade, cards de contato e CTA.

## Comportamentos

- `data-panel="depth"`: aproximação de painel via translateZ / scale / rotateX.
- `data-panel="drop"`: descida do painel em direção à posição final.
- `data-reveal`: entrada por opacidade e deslocamento vertical.
- `data-stagger`: entrada sequenciada dos filhos.
- `data-float-speed`: parallax leve dos cards do hero em desktop.
- `AmbientScene`: objeto central, órbitas e partículas reagem lentamente ao tempo e ao ponteiro.

## Fallbacks e segurança

- Three.js desativa a cena se WebGL não estiver disponível.
- O hero possui fallback ambiental via CSS.
- Em `prefers-reduced-motion: reduce`, as animações GSAP são desativadas e as transições CSS são reduzidas.
- Menu mobile fecha ao navegar ou pressionar Escape e devolve foco ao botão.
- Não há scroll-jacking: a rolagem nativa permanece sob controle do navegador.
