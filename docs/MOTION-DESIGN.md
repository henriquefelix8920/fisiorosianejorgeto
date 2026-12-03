# Motion design — Rosiane Jorgeto

## Arquitetura

O movimento do site usa CSS e a API nativa `IntersectionObserver`, sem bibliotecas de animação carregadas em tempo de execução.

- `data-title-reveal`: entradas curtas de títulos com variações de subida, deslize lateral ou escala.
- `data-reveal`: entrada discreta de conteúdo ao entrar na área visível.
- `data-stagger`: entrada sequenciada dos elementos filhos, com atrasos calculados no navegador.
- `prefers-reduced-motion`: mantém o conteúdo visível e desliga as transições para quem prefere movimento reduzido.
- Vídeo do Hero: camada absoluta no início da seção, atrás do título e dos cards em telas móveis.

## Referências visuais

O CodePen Trending é uma vitrine de experiências da comunidade, não uma biblioteca de efeitos pronta para importar. A implementação aproveita ideias de animações CSS escalonadas e transições tipográficas encontradas em exemplos da comunidade, reescritas com CSS padrão e sem dependência adicional. Recursos experimentais como `sibling-index()` não são necessários para a sequência dos cards.

## Desempenho e acessibilidade

- Títulos são renderizados como texto normal: não são divididos em palavras nem recebem filtros de desfoque.
- As entradas usam principalmente `opacity` e `transform`, com duração curta.
- Não há timelines, efeitos de profundidade vinculados à rolagem ou loops de animação nos cards do Hero.
- Os CTAs não usam mais animações infinitas de brilho e flutuação.
- O conteúdo continua legível caso `IntersectionObserver` não esteja disponível.
- Em `prefers-reduced-motion: reduce`, os elementos aparecem sem transições.
- A rolagem nativa permanece sob controle do navegador.
