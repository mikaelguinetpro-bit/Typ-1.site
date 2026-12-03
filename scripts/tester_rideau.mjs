// Tests du rideau d'ouverture : node scripts/tester_rideau.mjs
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dossier = mkdtempSync(join(tmpdir(), 'rideau-'));
writeFileSync(join(dossier, 'm.mjs'), readFileSync(new URL('../middleware.js', import.meta.url)));
const { gate, dateOuverture } = await import(join(dossier, 'm.mjs'));

// Plus de date dans le code (report du 29/11/2026) : une date de test, fixée par la variable.
const OPEN_AT = Date.UTC(2027, 2, 21, 11, 0, 0);
const avant = OPEN_AT - 1000, apres = OPEN_AT;
const req = (chemin, cookie) => new Request('https://www.typ-1.site' + chemin, { headers: cookie ? { cookie } : {} });
const passe = (r) => r.headers.get('x-middleware-next') === '1';
const rideau = (r) => (r.headers.get('x-middleware-rewrite') || '').endsWith('/bientot.html');

delete process.env.TYP1_OPENING_AT;
assert.equal(dateOuverture(), null, 'sans variable : aucune date');
assert.ok(rideau(await gate(req('/'), Date.UTC(2030, 0, 1))), 'sans date : le rideau reste baissé, même en 2030');
assert.equal(dateOuverture({ TYP1_OPENING_AT: '2026-12-20T23:00:00Z' }), null, 'une date de 2026 est ignorée');
assert.equal(dateOuverture({ TYP1_OPENING_AT: 'demain' }), null, 'une date illisible est ignorée');
process.env.TYP1_OPENING_AT = new Date(OPEN_AT).toISOString();
assert.equal(dateOuverture(), OPEN_AT, 'une date de 2027 est prise en compte');
process.env.TYP1_PREVIEW_KEY = 'une longue phrase secrète du feu';
delete process.env.TYP1_OPEN_NOW;

assert.ok(rideau(await gate(req('/'), avant)), 'avant : le visiteur voit la page d\'attente');
assert.ok(rideau(await gate(req('/index.html'), avant)));
let r = await gate(req('/api/feu'), avant);
assert.equal(r.status, 503, 'avant : la recherche du feu est fermée (aucun coût)');
for (const p of ['/bientot.html', '/bientot.css', '/bientot.js', '/assets/typ1_poster.jpg', '/favicon.ico']) assert.ok(passe(await gate(req(p), avant)), p);
assert.ok(rideau(await gate(req('/?cle=mauvaise%20cle'), avant)), 'mauvaise clé : rideau');

r = await gate(req('/?cle=' + encodeURIComponent(process.env.TYP1_PREVIEW_KEY)), avant);
assert.equal(r.status, 303); assert.equal(r.headers.get('location'), 'https://www.typ-1.site/', 'la clé disparaît de l\'adresse');
const cookie = r.headers.get('set-cookie').split(';')[0];
assert.ok(!cookie.includes('phrase'), 'le cookie ne contient pas la clé en clair');
assert.ok(passe(await gate(req('/', cookie), avant)), 'avec le cookie : Ritukah entre');
assert.ok(passe(await gate(req('/api/feu', cookie), avant)), 'avec le cookie : le feu cherche');

process.env.TYP1_PREVIEW_KEY = 'court';
assert.ok(rideau(await gate(req('/', cookie), avant)), 'clé trop courte : personne n\'entre');

assert.ok(passe(await gate(req('/'), apres)), 'à la date fixée : ouvert à tous');
assert.ok(passe(await gate(req('/api/feu'), apres)));
process.env.TYP1_OPEN_NOW = '1';
assert.ok(passe(await gate(req('/'), avant)), 'ouverture anticipée');
console.log('Tous les tests du rideau passent.');
