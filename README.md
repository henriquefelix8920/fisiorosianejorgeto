# Rosiane Jorgeto — Fisioterapia e Acupuntura

Site institucional em React, TypeScript e Vite. A arquitetura visual e os componentes foram migrados do projeto de referência `henriquefelix8920/fisioterapeuta`, com adaptação da marca, da identidade visual e do conteúdo para Rosiane Jorgeto.

## Identidade visual

A paleta **Tropical Energético** é aplicada em todo o sistema visual:

- **60% — Branco-gelo:** `#F8F9FA`, como base dos fundos e superfícies.
- **30% — Verde-esmeralda vibrante:** `#00B894`, para marca, elementos de interface e áreas de cor.
- **10% — Laranja-tangerina:** `#FF6B35`, para chamadas, detalhes e acentos.

Tons auxiliares derivados são usados apenas para contraste, legibilidade, bordas e profundidade. A paleta está sincronizada entre CSS, cena 3D, logotipo, favicon e cor da interface do navegador.

## O que foi preservado da referência

- Cabeçalho flutuante com navegação desktop e menu mobile acessível.
- Hero em duas colunas, com cena 3D em Three.js e cards inclináveis.
- Painéis alternados, cards, superfícies translúcidas e tipografia expressiva.
- Títulos com SplitText/BlurText e animações de entrada.
- Transições de profundidade com GSAP ScrollTrigger, reveals, parallax e sticky.
- Seções reutilizáveis e componentes separados em `src/components`, `src/sections`, `src/hooks` e `src/data`.
- Layout responsivo e preferência por movimento reduzido.

## Conteúdo da Rosiane

Os textos e dados mantidos são os do site atual: nome Rosiane Jorgeto, modalidades fisioterapia e acupuntura, telefone (11) 98368-9093, Instagram informado e endereço Av. Ipanema, 385, sala 2, Veleiros — São Paulo/SP.

Não foram importadas informações, credenciais, avaliações, horários, preços ou modalidades do site de referência. O botão principal usa ligação telefônica; não presume WhatsApp.

## Stack

- React 19 + TypeScript + Vite.
- GSAP + ScrollTrigger + SplitText.
- Three.js para a cena ambiente do hero.
- Lucide React para ícones lineares de interface.
- Tailwind/PostCSS presentes na configuração-base do projeto de referência.

## Executar localmente

Requer Node.js 20.19 ou superior.

```bash
npm install
npm run dev
```

O servidor local abre na porta 3000.

## Build de produção

```bash
npm run build
npm run preview
```

## Publicação

O Vite está configurado com caminhos relativos (`base: "./"`) para suportar hospedagem estática em subpasta. Para GitHub Pages, selecione `main` e a pasta raiz em **Settings → Pages**, caso essa opção esteja habilitada. Nenhum deploy ou domínio foi configurado durante esta alteração.

## Observações

O perfil do Instagram e os dados comerciais que ainda precisam de confirmação permanecem descritos em `docs/PENDENCIAS-E-CONTEUDO.md`.
