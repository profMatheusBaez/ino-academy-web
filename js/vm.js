/* ============================================================
 * vm.js — simulador do Arduino Uno no navegador
 * ------------------------------------------------------------
 * O C++ do aluno é traduzido pelo compilador da MIDE EDU
 * (mide_compilador.js, o mesmo da IDE) para bytecode, e esta
 * máquina executa o bytecode — é a tradução em JavaScript do
 * firmware mide_vm.ino. O "hardware" (pinos, botão, sensor,
 * servo, buzzer, LCD, Serial) é um objeto simples que a tela lê.
 * ============================================================ */
import './mide_compilador.js';

const OP = { HALT: 0x00, PUSHB: 0x01, PUSHW: 0x02, PUSHL: 0x03, POP: 0x04, DUP: 0x05,
  LDG: 0x06, STG: 0x07, LDL: 0x08, STL: 0x09, LDGA: 0x0A, STGA: 0x0B, LDLA: 0x0C, STLA: 0x0D,
  ADD: 0x10, SUB: 0x11, MUL: 0x12, DIV: 0x13, MOD: 0x14, NEG: 0x15, AND: 0x16, OR: 0x17,
  XOR: 0x18, NOT: 0x19, SHL: 0x1A, SHR: 0x1B, LNOT: 0x1C, EQ: 0x1D, NE: 0x1E, LT: 0x1F,
  LE: 0x20, GT: 0x21, GE: 0x22, SAR: 0x23, C8: 0x24, CU8: 0x25, C16: 0x26, CU16: 0x27, TOBOOL: 0x28,
  JMP: 0x30, JZ: 0x31, JNZ: 0x32, CALL: 0x33, ENTER: 0x34, RET: 0x35, RETV: 0x36,
  SYS: 0x40, PRINTS: 0x41, PRINTI: 0x42, PRINTNL: 0x43, LINE: 0x44, ARRINIT: 0x45, SWAP: 0x46 };
const SYS = {};
['PINMODE', 'DWRITE', 'DREAD', 'AREAD', 'AWRITE', 'DELAY', 'DELAYUS', 'MILLIS', 'MICROS', 'PULSEIN',
  'PULSEIN3', 'TONE', 'TONE3', 'NOTONE', 'MAP', 'CONSTRAIN', 'ABS', 'MIN', 'MAX', 'RANDOM1', 'RANDOM2',
  'RANDSEED', 'SBEGIN', 'SAVAIL', 'SREAD', 'SVATTACH', 'SVWRITE', 'SVREAD', 'SVDETACH', 'LCDNEW',
  'LCDINIT', 'LCDBL', 'LCDNOBL', 'LCDCLEAR', 'LCDCURSOR', 'LCDHOME', 'SEND', 'SVATTACH4', 'SPEEK',
  'SPARSEINT', 'SFLUSH', 'SVWRITEUS', 'LCDDISPLAY', 'LCDNODISPLAY', 'LCDBLINK', 'LCDNOBLINK',
  'LCDCURSORON', 'LCDCURSOROFF', 'SHIFTOUT', 'SQRT'].forEach((n, i) => { SYS[i + 1] = n; });
const MEMCELLS = 224;

export function compilar(codigo) { return globalThis.MideCompilador.compilar(codigo); }

/** Hardware simulado. `entradas` é preenchido pela tela (botão, potenciômetro, distância). */
export function novoHardware() {
  return {
    modo: {}, valor: {}, pwm: {},           // por número de pino (0..19)
    tom: {}, servo: [], lcd: null, serial: '',
    entradas: { digital: {}, analog: {}, distanciaCm: {} },   // digital[pino]=0/1 (lido), analog[pino]=0..1023, distanciaCm[echo]=cm
  };
}

