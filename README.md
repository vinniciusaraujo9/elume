# eLUME

Compara a tua fatura de eletricidade e gás natural com as ofertas comerciais publicadas pela [ERSE](https://simuladorprecos.erse.pt/) e mostra as 3 melhores opções do momento.

- `index.html` — a app (um único ficheiro, sem servidor).
- `ofertas.json` — as ofertas da ERSE já convertidas, lidas pela app ao abrir.
- `scripts/atualizar-ofertas.mjs` — o robô que descarrega a lista mais recente da ERSE e gera o `ofertas.json`.
- `.github/workflows/atualizar-ofertas.yml` — corre o robô várias vezes por dia no GitHub Actions e só faz commit quando há uma lista nova.

## Publicar no GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch `main`, pasta `/ (root)`.

## Correr o robô à mão

Actions → *Atualizar ofertas da ERSE* → *Run workflow*. Se o robô não encontrar o link sozinho, cola o link do ZIP da ERSE no campo `zip_url`.

Localmente: `node scripts/atualizar-ofertas.mjs [link-do-zip]` (precisa de Node 20+ e `unzip`).

Quando a ERSE não responde, o robô repete a procura (pausas de 20 s, 1 min e 2 min). Se continuar em baixo, mantém a lista guardada e deixa só um aviso na execução; a seguinte volta a tentar. A execução falha a sério se o site mudou e já não tem o link, ou se a lista guardada tem mais de 10 dias.

## Testes

- Robô: `node --test testes/*.test.mjs`
- App no browser (precisa de Playwright): `node testes/app.cjs`
