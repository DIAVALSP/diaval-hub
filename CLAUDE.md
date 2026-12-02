# Portal DIAVAL (diaval-hub) — Contexto

> Página única (React 19 + Vite + TS) que reúne os acessos rápidos da DIAVAL. No ar em **https://diaval-hub.vercel.app** (projeto Vercel `diaval-hub`, scope `diaval-seduc-sp`). Fica em `C:\dev\home` (FORA do OneDrive de propósito — deploy da pasta inteira do OneDrive já travou o PC).

## Estrutura
- **Tudo que aparece vem de [`src/cards.ts`](src/cards.ts)** — um array `CARDS` (adicionar/remover = editar 1 arquivo). Cada card: `{id, icon, label, description, url, group, disabled?, badge?}`.
- Grupos (`GROUPS`): `seduc` ("SEDUC — Sistemas oficiais"), `dashboards` ("Dashboards DIAVAL"), `drive` ("Drive DIAVAL — Avaliações 2026").
- `src/App.tsx`: no topo o grupo **drive**; embaixo, uma `.c-home-top-row` com **dashboards** (esquerda) e **seduc** (direita) lado a lado.
- Layout em `src/styles.css`:
  - `.c-home-top-row` = grid `5fr 2fr` (desde 03/11/2026, quando entrou o 5º dashboard). Em 02/12/2026 entrou o 6º e a proporção ficou: com `6fr 2fr` o título "SEDUC — Sistemas oficiais" quebra em duas linhas e desalinha os cards. Antes era `2fr 1fr` com 4 dashboards.
  - `.c-home-section-dashboards .c-home-grid` = 6 colunas (`minmax(0, 1fr)`, para todas terem a mesma largura) · `.c-home-section-seduc` = 2 colunas → **dash=6 e sistemas=2 na mesma linha** (~104 e ~116 px em 1366). Se os dashboards voltarem a 3, o layout de 28/09 era `1fr 1fr` com 3 + 3 colunas (2 cards + 1 vazio nos sistemas).
  - `.c-home-section-drive .c-home-grid` = 5 colunas (10 cards = 5 + 5).

## Estado atual dos cards (02/12/2026)
- **seduc (2):** Escola Total · Atendimento. *(Repositório SEDUC foi removido.)*
- **dashboards (6):** Inscrições ENEM 2026 · Painel da Jornada do Provão (https://jornada-provao.vercel.app) · **Mapa Cursos Provão** (https://mapa-escolha-cursos.vercel.app, entrou em 03/11/2026 a pedido do Jeff, publicado no mesmo dia, commit ce9b8e6) · **Simulado SARESP 2º ano EF** (https://simulado-saresp-2ef.vercel.app, entrou em 14/09) · **SARESP 2026** (https://saresp26-gzfncd52.manus.space, entrou em 02/10 a pedido do Jeff: painel de recursos, manuais e formações para supervisores, hospedado no Manus, fora da Vercel da DIAVAL) · **Avaliação Diagnóstica 2026.3** (https://aplicacao-avd3.vercel.app, entrou em 02/12/2026, último da linha; feito pelo Marcos, publicado no mesmo dia pela Vercel).
- **Próximas avaliações** (`src/calendar.ts`): uma linha por ano/série. **Até 13/nov** as datas vêm da tabela de avaliações do Painel da Jornada do Provão (`S:2026_jornada_provao\jornada-provao\index.html`, const `AVAL`). **Do fim do ano (16/nov a 17/dez)** vêm do quadro semanal `S:2026_calendario_avaliacoes` (20/10/2026): só SARESP por ano e recuperação (01/12 EM; 02 a 04 e 07/12 geral). **Extra, aprofundamento, repescagem e fechamento ficam fora do portal** (Jeff, 20/10: "no hub tá com muita coisa"); moram só no Excel. Se uma das fontes mudar, mudar aqui também.
- **Faixa laranja** (`src/banner.ts`): desde 31/10/2026, **parabéns aos professores** pela mobilização + reforço do **Provão da 3ª série** (4 e 5/11) e do **ENEM** (8 e 15/11). Texto ditado pelo Jeff, em 3 linhas. Frase fixa, não se atualiza sozinha: **trocar depois de 15/11** (a anterior, de 20/10, era o reforço do Simulado do ENEM com prazo 23/10).
- **Avaliação Diagnóstica 2026.2 saiu do portal em 28/09/2026**, a pedido do Jeff. O app segue em aplicacao-avd2.vercel.app.
- **Copa da Escola saiu do portal em 14/09/2026**, a pedido do Jeff. O app continua no ar em copadaescola.vercel.app; só não é mais linkado daqui. A pasta "3. Copa da Escola" do Drive continua.
- **drive (10):** espelham a pasta-mãe do Drive **"Avaliações 2026"** (`17iWi6gCTiRm__L-GGTDaZA-CmLUPBy8I`): 1 Prova Paulista · 2 Tarefa SP · 3 Copa da Escola · 4 SARESP 2º ano EF · 5 SARESP 3ª Série EM · 6 SARESP 5º-9º ano EF · 7 Jornada Provão Paulista · 8 Lives DIAVAL · 9 SAEB · 10 Simulados SARESP, Provão e ENEM (`1N3PaTaAPLhwg-mphLdrm3zy_rQSYFx5w`, entrou em 28/09 a pedido do Jeff).
- ⚠️ **Commitar antes de deployar.** Em 14/09 havia 5 arquivos alterados, já publicados desde 20/08 e nunca commitados (commit `a14c505` registrou). Deploy sai da pasta local, não do git: o que está no ar pode divergir do GitHub sem aviso.

## Como resincronizar os cards do Drive
As pastas do Drive mudam de nome/número. Para atualizar:
1. Via MCP do Google Drive: `search_files` com `parentId = '17iWi6gCTiRm__L-GGTDaZA-CmLUPBy8I' and mimeType = 'application/vnd.google-apps.folder'`.
2. Casar título/URL de cada subpasta com os cards `group: 'drive'` em `src/cards.ts` (a URL é `https://drive.google.com/drive/folders/<id>`).
3. Rebuild + deploy (abaixo).

## Rodar / build / deploy
```bash
npm run dev      # local, http://localhost:5173
npm run build    # gera dist/ (tsc -b && vite build)
vercel deploy --prod --yes --scope diaval-seduc-sp   # projeto já linkado (.vercel/)
```
O deploy faz alias automático para https://diaval-hub.vercel.app. Como `C:\dev\home` já está fora do OneDrive, pode deployar a pasta direto (o Vercel builda).

## Notas
- Sem env vars no deploy; CSS do design-system inlinado em `src/design-system.css`.
- **Um arquivo só (21/10/2026):** o plugin `inlineAssets` do `vite.config.ts` põe JS e CSS dentro do `index.html`, e o favicon é data URI no `index.html`. Cada visita = **1 request de CDN** (antes eram 4). Motivo: team `diaval-seduc-sp` é Hobby (teto de 1 milhão de requests por ciclo), o portal era ~68% das requests e a média de 14,7 KB por request mostrava que quase toda visita é carga fria, então o cache `immutable` de 07/10 não segurava. Não voltar para assets separados. O `vercel.json` de `/assets/*` ficou sem efeito (inofensivo).
- Ver também README.md (stack e origem).
