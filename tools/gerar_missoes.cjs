/* Gera js/conteudo/missoes.js a partir do dados.js do MIDE EDU (mesmo currículo do Ino Academy).
 * Uso: node tools/gerar_missoes.cjs ../mide-edu/js/dados.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(process.argv[2], 'utf8') + '\n;globalThis.__out = FASES;';
const ctx = {}; vm.createContext(ctx); vm.runInContext(src, ctx);
const out = ctx.__out.map((f) => ({
  id: f.id, setor: f.setor, nome: f.nome, objetivo: f.objetivo, aviso: f.aviso || null, dica: f.dica || null,
  kit: f.kit, solucao: f.solucao, conceito: f.conceito || null,
  linhas: (f.secoes || []).flatMap((s) => s.linhas.map((l) => ({ codigo: l.codigo, explica: l.explicacao, icone: l.icone ? l.icone.img : null }))),
}));
const destino = path.join(__dirname, '../js/conteudo/missoes.js');
fs.writeFileSync(destino, '/* GERADO por tools/gerar_missoes.cjs a partir do dados.js do MIDE EDU — não edite à mão. */\nexport const MISSOES = ' + JSON.stringify(out, null, 1) + ';\n');
console.log(out.length, 'missões ->', destino);
