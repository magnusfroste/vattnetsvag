/* verify.cjs – kontrollerar Vattnets vägs faktaunderlag, svarslogik och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.VV;
const fel = [];

const FACIT = [
  ['Salt', 'Sand', 'Grus'], ['Olja', 'Socker', 'Plastbit'],
  ['Det sprids som små partiklar i vattnet', 'Det försvinner helt', 'Det blir sand'],
  ['Syre som är löst i vattnet', 'Syre som ligger som bubblor på botten', 'Syre som fisken gör själv'],
  ['I varmt vatten', 'I kallt vatten', 'I is'],
  ['Vatten och lösta mineraler', 'Sandkorn', 'Luft'],
  ['Upp genom stjälken till bladen', 'Ner tillbaka till rötterna', 'Det stannar i roten'],
  ['Det avdunstar genom bladen', 'Det blir socker', 'Det fryser'],
  ['Många ämnen löser sig i vattnet', 'Vattnet är tungt', 'Vattnet är kallt'],
  ['De sprids med vattnet till grundvattnet', 'De stannar alltid där de spilldes', 'De försvinner av sig själva'],
  ['Vatten', 'Socker', 'Salt'],
  ['Socker och syre', 'Sand och grus', 'Luftbubblor'],
  ['Njurarna', 'Hjärtat', 'Lungorna'],
  ['Genom urin, svett och utandning', 'Bara genom urin', 'Bara genom huden'],
  ['Kroppen har förlorat vatten och behöver fylla på', 'Kroppen har fått för mycket vatten', 'Kroppen behöver socker']
];
const RATT = [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

const alla = [];
D.nivaer.forEach((nv, ni) => {
  if (nv.uppgifter.length !== 5) fel.push(`nivå ${ni + 1}: ${nv.uppgifter.length} uppgifter, väntat 5`);
  nv.uppgifter.forEach((u, ui) => {
    alla.push(u);
    const i = ni * 5 + ui;
    if (u.svar.length !== 3) fel.push(`uppgift ${i + 1}: ${u.svar.length} svar`);
    if (u.ratt !== RATT[i]) fel.push(`uppgift ${i + 1}: rätt index ${u.ratt}, väntat ${RATT[i]}`);
    if (JSON.stringify(u.svar) !== JSON.stringify(FACIT[i])) fel.push(`uppgift ${i + 1}: svaren stämmer inte med facit`);
    if (new Set(u.svar).size !== u.svar.length) fel.push(`uppgift ${i + 1}: dubbelt svar`);
    const ratt = u.svar[u.ratt];
    if (u.q.toLowerCase().includes(ratt.toLowerCase())) fel.push(`uppgift ${i + 1}: svaret står i frågan`);
    if (!u.bra || u.bra.length < 25) fel.push(`uppgift ${i + 1}: förklaringen för kort`);
    if (!u.fel2 || u.fel2.length < 20) fel.push(`uppgift ${i + 1}: fel-förklaringen för kort`);
    if (!/^[A-ZÅÄÖ]/.test(u.q) || !u.q.trim().endsWith('?')) fel.push(`uppgift ${i + 1}: frågan är inte en fråga`);
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);

/* rösttäckning: varje mening appen säger ska ha en mp3-fil */
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));
const lines = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const sag = new Set(Object.values(D.FRASER));
D.nivaer.forEach((nv) => {
  sag.add(nv.intro); sag.add(nv.fel1);
  nv.uppgifter.forEach((u) => { sag.add(u.q); sag.add(u.bra); sag.add(u.fel2); });
});
sag.forEach((t) => { if (!ROST[t]) fel.push(`saknar mp3: ${t.slice(0, 60)}`); });
Object.keys(ROST).forEach((t) => { if (!sag.has(t)) fel.push(`mp3 utan mening: ${t.slice(0, 60)}`); });
if (stemmer.length !== Object.keys(ROST).length) fel.push('stemmer.json och lines.js är olika stora');
const mp3 = fs.readdirSync(path.join(__dirname, 'public/ljud')).filter((f) => f.endsWith('.mp3'));
Object.values(ROST).forEach((id) => { if (!mp3.includes(id + '.mp3')) fel.push(`fil saknas: ${id}.mp3`); });

/* ingen talsyntes någonstans i koden */
['public/app.js', 'public/index.html', 'public/data.js'].forEach((f) => {
  const txt = fs.readFileSync(path.join(__dirname, f), 'utf8');
  if (txt.includes('speechSynthesis')) fel.push(`${f} innehåller speechSynthesis`);
});

/* Lgr22-citatet ordagrant i index.html */
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const citat = 'Vatten som lösningsmedel och transportör av ämnen, till exempel i mark, växter och människokroppen.';
if (!html.includes(citat)) fel.push('Lgr22-citatet står inte ordagrant i index.html');
if (!html.includes('KE.7-9.1.3')) fel.push('Lgr22-koden saknas i index.html');
if (!html.includes('kotten.js')) fel.push('kotten.js saknas');

console.log(fel.length ? 'FEL:\n' + fel.join('\n') : `0 fel – ${alla.length} uppgifter, ${Object.keys(ROST).length} röster`);
process.exit(fel.length ? 1 : 0);