export class Arduino {
  constructor(bytes, hw = novoHardware()) {
    this.b = bytes; this.hw = hw;
    this.mem = new Int32Array(MEMCELLS);
    this.us = 0;                 // tempo simulado em microssegundos
    this.dormeAte = 0;
    this.erro = null; this.linha = 0;
    const w = (a) => bytes[a] | (bytes[a + 1] << 8);
    this.cab = { init: w(6), setup: w(8), loop: w(10), globais: w(12) };
    this.sp = this.cab.globais;
    this.fase = 'init';          // init -> setup -> loop
    this.iniciar(this.cab.init);
  }
  rB(a) { return this.b[a]; }
  rW(a) { return this.b[a] | (this.b[a + 1] << 8); }
  rL(a) { return (this.b[a] | (this.b[a + 1] << 8) | (this.b[a + 2] << 16) | (this.b[a + 3] << 24)) | 0; }
  push(v) { if (this.sp >= MEMCELLS) throw new Error('memória cheia'); this.mem[this.sp++] = v | 0; }
  pop() { if (this.sp <= this.cab.globais) throw new Error('pilha vazia'); return this.mem[--this.sp]; }
  iniciar(end) { this.pc = end; this.prof = 0; this.chamadas = []; this.fp = this.sp; }

  /** Roda até o tempo simulado chegar em `ateUs` (ou até um erro). */
  rodarAte(ateUs, limite = 400000) {
    if (this.erro) return;
    let passos = 0;
    try {
      while (this.us < ateUs && passos < limite) {
        if (this.dormeAte > this.us) { this.us = Math.min(this.dormeAte, ateUs); continue; }
        this.passo(); passos++;
        this.us += 1;              // ~1 µs por instrução: o bastante para millis() andar sem delay
      }
    } catch (e) { this.erro = { linha: this.linha, msg: e.message }; }
  }
  terminouFuncao() {
    if (this.fase === 'init') { this.fase = 'setup'; this.iniciar(this.cab.setup); }
    else { this.fase = 'loop'; this.iniciar(this.cab.loop); }
  }
  passo() {
    const op = this.rB(this.pc++);
    let a, b, w, n;
    switch (op) {
      case OP.HALT: this.dormeAte = Infinity; break;
      case OP.PUSHB: this.push((this.rB(this.pc) << 24) >> 24); this.pc += 1; break;
      case OP.PUSHW: this.push((this.rW(this.pc) << 16) >> 16); this.pc += 2; break;
      case OP.PUSHL: this.push(this.rL(this.pc)); this.pc += 4; break;
      case OP.POP: this.pop(); break;
      case OP.DUP: a = this.pop(); this.push(a); this.push(a); break;
      case OP.SWAP: b = this.pop(); a = this.pop(); this.push(b); this.push(a); break;
      case OP.LDG: w = this.rW(this.pc); this.pc += 2; this.push(this.mem[w]); break;
      case OP.STG: w = this.rW(this.pc); this.pc += 2; this.mem[w] = this.pop(); break;
      case OP.LDL: w = this.fp + this.rB(this.pc); this.pc += 1; this.push(this.mem[w]); break;
      case OP.STL: w = this.fp + this.rB(this.pc); this.pc += 1; this.mem[w] = this.pop(); break;
      case OP.LDGA: case OP.LDLA: {
        const base = op === OP.LDGA ? this.rW(this.pc) : this.fp + this.rB(this.pc);
        this.pc += op === OP.LDGA ? 2 : 1; n = this.rW(this.pc); this.pc += 2;
        a = this.pop(); if (a < 0 || a >= n) throw new Error('posição fora do vetor');
        this.push(this.mem[base + a]); break;
      }
      case OP.STGA: case OP.STLA: {
        const base = op === OP.STGA ? this.rW(this.pc) : this.fp + this.rB(this.pc);
        this.pc += op === OP.STGA ? 2 : 1; n = this.rW(this.pc); this.pc += 2;
        b = this.pop(); a = this.pop(); if (a < 0 || a >= n) throw new Error('posição fora do vetor');
        this.mem[base + a] = b; break;
      }
      case OP.ADD: b = this.pop(); a = this.pop(); this.push(a + b); break;
      case OP.SUB: b = this.pop(); a = this.pop(); this.push(a - b); break;
      case OP.MUL: b = this.pop(); a = this.pop(); this.push(Math.imul(a, b)); break;
      case OP.DIV: b = this.pop(); a = this.pop(); if (!b) throw new Error('divisão por zero'); this.push(Math.trunc(a / b)); break;
      case OP.MOD: b = this.pop(); a = this.pop(); if (!b) throw new Error('divisão por zero'); this.push(a % b); break;
      case OP.NEG: this.push(-this.pop()); break;
      case OP.AND: b = this.pop(); a = this.pop(); this.push(a & b); break;
      case OP.OR: b = this.pop(); a = this.pop(); this.push(a | b); break;
      case OP.XOR: b = this.pop(); a = this.pop(); this.push(a ^ b); break;
      case OP.NOT: this.push(~this.pop()); break;
      case OP.SHL: b = this.pop(); a = this.pop(); this.push(a << b); break;
      case OP.SHR: b = this.pop(); a = this.pop(); this.push(a >>> b); break;
      case OP.SAR: b = this.pop(); a = this.pop(); this.push(a >> b); break;
      case OP.LNOT: this.push(this.pop() ? 0 : 1); break;
      case OP.EQ: b = this.pop(); a = this.pop(); this.push(a === b ? 1 : 0); break;
      case OP.NE: b = this.pop(); a = this.pop(); this.push(a !== b ? 1 : 0); break;
      case OP.LT: b = this.pop(); a = this.pop(); this.push(a < b ? 1 : 0); break;
      case OP.LE: b = this.pop(); a = this.pop(); this.push(a <= b ? 1 : 0); break;
      case OP.GT: b = this.pop(); a = this.pop(); this.push(a > b ? 1 : 0); break;
      case OP.GE: b = this.pop(); a = this.pop(); this.push(a >= b ? 1 : 0); break;
      case OP.C8: this.push((this.pop() << 24) >> 24); break;
      case OP.CU8: this.push(this.pop() & 0xff); break;
      case OP.C16: this.push((this.pop() << 16) >> 16); break;
      case OP.CU16: this.push(this.pop() & 0xffff); break;
      case OP.TOBOOL: this.push(this.pop() ? 1 : 0); break;
      case OP.JMP: this.pc = this.rW(this.pc); break;
      case OP.JZ: w = this.rW(this.pc); this.pc += 2; if (!this.pop()) this.pc = w; break;
      case OP.JNZ: w = this.rW(this.pc); this.pc += 2; if (this.pop()) this.pc = w; break;
      case OP.CALL: {
        w = this.rW(this.pc); const nargs = this.rB(this.pc + 2); this.pc += 3;
        if (this.chamadas.length >= 20) throw new Error('chamadas demais');
        this.chamadas.push({ pc: this.pc, fp: this.fp }); this.fp = this.sp - nargs; this.pc = w; break;
      }
      case OP.ENTER: { const t = this.rB(this.pc); this.pc += 1; while (this.sp < this.fp + t) this.push(0); break; }
      case OP.RET: case OP.RETV: {
        a = op === OP.RETV ? this.pop() : 0;
        this.sp = this.fp;
        if (!this.chamadas.length) { this.terminouFuncao(); break; }
        const q = this.chamadas.pop(); this.pc = q.pc; this.fp = q.fp;
        if (op === OP.RETV) this.push(a);
        break;
      }
      case OP.SYS: this.sys(SYS[this.rB(this.pc++)]); break;
      case OP.PRINTS: {
        w = this.rW(this.pc); const fl = this.rB(this.pc + 2); this.pc += 3;
        let s = ''; for (;;) { const c = this.rB(w++); if (!c) break; s += String.fromCharCode(c); }
        this.escrever(s + (fl & 1 ? '\n' : ''), fl); break;
      }
      case OP.PRINTI: {
        const fl = this.rB(this.pc++); a = this.pop(); const t = (fl >> 2) & 7;
        const s = t === 1 ? String.fromCharCode(a & 255) : t === 2 ? (a >>> 0).toString(16).toUpperCase()
          : t === 3 ? (a >>> 0).toString(2) : t === 4 ? (a >>> 0).toString(8) : String(a);
        this.escrever(s + (fl & 1 ? '\n' : ''), fl); break;
      }
      case OP.PRINTNL: { const fl = this.rB(this.pc++); this.escrever('\n', fl); break; }
      case OP.LINE: this.linha = this.rW(this.pc); this.pc += 2; break;
      case OP.ARRINIT: {
        const dest = this.rW(this.pc), cont = this.rW(this.pc + 2), tam = this.rB(this.pc + 4); this.pc += 5;
        for (let i = 0; i < cont; i++) {
          a = tam === 1 ? (this.rB(this.pc) << 24) >> 24 : tam === 2 ? (this.rW(this.pc) << 16) >> 16 : this.rL(this.pc);
          this.pc += tam; this.mem[dest + i] = a;
        }
        break;
      }
      default: throw new Error('bytecode inválido');
    }
  }
  escrever(s, flags) {
    const hw = this.hw;
    if (flags & 2) {          // LCD
      const L = hw.lcd; if (!L) throw new Error('o LCD não foi criado');
      for (const ch of s) {
        if (ch === '\n') continue;
        if (L.col < 16) { const r = L.linhas[L.lin]; L.linhas[L.lin] = r.slice(0, L.col) + ch + r.slice(L.col + 1); }
        L.col++;
      }
    } else { hw.serial = (hw.serial + s).slice(-2000); }
  }
  sys(nome) {
    const hw = this.hw; let a, b, c, d, e;
    switch (nome) {
      case 'PINMODE': b = this.pop(); a = this.pop(); hw.modo[a] = b; if (b === 2 && hw.valor[a] === undefined) hw.valor[a] = 1; break;
      case 'DWRITE': b = this.pop(); a = this.pop(); hw.valor[a] = b ? 1 : 0; hw.pwm[a] = b ? 255 : 0; break;
      case 'DREAD': a = this.pop(); this.push(this.lerDigital(a)); break;
      case 'AREAD': a = this.pop(); if (a < 14) a += 14; this.push(hw.entradas.analog[a] ?? 0); this.us += 100; break;
      case 'AWRITE': b = this.pop(); a = this.pop(); hw.pwm[a] = Math.max(0, Math.min(255, b)); hw.valor[a] = b > 0 ? 1 : 0; break;
      case 'DELAY': a = this.pop(); if (a > 0) this.dormeAte = this.us + a * 1000; break;
      case 'DELAYUS': a = this.pop(); if (a > 0) this.us += a; break;
      case 'MILLIS': this.push(Math.floor(this.us / 1000)); break;
      case 'MICROS': this.push(Math.floor(this.us)); break;
      case 'PULSEIN': case 'PULSEIN3': {
        if (nome === 'PULSEIN3') this.pop();
        b = this.pop(); a = this.pop();
        const cm = hw.entradas.distanciaCm[a];
        const trigOk = hw.entradas.trigOk?.[a];
        const dur = cm !== undefined && trigOk !== false ? Math.round(cm * 58) : 0;
        this.us += dur || 1000; this.push(dur); break;
      }
      case 'TONE': b = this.pop(); a = this.pop(); hw.tom[a] = { freq: b, ate: Infinity }; break;
      case 'TONE3': c = this.pop(); b = this.pop(); a = this.pop(); hw.tom[a] = { freq: b, ate: this.us + c * 1000 }; break;
      case 'NOTONE': a = this.pop(); delete hw.tom[a]; break;
      case 'MAP': e = this.pop(); d = this.pop(); c = this.pop(); b = this.pop(); a = this.pop();
        if (c === b) throw new Error('map com faixa vazia'); this.push(Math.trunc((a - b) * (e - d) / (c - b)) + d); break;
      case 'CONSTRAIN': c = this.pop(); b = this.pop(); a = this.pop(); this.push(a < b ? b : a > c ? c : a); break;
      case 'ABS': a = this.pop(); this.push(Math.abs(a)); break;
      case 'MIN': b = this.pop(); a = this.pop(); this.push(Math.min(a, b)); break;
      case 'MAX': b = this.pop(); a = this.pop(); this.push(Math.max(a, b)); break;
      case 'RANDOM1': a = this.pop(); this.push(Math.floor(Math.random() * a)); break;
      case 'RANDOM2': b = this.pop(); a = this.pop(); this.push(a + Math.floor(Math.random() * (b - a))); break;
      case 'RANDSEED': this.pop(); break;
      case 'SBEGIN': this.pop(); hw.serialLigada = true; break;
      case 'SAVAIL': case 'SREAD': case 'SPEEK': case 'SPARSEINT': this.push(nome === 'SREAD' || nome === 'SPEEK' ? -1 : 0); break;
      case 'SFLUSH': case 'SEND': break;
      case 'SVATTACH': b = this.pop(); a = this.pop(); hw.servo[a] = { pino: b, angulo: hw.servo[a]?.angulo ?? 90 }; break;
      case 'SVATTACH4': this.pop(); this.pop(); b = this.pop(); a = this.pop(); hw.servo[a] = { pino: b, angulo: 90 }; break;
      case 'SVWRITE': b = this.pop(); a = this.pop(); if (hw.servo[a]) hw.servo[a].angulo = Math.max(0, Math.min(180, b)); break;
      case 'SVWRITEUS': b = this.pop(); a = this.pop(); if (hw.servo[a]) hw.servo[a].angulo = Math.round((b - 544) * 180 / 1856); break;
      case 'SVREAD': a = this.pop(); this.push(hw.servo[a]?.angulo ?? 0); break;
      case 'SVDETACH': a = this.pop(); if (hw.servo[a]) hw.servo[a].pino = -1; break;
      case 'LCDNEW': this.pop(); this.pop(); this.pop(); hw.lcd = { linhas: [' '.repeat(16), ' '.repeat(16)], lin: 0, col: 0, luz: false, ligado: true }; break;
      case 'LCDINIT': break;
      case 'LCDBL': hw.lcd.luz = true; break;
      case 'LCDNOBL': hw.lcd.luz = false; break;
      case 'LCDCLEAR': hw.lcd.linhas = [' '.repeat(16), ' '.repeat(16)]; hw.lcd.lin = 0; hw.lcd.col = 0; this.us += 2000; break;
      case 'LCDCURSOR': b = this.pop(); a = this.pop(); hw.lcd.col = a; hw.lcd.lin = Math.max(0, Math.min(1, b)); break;
      case 'LCDHOME': hw.lcd.col = 0; hw.lcd.lin = 0; break;
      case 'LCDDISPLAY': hw.lcd.ligado = true; break;
      case 'LCDNODISPLAY': hw.lcd.ligado = false; break;
      case 'LCDBLINK': case 'LCDNOBLINK': case 'LCDCURSORON': case 'LCDCURSOROFF': break;
      case 'SHIFTOUT': this.pop(); this.pop(); this.pop(); this.pop(); break;
      case 'SQRT': a = this.pop(); this.push(a < 0 ? 0 : Math.floor(Math.sqrt(a))); break;
      default: throw new Error('comando desconhecido');
    }
  }
  lerDigital(p) {
    const hw = this.hw;
    if (p in hw.entradas.digital) return hw.entradas.digital[p];
    if (hw.modo[p] === 2) return 1;          // INPUT_PULLUP sem nada ligado: HIGH
    if (hw.modo[p] === 1) return hw.valor[p] || 0;
    return 0;
  }
}

/** Atalho: compila e cria a máquina. Devolve { ok, arduino, erros }. */
export function criarArduino(codigo, hw) {
  const r = compilar(codigo);
  if (!r.ok) return { ok: false, erros: r.erros };
  return { ok: true, arduino: new Arduino(r.bytes, hw) };
}
