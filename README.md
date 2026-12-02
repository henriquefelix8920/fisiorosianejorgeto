# Rosiane Jorgeto — Fisioterapia e Acupuntura

Site institucional estático, em português brasileiro, para apresentar a atuação profissional, orientar quem deseja iniciar um atendimento e facilitar o contato com o consultório em Veleiros, São Paulo.

## Estrutura

- `index.html`: conteúdo, metadados SEO e dados estruturados do negócio.
- `styles.css`, `motion-overrides.css` e `physio-icons.css`: identidade visual responsiva, motion e sprite de ícones.
- `script.js`: menu mobile, revelações no scroll e cenas sincronizadas à rolagem.
- `assets/physio-icons.svg`: sprite vetorial original com 24 pictogramas de equipamentos de fisioterapia.\n- `favicon.svg`: monograma vetorial original.
- `docs/`: estratégia, design system, motion, procedência e auditoria.

## Stack

HTML semântico, CSS e JavaScript nativos. Não há etapa de build nem dependências npm: a escolha mantém o site leve, simples de hospedar e fácil de editar. O motion usa APIs nativas do navegador e não adiciona bibliotecas externas.

## Executar localmente

Com Python 3 instalado:

```bash
python3 -m http.server 4173
```

Acesse http://localhost:4173.

Também é possível abrir `index.html` diretamente, mas um servidor local reproduz melhor a navegação e o carregamento dos arquivos relativos.

## Publicação

O projeto pode ser servido por qualquer hospedagem estática. Para GitHub Pages, abra **Settings → Pages**, selecione a branch `main` e a pasta raiz (`/`) como origem, caso essa opção esteja habilitada para o repositório. Não há domínio customizado configurado neste projeto.

Nenhuma configuração de hospedagem, domínio, DNS, cobrança ou serviço pago foi alterada durante a criação.

## Contato

O CTA telefônico utiliza o número público exibido na ficha comercial consultada: **(11) 98368-9093**. O site não presume que esse número receba mensagens por WhatsApp e não coleta dados de saúde.

## Conteúdo e validação

As informações de endereço e categoria profissional foram transcritas da ficha pública do negócio. O perfil do Instagram é linkado, mas não foi possível consultar suas publicações nesta execução. Não foram inventados currículo, títulos, CREFITO, depoimentos, preços, horários, convênios ou resultados clínicos.

Consulte `docs/PENDENCIAS-E-CONTEUDO.md` antes de divulgar a versão final para confirmar a paleta provisória e os dados comerciais que não estavam disponíveis. Consulte `docs/RELATORIO-DE-AUDITORIA.md` para separar verificações estáticas de testes que não puderam ser executados.
