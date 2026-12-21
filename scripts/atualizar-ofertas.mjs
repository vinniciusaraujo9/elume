// Robô do eLUME: descarrega a lista de ofertas mais recente do simulador da ERSE
// e gera o ofertas.json que o index.html lê.
// Uso: node scripts/atualizar-ofertas.mjs [URL_DO_ZIP]
// Sem URL, procura o link do ZIP mais recente nas páginas da ERSE.
// A lógica de conversão é a mesma da função buildErse() do index.html.

import { readFileSync, writeFileSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const OUT = new URL('../ofertas.json', import.meta.url);
const BASE = 'https://simuladorprecos.erse.pt';
const PAGES = (process.env.PAGINAS ? process.env.PAGINAS.split(/\s+/).filter(Boolean) : []).concat([
  BASE + '/config/Settings.json', // o simulador põe aqui o link do CSV (chave csvPath)
  BASE + '/',
  BASE + '/Admin/csvs/',
  'https://www.erse.pt/simuladores/lista-de-precos-de-ofertas-comerciais',
  'https://www.erse.pt/simuladores/',
]);
const MIN_OFERTAS = 50; // abaixo disto algo correu mal e não se substitui o ficheiro

/* ---------- utilitários (iguais ao index.html) ---------- */
const num = v => { if (v == null) return NaN; if (typeof v === 'number') return v; let s = String(v).trim().replace(/[\s€%]/g, ''); if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(',', '.'); return s === '' ? NaN : +s; };
const pct = v => { v = num(v); return isFinite(v) ? (Math.abs(v) <= 1 ? v * 100 : v) : 0; };
const z = v => { v = num(v); return isFinite(v) && v > 0 ? v : 0; };
const yes = v => /^\s*(s|sim|y|yes|true|x|1)/i.test(String(v ?? ''));
const ORDN = { BEI: 'Beiragás', DIA: 'Dianagás', DUR: 'Duriensegás', LIS: 'Lisboagás', LUS: 'Lusitaniagás', MED: 'Medigás', PAX: 'Paxgás', REN: 'REN Portgás', SET: 'Setgás', SON: 'Sonorgás', TAG: 'Tagusgás' };
const COMN = { TUR: 'SU Eletricidade', CUR: 'Comercializador de último recurso', ACCIONA: 'Acciona', ALFAENERGIA: 'Alfa Energia', AUDAX: 'Audax', AXPO: 'Axpo', COOP: 'Coopérnico', DOUROGAS: 'Dourogás', EDPC: 'EDP Comercial', ELERGONE: 'Elergone', END: 'Endesa', ENIPLENITUDE: 'Plenitude', EZUENERGIA: 'EZU Energia', GALP: 'Galp', GOLD: 'Goldenergy', IBD: 'Iberdrola', JAFPLUS: 'JAF Plus', LOGICA: 'Lógica Energy', LUZBOA: 'Luzboa', LUZIGAS: 'Luzigás', MEOENERGIA: 'MEO Energia', MUON: 'Muon', NABALIAENERGIA: 'Nabalia Energia', NOSSAENERGIA: 'Nossa Energia', OENEO: 'Oeneo', PORTULOGOS: 'Portulogos', REPSOL: 'Repsol', USENERGY: 'US Energy', YESENERGY: 'YES Energy', 'ZUG POWER': 'Zug Power' };
const comName = c => COMN[c] || String(c).toLowerCase().replace(/(^|\s)\S/g, x => x.toUpperCase());
const isP = h => h.includes('COD_Proposta') && h.includes('TF') && h.includes('TFGN');
const isC = h => h.includes('NomeProposta') && h.includes('Fornecimento');
const dmy = s => { const m = String(s ?? '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); if (m) return new Date(+m[3], m[2] - 1, +m[1]); const n = num(s); return isFinite(n) && n > 20000 && n < 80000 ? new Date(1899, 11, 30 + n) : null; };

export function parseCSV(t) {
  t = t.replace(/^\uFEFF/, ''); const first = t.split(/\r?\n/)[0] || '';
  const dl = [';', '\t', ','].map(c => [c, first.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"' && f === '') q = true; else if (c === dl) { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}

export function toGrid(rows) {
  rows = rows.filter(r => r.some(x => String(x ?? '').trim()));
  if (rows.length < 2) return null;
  return { h: rows[0].map(x => String(x ?? '').trim()), r: rows.slice(1).map(r => r.map(x => x == null ? '' : x)) };
}

export function buildErse(PG, CG, today = new Date()) {
  const pi = n => PG.h.indexOf(n), P = { com: pi('COM'), pot: pi('Pot_Cont'), esc: pi('Escalao'), ord: pi('ORD'), cod: pi('COD_Proposta'), ct: pi('Contagem'), tf: pi('TF'), tv: pi('TV|TVFV|TVP'), tvv: pi('TVV|TVC'), tfg: pi('TFGN'), tvg: pi('TVGN') };
  const cm = {}; const ch = {};
  if (CG) { CG.h.forEach((h, i) => ch[h] = i); const a = ch['COM'], b = ch['COD_Proposta'] ?? ch['CODProposta']; CG.r.forEach(r => cm[String(r[a]).trim() + '|' + String(r[b]).trim()] = r); }
  const cv = (r, n) => { const i = ch[n] ?? Object.keys(ch).find(k => k.toLowerCase().startsWith(n.toLowerCase())); const j = typeof i === 'string' ? ch[i] : i; return j == null ? '' : String(r[j] ?? '').trim(); };
  today = new Date(today); today.setHours(0, 0, 0, 0);
  const meta = {}, rows = [], seen = new Set(); let excl = 0, tri = 0;
  for (const r of PG.r) {
    const com = String(r[P.com]).trim(), cod = String(r[P.cod]).trim(), ord = String(r[P.ord] ?? '').trim(), k = com + '|' + cod;
    if (!com || com === 'U1') continue;
    if (!(k in meta)) {
      let c = cm[k], cur = false; if (!c && /^CUR/.test(com)) { c = cm['CUR|CUR']; cur = true; }
      let m = { com: comName(com), nome: cod, e: 'ele', src: 'erse' };
      if (c) {
        const F = cv(c, 'Fornecimento').toUpperCase(), seg = cv(c, 'Segmento'), ini = dmy(cv(c, 'Data ini')), fim = dmy(cv(c, 'Data fim'));
        if (/^ndom/i.test(seg) || (ini && ini > today) || (fim && fim < today)) { meta[k] = null; excl++; continue; }
        const lk = cv(c, 'LinkOfertaCom') || cv(c, 'LinkCOM');
        m = {
          com: comName(com), nome: cv(c, 'NomeProposta') || cod, e: F === 'DUAL' ? 'dual' : F === 'GN' ? 'gas' : 'ele', fe: F === 'GN' ? 'gas' : 'ele', src: 'erse',
          fid: yes(cv(c, 'FiltroFidelização')), idx: yes(cv(c, 'FiltroPrecosIndex')), cnd: yes(cv(c, 'FiltroRestrições')),
          svc: z(cv(c, 'CustoServicos_c/IVA')), fix: z(cv(c, 'ReembFixo')), nfix: z(cv(c, 'DescontNovoCliente_c/IVA')),
          de: { tf: pct(cv(c, 'ReembTF_ELE')), tv: pct(cv(c, 'ReembTW_ELE')), w: z(cv(c, 'ReembW_ELE')) }, dg: { tf: pct(cv(c, 'ReembTF_GN')), tv: pct(cv(c, 'ReembTW_GN')), w: z(cv(c, 'ReembW_GN')) },
          ne: { tf: pct(cv(c, 'Desc. TF_ELE')), tv: pct(cv(c, 'Desc. TW_ELE')), w: z(cv(c, 'Desc. W_ELE')) }, ng: { tf: pct(cv(c, 'Desc. TF_GN')), tv: pct(cv(c, 'Desc. TW_GN')), w: z(cv(c, 'Desc. W_GN')) },
          link: /^https?:\/\//i.test(lk) ? lk : (/^www\./i.test(lk) ? 'https://' + lk : ''),
        };
        if (cur) { m.com = 'Último recurso (' + (ORDN[ord] || ord) + ')'; m.nome = 'Tarifa regulada de gás'; m.e = 'gas'; m.fe = 'gas'; m.link = ''; }
        if (com === 'TUR') m.nome = 'Tarifa regulada de eletricidade';
      }
      meta[k] = m;
    }
    if (!meta[k]) continue;
    const pot = num(r[P.pot]), esc = num(r[P.esc]), ct = String(r[P.ct] ?? '').trim();
    const tf = num(r[P.tf]), tv = num(r[P.tv]), tvv = num(r[P.tvv]), tfg = num(r[P.tfg]), tvg = num(r[P.tvg]);
    if (isFinite(tf) && isFinite(tv) && isFinite(pot)) {
      const ci = ct === '2' ? 'BH' : ct === '3' ? 'TRI' : 'S';
      if (ci === 'TRI') tri++; else if (ci === 'S' || isFinite(tvv)) rows.push([k, 'ele', ci, pot, null, ord, tf, tv, ci === 'BH' ? tvv : null]);
    }
    if (isFinite(tfg) && isFinite(tvg) && isFinite(esc)) { const s = [k, esc, ord, tfg, tvg].join('|'); if (!seen.has(s)) { seen.add(s); rows.push([k, 'gas', '', null, esc, ord, tfg, tvg, null]); } }
  }
  Object.keys(meta).forEach(k => { if (!meta[k]) delete meta[k]; });
  return { meta, rows, excl, tri };
}

/* ---------- descarregar ---------- */
const UA = { 'User-Agent': 'eLUME-robo/1.0 (+https://github.com/vinniciusaraujo9/elume)' };

const LIMITE_MS = 30_000; // por pedido
const ESPERAS_MS = [20_000, 60_000, 120_000]; // pausas entre rondas quando a ERSE não responde
const DIAS_TOLERANCIA = 10; // com a lista guardada mais velha do que isto, a falta de ligação passa a ser erro

// A ERSE não respondeu (rede, limite de tempo ou erro do servidor): é passageiro, vale a pena repetir.
export class SemLigacao extends Error {}
const pausa = ms => new Promise(r => setTimeout(r, ms));

export async function buscar(url, { limite = LIMITE_MS } = {}) {
  let r;
  try {
    r = await fetch(url, { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(limite) });
    if (r.ok) return Buffer.from(await r.arrayBuffer());
  } catch (e) {
    // o fetch só diz "fetch failed"; o motivo verdadeiro vem em e.cause
    throw new SemLigacao([e.message, e.cause?.code || e.cause?.message].filter(Boolean).join(' · '));
  }
  throw new (r.status >= 500 || r.status === 429 ? SemLigacao : Error)(`HTTP ${r.status}`);
}

// Repete fn enquanto o erro for de ligação.
async function repetir(fn, { esperas = ESPERAS_MS, log = console.log } = {}) {
  for (let i = 0; ; i++) {
    try { return await fn(); } catch (e) {
      if (!(e instanceof SemLigacao) || i >= esperas.length) throw e;
      log(`${e.message} Nova tentativa daqui a ${Math.round(esperas[i] / 1000)} s…`);
      await pausa(esperas[i]);
    }
  }
}

function linksDe(html, p) {
  const found = new Set();
  if (/Settings\.json/.test(p)) {
    try { const j = JSON.parse(html.replace(/^\uFEFF/, '')); if (/\.zip/i.test(j.csvPath || '')) found.add(new URL(String(j.csvPath).replace(/ /g, '%20'), p).href); } catch { }
  }
  for (const m of html.replace(/\\\//g, '/').matchAll(/[^"'\s<>]*Admin\/csvs\/[^"'<>]*?CSV\.zip/gi)) {
    found.add(new URL(m[0].replace(/&amp;/g, '&').replace(/ /g, '%20'), p).href);
  }
  // o nome do ficheiro começa por AAAAMMDD HHMMSS, por isso a ordem alfabética dá o mais recente
  const nome = u => decodeURIComponent(u.split('/').pop());
  return [...found].sort((a, b) => nome(b).localeCompare(nome(a)));
}

function depurar(html, p) {
  console.log(`---- ${p} (${html.length} bytes)`);
  for (const t of (process.env.BUSCAR || 'csvPath').split(',')) { let i = -1; while ((i = html.indexOf(t, i + 1)) >= 0) console.log('  >>', html.slice(Math.max(0, i - 400), i + 400).replace(/\s+/g, ' ')); }
  for (const m of html.matchAll(/<script[^>]*src=["']([^"']+)["']/gi)) console.log('  script:', m[1]);
  for (const m of html.matchAll(/.{0,120}(csv|\.zip|download|descarreg|api\/|fetch\(|ajax|\.json)/gi)) console.log('  ctx:', m[0].replace(/\s+/g, ' ').slice(0, 220));
}

// As páginas estão por ordem de confiança: fica o link da primeira que o tiver.
export async function procurarLista(pages = PAGES, { esperas, log = console.log } = {}) {
  return repetir(async () => {
    let semResposta = false;
    for (const p of pages) {
      try {
        const html = (await buscar(p)).toString('utf8');
        if (process.env.DEPURAR) depurar(html, p);
        const [url] = linksDe(html, p);
        log(`  ${p} → ${url ? 'link encontrado' : 'sem link'}`);
        if (url) return url;
      } catch (e) { if (e instanceof SemLigacao) semResposta = true; log(`  ${p} → ${e.message}`); }
    }
    if (semResposta) throw new SemLigacao('A ERSE não respondeu.');
    throw new Error('A ERSE respondeu, mas não encontrei o link do ZIP. O site pode ter mudado. Corra o robô à mão com o link do ZIP.');
  }, { esperas, log });
}

export function podeEsperar(atual, hoje = new Date()) {
  const m = String(atual?.erse?.data || '').match(/^(\d{2})-(\d{2})-(\d{4})$/);
  return !!m && (hoje - new Date(+m[3], m[2] - 1, +m[1])) / 864e5 <= DIAS_TOLERANCIA;
}

function decode(buf) {
  let t = new TextDecoder('utf-8').decode(buf);
  if (t.includes('\uFFFD')) t = new TextDecoder('windows-1252').decode(buf);
  return t;
}

async function main() {
  let url = process.argv[2] || process.env.ERSE_ZIP_URL || '';
  if (!url) { console.log('A procurar a lista mais recente da ERSE…'); url = await procurarLista(); }
  console.log('ZIP:', url);

  let atual = null;
  try { atual = JSON.parse(readFileSync(OUT, 'utf8')); } catch { }
  if (atual?.erse?.url === url && !process.env.FORCAR) { console.log('Já temos esta lista. Nada a fazer.'); return; }

  const zip = await repetir(() => buscar(url));
  const dir = mkdtempSync(join(tmpdir(), 'erse-'));
  try {
    writeFileSync(join(dir, 'lista.zip'), zip);
    // o unzip devolve 1 quando só há avisos (ex.: o ZIP da ERSE usa "\\" nos caminhos); isso não é erro
    const uz = spawnSync('unzip', ['-o', '-q', join(dir, 'lista.zip'), '-d', join(dir, 'x')], { encoding: 'utf8' });
    if (uz.error || uz.status > 1) throw new Error('unzip falhou: ' + (uz.stderr || uz.error?.message || uz.status));
    let PG = null, CG = null;
    const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
    for (const f of walk(join(dir, 'x')).filter(f => /\.csv$/i.test(f))) {
      const g = toGrid(parseCSV(decode(readFileSync(f))));
      if (!g) continue;
      if (isP(g.h)) PG = g; else if (isC(g.h)) CG = g;
    }
    if (!PG) throw new Error('O ZIP não tem o ficheiro Precos_ELEGN.');
    if (!CG) console.log('Aviso: o ZIP não tem o CondComerciais; faltam nomes, descontos e filtros.');

    const x = buildErse(PG, CG);
    const n = Object.keys(x.meta).length;
    console.log(`${n} ofertas, ${x.rows.length} combinações de preço, ${x.excl} excluídas, ${x.tri} linhas tri-horárias ignoradas.`);
    if (n < MIN_OFERTAS) throw new Error(`Só ${n} ofertas. Mantenho o ficheiro antigo.`);

    const m = decodeURIComponent(url.split('/').pop()).match(/^(\d{4})(\d{2})(\d{2})/);
    const d = m ? { dmy: `${m[3]}/${m[2]}/${m[1]}`, dash: `${m[3]}-${m[2]}-${m[1]}` }
      : (() => { const t = new Date(); const p = s => String(s).padStart(2, '0'); return { dmy: `${p(t.getDate())}/${p(t.getMonth() + 1)}/${t.getFullYear()}`, dash: `${p(t.getDate())}-${p(t.getMonth() + 1)}-${t.getFullYear()}` }; })();
    const out = { v: 2, meta: x.meta, rows: x.rows, fonte: { ele: d.dmy, gas: d.dmy }, bundle: true, erse: { data: d.dash, url } };
    writeFileSync(OUT, JSON.stringify(out));
    console.log('ofertas.json atualizado com a lista de', d.dmy);
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(e => {
    let atual = null;
    try { atual = JSON.parse(readFileSync(OUT, 'utf8')); } catch { }
    // Falha passageira com uma lista recente guardada: a app continua certa e a próxima execução volta a tentar.
    if (e instanceof SemLigacao && podeEsperar(atual)) {
      console.log(`::warning title=ERSE sem resposta::${e.message} Mantém-se a lista de ${atual.erse.data}. A próxima execução volta a tentar.`);
      return;
    }
    console.error('ERRO:', e.message); process.exit(1);
  });
}
