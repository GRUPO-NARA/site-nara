# Site do NARA

[![CI](https://github.com/GRUPO-NARA/site-nara/actions/workflows/ci.yml/badge.svg)](https://github.com/GRUPO-NARA/site-nara/actions/workflows/ci.yml)

Site institucional do **NARA – Núcleo de Análise e Recursos Analíticos**, núcleo de tecnologia e análise de dados formado por estudantes de Engenharia da Computação em São Luís – MA.

O site tem uma página só, com estas seções: início, parceiros, sobre, pilares, projetos, pesquisas, formação, equipe e contato. Todo o conteúdo (membros, projetos, pesquisas e dados do laboratório) fica **neste repositório**, em `app/dados/`.

## Sumário

- [Tecnologias](#tecnologias)
- [Como rodar](#como-rodar)
- [De onde vêm os dados](#de-onde-vêm-os-dados)
- [Como atualizar o conteúdo](#como-atualizar-o-conteúdo)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Componentes](#componentes)
- [Animações](#animações)
- [GitHub Actions](#github-actions)
- [Deploy](#deploy)
- [Como contribuir](#como-contribuir)

## Tecnologias

| O quê | Versão |
|---|---|
| Next.js (App Router) | 16 |
| React | 19 |
| TypeScript | 5 |
| Tailwind CSS | 4 |
| Node.js | 22 (recomendado) |

Fontes: Poppins (texto), Krona One (títulos, no lugar da Mortend Bold do manual de marca) e Geist Mono (detalhes), via `next/font/google`.

## Como rodar

```bash
npm install
npm run dev          # http://localhost:3000
```

Outros comandos:

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento, com recarga automática |
| `npm run build` | Build de produção (também confere os tipos do TypeScript) |
| `npm run start` | Sobe o build de produção |
| `npm run lint` | ESLint |

Não precisa de `.env` para rodar.

## De onde vêm os dados

Os dados são arquivos TypeScript em `app/dados/`, importados por `app/lib/dados.ts`. Não há nenhuma busca externa: o site não depende de outro serviço para montar a página, e o build confere os tipos de todos os campos.

| Arquivo | Conteúdo |
|---|---|
| `app/dados/laboratorio.ts` | Sigla, nome, curso, cidade, e-mail, links (GitHub, LinkedIn, Instagram) e estatísticas |
| `app/dados/membros.ts` | Membros ativos, na ordem em que aparecem no site |
| `app/dados/projetos.ts` | Projetos de software. `principal: true` coloca o projeto no rodapé |
| `app/dados/pesquisas.ts` | Pesquisas, com `etapa` (barra de progresso), `resultados` (conquistas) e `resultados_texto` |

Os tipos (`Laboratorio`, `Membro`, `Trabalho`) estão em `app/lib/dados.ts`. Em `Trabalho`, só `id`, `nome`, `status` e `descricao` são obrigatórios; o resto aparece no site quando preenchido.

## Como atualizar o conteúdo

| Quero... | Onde mexer |
|---|---|
| Adicionar, editar ou tirar um membro | `app/dados/membros.ts` |
| Adicionar ou editar um projeto | `app/dados/projetos.ts` |
| Adicionar ou editar uma pesquisa | `app/dados/pesquisas.ts` |
| Mudar e-mail, links ou estatísticas do laboratório | `app/dados/laboratorio.ts` |
| Mostrar o link "Código" de um repositório | `REPOSITORIOS_PUBLICOS` em `app/lib/catalogo.ts` (só repositórios públicos) |
| Mudar minicursos e materiais de formação | `RECURSOS` em `app/lib/catalogo.ts` |
| Mudar textos fixos (hero, pilares, parceiros, contato) | Componente correspondente em `app/componentes/` |
| Mudar visual, cores ou layout | `app/componentes/` e `app/globals.css` |

Toda mudança, inclusive de dados, vai para o ar com o merge na `main`.

### Fotos e imagens

As imagens ficam em `public/`. Nos arquivos de dados, o caminho vai sem a barra inicial.

| Tipo | Pasta | Exemplo |
|---|---|---|
| Foto de membro | `public/equipe/` | `foto: "equipe/julio.jpeg"` |
| Imagem de projeto ou pesquisa | `public/projetos/` | `imagem: "projetos/mapasocial.png"` |
| Fotos do grupo | `public/vivencia/` | (usadas direto no hero e na equipe) |
| Logos e ícones | `public/logo/` | (usados direto nos componentes) |

Se o rosto de um membro ficar cortado no card, ajuste `posicao_foto` (CSS `object-position`, ex.: `"50% 30%"`). Para capturas de tela de projetos, use 1920 × 964 px; para logos ou ilustrações, marque `imagem_contida: true`.

## Estrutura de pastas

```text
site-nara/
├── app/
│   ├── layout.tsx              # HTML raiz, fontes, título e descrição da página
│   ├── page.tsx                # a página única: monta as seções com os dados
│   ├── globals.css             # Tailwind, cores e classes das animações
│   ├── componentes/            # uma seção do site por arquivo (veja abaixo)
│   ├── dados/                  # conteúdo do site: laboratório, membros, projetos e pesquisas
│   └── lib/
│       ├── dados.ts            # tipos dos dados e funções de apoio
│       ├── catalogo.ts         # status, etapas, repositórios públicos e materiais de formação
│       └── estilo.ts           # atraso() para escalonar animações
├── public/
│   ├── equipe/                 # fotos dos membros
│   ├── projetos/               # imagens dos projetos e pesquisas
│   ├── vivencia/               # fotos do dia a dia do grupo (hero e galeria da equipe)
│   └── logo/                   # logo do NARA e ícones das redes
└── .github/workflows/          # CI (lint e build)
```

## Componentes

Todos ficam em `app/componentes/`, na ordem em que aparecem na página:

| Componente | Âncora | O que mostra | Dados |
|---|---|---|---|
| `header.tsx` | — | Menu fixo, com destaque da seção atual e menu mobile | `laboratorio.links.github` |
| `hero.tsx` | `#inicio` | Chamada principal, selo "Novo" com a pesquisa em andamento e mosaico de fotos | `laboratorio` |
| `parceiros.tsx` | `#parceiros` | Faixa com as instituições parceiras | Lista fixa no componente |
| `sobre.tsx` | `#sobre` | Texto institucional, ficha do laboratório e números | `laboratorio`, `projetos`, `pesquisas`, `membros` |
| `importancia.tsx` | `#importancia` | Os quatro pilares do grupo | Texto fixo |
| `projetos.tsx` | `#projetos`, `#todos-projetos` | Vitrine escura com as telas dos projetos + grade com filtro por situação | `app/dados/projetos.ts` |
| `pesquisas.tsx` | `#pesquisas` | Pesquisas com etapa atual, conquistas, painel e código | `app/dados/pesquisas.ts` |
| `formacao.tsx` | `#formacao` | Minicursos e template de pesquisa | `RECURSOS` em `app/lib/catalogo.ts` |
| `equipe.tsx` | `#equipe` | Cards dos membros ativos e galeria contínua de fotos | `membros` |
| `contato.tsx` | `#contato` | Chamada final e formulário (Formspree) | `laboratorio.email` |
| `footer.tsx` | — | Links de projetos, seções, recursos e redes | `laboratorio.links`, projetos com `principal: true` |
| `detalhes.tsx` | — | Painel (`<dialog>`) com todos os detalhes de um projeto ou pesquisa | — |
| `ui.tsx` | — | Peças compartilhadas: `Container`, `Secao`, `CabecalhoSecao`, `Botao`, `Etiqueta`, `Status`, `Icone` | — |
| `efeitos.tsx` | — | Não renderiza nada; liga as animações de rolagem | — |

### Sistema de design

Segue o manual da marca do NARA (apresentação "Apresentação NARA"), com a estrutura de página inspirada em [dub.co/about](https://dub.co/about) e [cal.com](https://cal.com/pt-BR).

- **Paleta:** branco, preto (`tinta` #231F20) e amarelo `marca` #FAEA26, definidos em `app/globals.css`. O amarelo entra como fundo (botão `variante="marca"`, faixa `<Secao tom="marca">`, cabeçalho do logo) ou como texto sobre preto. Nunca use amarelo como texto sobre branco: não tem contraste.
- **Tipografia:** títulos em caixa alta com a fonte larga (`font-exibicao`); texto em Poppins (`font-sans`). Para usar a Mortend Bold quando houver licença, veja o comentário em `app/layout.tsx`.
- **Destaque de palavra:** `<Marca>` (caixa preta com texto amarelo), como nas peças da marca.
- **Fundos:** `.fundo-grade` (papel quadriculado com linhas tracejadas) e `.fundo-grade-escuro` para seções pretas.
- **Logo:** `public/logo/nara.svg` e o componente `<Logo>` (`app/componentes/logo.tsx`), que herda a cor do texto. Ícone da aba em `app/icon.svg` e `app/favicon.ico`; imagem de compartilhamento em `app/opengraph-image.jpg`.
- Toda seção usa `<Secao>` + `<Container>` + `<CabecalhoSecao>`. Para uma seção nova, comece por essas peças em vez de copiar classes.
- Cantos `rounded-xl`/`rounded-2xl`, bordas `neutral-200`, botões `rounded-lg` (`<Botao variante="primario | marca | secundario | fantasma | claro">`).

Funções de apoio em `app/lib/dados.ts`:

| Função | Para que serve |
|---|---|
| `dados` | Todos os dados do site, já tipados |
| `caminhoImagem(caminho)` | Acrescenta a `/` inicial nos caminhos de imagem dos dados |
| `textoResultados(item)` | Devolve o texto de resultados, seja projeto ou pesquisa |

## Animações

As animações de rolagem são feitas em `efeitos.tsx`, com `IntersectionObserver`, sem nenhuma biblioteca:

| Atributo | Efeito |
|---|---|
| `data-revelar` | O elemento aparece com fade e uma leve subida quando entra na tela |
| `data-contar` | O número conta de 0 até o valor escrito no próprio elemento |

Para escalonar itens em sequência, use `style={atraso(120)}`, de `app/lib/estilo.ts`.

As animações só ligam quando o script adiciona a classe `.anima` no `<html>`. Por isso, sem JavaScript ou com "reduzir movimento" ligado no sistema, todo o conteúdo aparece pronto.

## GitHub Actions

| Workflow | Quando roda | O que faz |
|---|---|---|
| **CI** (`ci.yml`) | Todo pull request e todo push na `main` e na `develop` | `npm ci`, lint e build (o build também confere os tipos) |

### Formulário de contato

O formulário da seção de contato envia as mensagens pelo [Formspree](https://formspree.io), que repassa para o e-mail configurado lá. O endereço do formulário fica no `action` do `<form>` em `app/componentes/contato.tsx`.

## Deploy

O site roda na VPS do laboratório, gerenciada pelo **Coolify**, a partir do `Dockerfile` da raiz. Cada push na `main` faz um redeploy automático, e qualquer mudança (dados, textos, imagens ou código) entra no ar depois do merge.

### Configuração no Coolify

| Campo | Valor |
|---|---|
| Build Pack | `Dockerfile` |
| Dockerfile Location | `/Dockerfile` |
| Ports Exposes | `3000` |
| Health Check | Deixe o Coolify usar o `HEALTHCHECK` do Dockerfile (ou configure: caminho `/api/health`, porta `3000`) |
| Variáveis de ambiente | Nenhuma obrigatória |

### Como a imagem funciona

- **Três estágios:** instala as dependências (`npm ci`), faz o build e copia para uma imagem final só o servidor standalone do Next.js (`output: "standalone"` em `next.config.ts`), `public/` e `.next/static`.
- **Usuário sem privilégios:** o servidor roda como `nextjs` (uid 1001), não como root.
- **Health check:** a cada 30 s o Docker chama `GET /api/health` (`app/api/health/route.ts`), que responde `{"status":"ok"}`. Depois de 3 falhas seguidas o container fica `unhealthy`. Num deploy, o Coolify só troca o container antigo pelo novo quando o novo fica saudável, então um build quebrado não derruba o site.
- **Fontes:** o build baixa Poppins, Krona One e Geist Mono do Google Fonts (`next/font`), então precisa de internet no momento do build.

Para testar a imagem localmente:

```bash
docker build -t site-nara .
```

```bash
docker run --rm -p 3000:3000 site-nara
```

## Como contribuir

1. Crie uma branch a partir da `main`: `feat/...`, `fix/...`, `docs/...` ou `chore/...`.
2. Rode `npm run lint` e `npm run build` antes de abrir o PR.
3. Abra o PR para a `main`. O CI precisa passar antes do merge.
4. Mensagens de commit no padrão `tipo: descrição em português` (ex.: `feat: adiciona seção de parceiros`).
