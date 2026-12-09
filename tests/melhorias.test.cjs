const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const prefix = script.slice(0, script.indexOf('/* ---------- runner de testes ---------- */'));
function element(tag) { return {tagName:tag.toUpperCase(), children:[], appendChild(x){this.children.push(x)}, setAttribute(k,v){this[k]=v}}; }
const context = vm.createContext({ TextEncoder, TextDecoder, URL, Date, Math, crypto: require('node:crypto').webcrypto, document:{createElement:element} });
vm.runInContext(prefix + '\nglobalThis.lib = lib;', context);
test('pomodoro calcula tempo decorrido e alcança a próxima fase', () => {
 const state = context.lib.pomodoroAtualizar({fase:'foco', ciclos:0, total:60, fim:60000}, 125000, {foco:1, curta:1, longa:2, aCadaLonga:4});
 assert.equal(state.fase, 'foco'); assert.equal(state.ciclos, 1); assert.equal(state.restante,55);
});
test('campos têm rótulos associados', () => {
 const start = script.indexOf('const ui = {'); const end = script.indexOf('/* ----------', start);
 vm.runInContext(script.slice(start,end) + '\nglobalThis.ui=ui;',context);
 const campo = context.ui.campo('Peso'); const label = campo.wrapper.children[0];
 assert.ok(campo.id); assert.equal(label.htmlFor, campo.id);
});

