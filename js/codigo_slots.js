/* ============================================================
 * codigo_slots.js — transforma o código-solução de uma missão em
 * linhas com "espaços" (peças de encaixe) para o aluno completar.
 * Quanto menos ajuda a fase dá, mais espaços aparecem.
 * Sem DOM (testável no Node).
 * ============================================================ */

const CONST = {
  HIGH: ['HIGH', 'LOW'], LOW: ['HIGH', 'LOW'],
  OUTPUT: ['OUTPUT', 'INPUT', 'INPUT_PULLUP'], INPUT: ['OUTPUT', 'INPUT', 'INPUT_PULLUP'], INPUT_PULLUP: ['OUTPUT', 'INPUT', 'INPUT_PULLUP'],
};
const FUNCOES_PINO = /\b(pinMode|digitalWrite|digitalRead|analogWrite|analogRead|tone|noTone|attach|pulseIn)\s*\(\s*$/;

/* pseudo-aleatório estável (mesmas opções toda vez) */
function embaralhar(lista, semente) {
  const a = [...lista]; let s = semente || 7;
  for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function opcoesNumero(n, ehPino, semente) {
  const v = +n;
  let cand;
  if (ehPino) cand = [v, v - 1, v + 1, v + 2].filter((x) => x >= 2 && x <= 13);
  else if (v === 0) cand = [0, 1, 10];
  else if (v === 1) cand = [1, 0, 2];
  else cand = [v, v * 2, Math.max(1, Math.round(v / 2)), v + (v >= 100 ? 100 : 10)];
  return embaralhar([...new Set(cand.map(String))].slice(0, 4), semente);
}

/** Candidatos a espaço numa linha: números e constantes, fora de textos e de listas {..}. */
function candidatos(linha) {
  const out = [];
  if (/^\s*#/.test(linha) || /^\s*\{/.test(linha) || /=\s*\{/.test(linha)) return out;
  const re = /"[^"]*"|'[^']*'|\b(0x[0-9A-Fa-f]+|\d+|HIGH|LOW|OUTPUT|INPUT_PULLUP|INPUT|A[0-5])\b/g;
  let m;
  while ((m = re.exec(linha))) {
    if (!m[1] || m[1].startsWith('0x')) continue;
    const antes = linha.slice(0, m.index);
    if (/\[\s*$/.test(antes)) continue;                  // índice de vetor
    if (/\b(int|long|byte)\s+\w+\s*\[\s*\d*\s*\]?\s*$/.test(antes)) continue;
    if (/lcd\s*\(\s*$|LiquidCrystal_I2C/.test(antes)) continue;
    if (/Serial\.begin\s*\(\s*$/.test(antes)) continue;  // 9600 não é o foco
    const ehPino = FUNCOES_PINO.test(antes) || /^\s*(int|const int)\s+\w*(pino|led|botao|trig|echo|buzzer)\w*\s*=\s*$/i.test(antes);
    out.push({ ini: m.index, fim: m.index + m[1].length, valor: m[1], ehPino });
  }
  return out;
}

/**
 * @param solucao código completo
 * @param quantos máximo de espaços
 * @param painel [{codigo, explica, icone}] explicações do MIDE por linha
 * @returns [{ partes: [texto | {certo, opcoes}], explica, icone, recuo }]
 */
export function gerarLinhas(solucao, quantos, painel = []) {
  const linhas = solucao.replace(/\s+$/, '').split('\n');
  const todos = [];
  linhas.forEach((l, li) => candidatos(l).forEach((c) => todos.push({ ...c, li })));
  // prioridade: linhas que o MIDE explica, uma por linha, espalhadas pelo código
  const explicadas = new Set(painel.map((p) => p.codigo.trim()));
  const porLinha = new Map();
  for (const c of todos) if (!porLinha.has(c.li)) porLinha.set(c.li, c);
  let escolhidos = [...porLinha.values()].sort((a, b) => (explicadas.has(linhas[b.li].trim()) - explicadas.has(linhas[a.li].trim())) || a.li - b.li);
  escolhidos = escolhidos.slice(0, quantos);
  // completa com mais espaços nas mesmas linhas se sobrar vaga
  for (const c of todos) { if (escolhidos.length >= quantos) break; if (!escolhidos.includes(c)) escolhidos.push(c); }
  const marcados = new Map();
  for (const c of escolhidos) { if (!marcados.has(c.li)) marcados.set(c.li, []); marcados.get(c.li).push(c); }

  return linhas.map((l, li) => {
    const exp = painel.find((p) => p.codigo.trim() === l.trim());
    const recuo = l.match(/^\s*/)[0];
    const corpo = l.slice(recuo.length);
    const cs = (marcados.get(li) || []).sort((a, b) => a.ini - b.ini);
    const partes = [];
    let pos = recuo.length;
    cs.forEach((c, j) => {
      partes.push(l.slice(pos, c.ini));
      const opcoes = CONST[c.valor] ? CONST[c.valor].filter((x) => x !== 'INPUT_PULLUP' || c.valor !== 'HIGH')
        : /^A[0-5]$/.test(c.valor) ? ['A0', 'A1', 'A2', 'A3'] : opcoesNumero(c.valor, c.ehPino, li * 31 + j);
      partes.push({ certo: c.valor, opcoes: opcoes.includes(c.valor) ? opcoes : [c.valor, ...opcoes].slice(0, 4), ehPino: c.ehPino });
      pos = c.fim;
    });
    partes.push(l.slice(pos));
    return { partes: partes.filter((p) => p !== ''), explica: exp?.explica || null, icone: exp?.icone || iconePadrao(corpo), recuo, texto: l };
  });
}

/** Ícone do MIDE para linhas sem ícone próprio (mesma ideia de resolverIcone). */
export function iconePadrao(c) {
  let m;
  if ((m = /^pinMode\((\d+),\s*(OUTPUT|INPUT|INPUT_PULLUP)/.exec(c))) return `pino_d${m[1]}_${m[2] === 'OUTPUT' ? 'out' : 'in'}.png`;
  if ((m = /^digitalWrite\((\d+)/.exec(c))) return `pino_d${m[1]}_out.png`;
  if ((m = /digitalRead\((\d+)/.exec(c))) return `pino_d${m[1]}_in.png`;
  if (/^delay/.test(c)) return 'missao2_relogio.png';
  if (/^if|^} else/.test(c)) return 'icone_if.png';
  if (/^Serial\.begin/.test(c)) return 'icone_serial_begin.png';
  if (/^Serial\.println/.test(c)) return 'icone_serial_println.png';
  if (/^Serial\.print/.test(c)) return 'icone_serial_print.png';
  if (/\.attach|\.write\(|Servo/.test(c)) return 'icone_servo_motor.png';
  if (/^lcd\./.test(c)) return 'icone_tela.png';
  if (/pulseIn/.test(c)) return 'icone_sensor_ultrassonico.png';
  if (/^(int|long)\s/.test(c)) return 'icone_variavel_int.png';
  if (/analogWrite/.test(c)) return 'missao4_analogwrite.png';
  return null;
}

/** Junta as linhas com os valores escolhidos (null = vazio) em código. */
export function montarCodigo(linhas, valores) {
  let k = 0;
  return linhas.map((l) => l.recuo + l.partes.map((p) => (typeof p === 'string' ? p : (valores[k++] ?? p.certo))).join('')).join('\n') + '\n';
}
