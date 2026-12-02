# Relatório de auditoria — primeira entrega

**Data:** 2 de dezembro de 2026  
**Repositório:** https://github.com/henriquefelix8920/fisiorosianejorgeto  
**Branch:** `main`

## Resultado por área

| Área | Estado | Evidência / limite |
|---|---|---|
| Repositório e gravação | **Aprovado** | Repositório confirmado, permissão de escrita confirmada e arquivos enviados à branch `main`. |
| Estrutura HTML | **Revisado estaticamente** | Documento em pt-BR, landmarks semânticos, um H1, hierarquia de seções e skip link. |
| Responsividade | **Não executado visualmente** | Breakpoints e grids responsivos foram definidos no CSS; não houve browser/Playwright para abrir os viewports de 360, 390, 768, 1024 e 1440 px. |
| Acessibilidade | **Revisado estaticamente** | Foco visível, labels/nomes acessíveis, menu com estado ARIA, FAQ nativo e fallback para movimento reduzido. Contrastes não foram medidos automaticamente. |
| SEO | **Revisado estaticamente** | Title, description, Open Graph, lang pt-BR, headings e LocalBusiness JSON-LD com dados conhecidos. Canonical e sitemap não foram adicionados porque não há domínio definitivo. |
| Performance | **Não medido** | Implementação sem bibliotecas, fontes, imagens ou embeds remotos. LCP/INP/CLS de campo não foram medidos. |
| Build | **Não aplicável** | Site estático HTML/CSS/JS, sem compilação ou dependências npm. |
| Typecheck / lint / testes unitários | **Não aplicável / não executado** | Não há TypeScript, pacote ou suíte de testes configurada. |
| Links e CTAs | **Revisado estaticamente** | Links de telefone, Instagram e Google Maps usam destinos fornecidos/consultados. Não houve clique em browser. |
| Motion e transições | **Revisado estaticamente** | Código implementa painéis A/B alternados no elemento raiz, scrub, reveals, parallax e sticky. Teste visual real não executado. |
| Reduced motion | **Revisado estaticamente** | Regra CSS e ramo JS mantêm painéis e conteúdo visíveis. Teste manual de sistema não executado. |
| 3D / 2.5D | **Revisado estaticamente** | Ilustração CSS/SVG com profundidade 2.5D; não há runtime WebGL a testar. |
| Procedência visual | **Aprovado por inspeção do código** | Sem fontes externas, bibliotecas de ícones, bancos de imagens, iframes, scripts remotos ou dependências visuais adicionais. |

## Itens implementados

- Página institucional única.
- Navegação desktop e menu mobile.
- Links telefônicos, mapa externo e Instagram.
- SEO básico e dados estruturados com fatos disponíveis.
- Design system com três cores principais provisórias.
- Alternância de transições A/B com transformação aplicada ao painel completo.
- Reveals por IntersectionObserver e scrub/parallax em JS/CSS nativos.
- Fallback de movimento reduzido e conteúdo visível sem JavaScript.

## Não executado

- Instalação de dependências: não necessária.
- Build de produção: não aplicável a este site estático.
- Lighthouse: não executado.
- Playwright/browser e inspeção de console: não executados.
- Inspeção de screenshots em viewports reais: não executada.
- Testes reais de scroll descendente/ascendente, pausa no meio da transição e z-index em browser: não executados.
- Verificação manual de alto contraste e zoom do navegador: não executada.

## Pendências antes da divulgação

Ver `docs/PENDENCIAS-E-CONTEUDO.md`: confirmar cores de marca, endereço, mini bio, fotos/logotipo autorizados, modalidades, horários, valores, convênios e eventual WhatsApp.


## Revisão visual de ícones — segunda versão

- **Aprovado estaticamente:** sprite fotográfica anterior removida do uso e substituída por 24 pictogramas SVG 2D originais, sem sombras, brilho, gradientes ou perspectiva.
- **Aprovado estaticamente:** hero, cards, etapa da jornada, FAQ e marcador de localização usam a família SVG nova.
- **Aprovado estaticamente:** mantida a remoção da numeração dos tópicos, serviços e etapas.
- **Não executado:** inspeção visual em navegador e dispositivos físicos.
