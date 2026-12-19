/* realce.js — cores do código no estilo do VS Code (tema Dark+). */
const PALAVRAS = new Set(['void', 'int', 'long', 'float', 'bool', 'boolean', 'char', 'byte', 'unsigned', 'const', 'true', 'false']);
const CONTROLE = new Set(['if', 'else', 'for', 'while', 'do', 'return', 'break', 'switch', 'case', 'default']);
const CONSTANTES = new Set(['HIGH', 'LOW', 'OUTPUT', 'INPUT', 'INPUT_PULLUP', 'A0', 'A1', 'A2', 'A3', 'A4', 'A5']);
const TIPOS = new Set(['Servo', 'LiquidCrystal_I2C', 'Serial', 'String']);
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Devolve HTML com <span class="c-..."> para cada pedaço do texto. */
export function realcar(texto) {
  const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(#\w+)|(<[\w.]+\.h>)|(\b0x[0-9a-fA-F]+\b|\b\d+\b)|([A-Za-z_]\w*)(\s*\()?|(\s+)|(.)/gm;
  let out = '', m;
  while ((m = re.exec(texto))) {
    const [tudo, com, str, dir, inc, num, id, abre, esp] = m;
    if (com) out += `<span class="c-com">${esc(com)}</span>`;
    else if (str) out += `<span class="c-str">${esc(str)}</span>`;
    else if (dir) out += `<span class="c-ctl">${esc(dir)}</span>`;
    else if (inc) out += `<span class="c-str">${esc(inc)}</span>`;
    else if (num) out += `<span class="c-num">${num}</span>`;
    else if (id) {
      const cls = CONTROLE.has(id) ? 'c-ctl' : PALAVRAS.has(id) ? 'c-kw' : CONSTANTES.has(id) ? 'c-const'
        : TIPOS.has(id) ? 'c-tipo' : abre ? 'c-fn' : 'c-var';
      out += `<span class="${cls}">${id}</span>` + (abre ? esc(abre) : '');
    } else if (esp) out += esp;
    else out += `<span class="c-pont">${esc(tudo)}</span>`;
  }
  return out;
}
