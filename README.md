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
