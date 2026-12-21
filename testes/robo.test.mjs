// Corre com: node --test testes/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { procurarLista, buscar, podeEsperar, SemLigacao } from '../scripts/atualizar-ofertas.mjs';

const LINK = '../Admin/csvs/20261218 144947 CSV.zip';
const calado = () => {};
async function servidor(handler, fn) {
  const s = createServer(handler).listen(0, '127.0.0.1');
  await new Promise(r => s.once('listening', r));
  try { return await fn(`http://127.0.0.1:${s.address().port}`); } finally { s.closeAllConnections(); s.close(); }
}

test('volta a tentar quando a ERSE falha e depois responde', async () => {
  let n = 0;
  await servidor((q, r) => { if (++n < 3) return q.socket.destroy(); r.end(JSON.stringify({ csvPath: LINK })); }, async b => {
    const url = await procurarLista([b + '/config/Settings.json'], { esperas: [1, 1, 1], log: calado });
    assert.equal(url, b + '/Admin/csvs/20261218%20144947%20CSV.zip');
    assert.equal(n, 3);
  });
});

test('para na primeira página que dá o link', async () => {
  const vistas = [];
  await servidor((q, r) => { vistas.push(q.url); r.end(JSON.stringify({ csvPath: LINK })); }, async b => {
    await procurarLista([b + '/config/Settings.json', b + '/outra'], { esperas: [], log: calado });
    assert.deepEqual(vistas, ['/config/Settings.json']);
  });
});

test('ERSE sem responder dá SemLigacao e mostra a causa real', async () => {
  const linhas = [];
  await servidor((q) => q.socket.destroy(), async b => {
    await assert.rejects(procurarLista([b + '/'], { esperas: [1], log: x => linhas.push(x) }), SemLigacao);
  });
  assert.match(linhas.join('\n'), /UND_ERR_SOCKET|ECONNRESET/);
});

test('site no ar mas sem link é erro a sério, não falta de ligação', async () => {
  let n = 0;
  await servidor((q, r) => { n++; r.end('<html>mudou tudo</html>'); }, async b => {
    await assert.rejects(procurarLista([b + '/'], { esperas: [1, 1], log: calado }), e => !(e instanceof SemLigacao) && /link do ZIP/.test(e.message));
    assert.equal(n, 1, 'não vale a pena repetir');
  });
});

test('Settings.json em baixo e páginas sem link conta como falta de ligação', async () => {
  await servidor((q, r) => { if (q.url === '/config/Settings.json') return q.socket.destroy(); r.end('nada'); }, async b => {
    await assert.rejects(procurarLista([b + '/config/Settings.json', b + '/'], { esperas: [1], log: calado }), SemLigacao);
  });
});

test('servidor pendurado é cortado pelo limite de tempo', async () => {
  await servidor(() => {}, async b => { await assert.rejects(buscar(b, { limite: 50 }), SemLigacao); });
});

test('HTTP 503 conta como falta de ligação e 404 não', async () => {
  await servidor((q, r) => { r.statusCode = q.url === '/a' ? 503 : 404; r.end(); }, async b => {
    await assert.rejects(buscar(b + '/a'), SemLigacao);
    await assert.rejects(buscar(b + '/b'), e => !(e instanceof SemLigacao) && /404/.test(e.message));
  });
});

test('só se pode esperar enquanto a lista guardada for recente', () => {
  const hoje = new Date(2026, 11, 21);
  assert.equal(podeEsperar({ erse: { data: '18-12-2026' } }, hoje), true);
  assert.equal(podeEsperar({ erse: { data: '01-12-2026' } }, hoje), false);
  assert.equal(podeEsperar(null, hoje), false);
});
