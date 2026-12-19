/* ============================================================
 * unidades.js — transforma cada missão do Ino Academy/MIDE numa
 * unidade de 5 fases: Conheça → Faça igual → Varie → Sem ajuda → Desafio.
 * A Missão 1 (led_1) continua feita à mão em led_1.js.
 * Sem DOM: testável no Node.
 * ============================================================ */
import { MISSOES } from './missoes.js';
import { UNIDADE as LED_1, MODULOS } from './led_1.js';

export { MODULOS };

/* Slide de apresentação de cada módulo (primeira missão do módulo) */
const APRESENTA = {
  led: null,
  botao: { comp: 'button', titulo: 'Botão', sentido: 'interruptor de apertar', zona: 'entrada',
    oque: 'Uma peça que fecha o caminho da energia **enquanto está pressionada**.',
    como: 'O Arduino **lê** o pino: pressionado = **LOW**, solto = **HIGH** (com pull-up).',
    para: 'Dar uma ordem ao Arduino: ligar, contar, tocar.', exemplo: 'campainha de casa, botão do elevador' },
  pot: { comp: 'pot', titulo: 'Potenciômetro', sentido: 'botão de girar', zona: 'entrada',
    oque: 'Um botão que gira e muda a energia aos poucos.',
    como: 'O Arduino lê de **0** (todo para um lado) até **1023** (todo para o outro).',
    para: 'Escolher um valor: volume, brilho, velocidade.', exemplo: 'botão de volume do rádio' },
  us: { comp: 'sensor', titulo: 'Sensor ultrassônico', sentido: 'medidor de distância', zona: 'entrada',
    oque: 'Um sensor que manda um som que não escutamos e espera o **eco** voltar.',
    como: 'Quanto mais longe a mão, mais o eco demora. O Arduino transforma o tempo em **centímetros**.',
    para: 'Saber se algo está perto: alarme, robô que desvia.', exemplo: 'sensor de ré do carro' },
  buzzer: { comp: 'buzzer', titulo: 'Buzzer', sentido: 'alto-falante pequeno', zona: 'saida',
    oque: 'Uma peça que vibra e faz **som**.',
    como: 'O Arduino liga e desliga o pino muito rápido. Mais vezes por segundo (**Hz**) = som mais agudo.',
    para: 'Avisar com som: alarme, bip, música.', exemplo: 'bip do micro-ondas' },
  servo: { comp: 'servo', titulo: 'Servo motor', sentido: 'motor que para no ângulo', zona: 'saida',
    oque: 'Um motor que gira o braço até um **ângulo** e fica parado lá.',
    como: 'O código manda um número de **0°** a **180°** e o braço vai até ele.',
    para: 'Mexer coisas: cancela, braço de robô, radar.', exemplo: 'cancela do estacionamento' },
  d7: { comp: 'display1', titulo: 'Display de 7 segmentos', sentido: 'tela de números', zona: 'saida',
    oque: 'Sete barrinhas de luz (**a** até **g**) que juntas formam números.',
    como: 'Cada barrinha é um LED ligado num pino. Acender as certas desenha o número.',
    para: 'Mostrar números: placar, relógio, contador.', exemplo: 'relógio do micro-ondas' },
  lcd: { comp: 'lcd', titulo: 'LCD 16x2', sentido: 'tela de texto', zona: 'saida',
    oque: 'Uma tela com **2 linhas** de **16 letras** cada.',
    como: 'Usa só 2 fios de dados (**SDA** e **SCL**, ligação I2C). O código escolhe a posição e escreve.',
    para: 'Mostrar palavras e medidas.', exemplo: 'visor da máquina de cartão' },
};

const ICONE_MOD = { led: 'icone_modulo_led.png', botao: 'icone_modulo_botao.png', pot: 'icone_modulo_pot.png', us: 'icone_modulo_us.png',
  buzzer: 'icone_modulo_buzzer.png', servo: 'icone_modulo_servo.png', d7: 'icone_modulo_d7.png', lcd: 'icone_modulo_lcd.png' };

const ENTRADAS = ['button', 'pot', 'sensor'];
const limpa = (t) => String(t || '').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
const plano = (t) => limpa(t).replace(/\*\*|__|~~/g, '');

/* gerador pseudoaleatório estável (mesma missão = mesmas perguntas) */
function rnd(seed) { let x = 0; for (const c of seed) x = (x * 31 + c.charCodeAt(0)) >>> 0; return () => ((x = (x * 1103515245 + 12345) >>> 0) / 2 ** 32); }
function embaralhar(lista, r) { const a = [...lista]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/** Linhas que dá para perguntar: têm explicação, código e não são só chaves. */
function linhasBoas(m) {
  const vistas = new Set();
  return m.linhas.filter((l) => {
    const c = l.codigo.trim(), e = plano(l.explica);
    if (!l.explica || c.length < 6 || vistas.has(c) || vistas.has(e) || /^[{}]|^}\s*else/.test(c) || e.startsWith('...')) return false;
    vistas.add(c); vistas.add(e); return true;
  });
}

/** "Qual linha faz isto?" — mostra a explicação, o aluno escolhe o código. */
function perguntaQualLinha(m, l, outras, r) {
  const erradas = embaralhar(outras.filter((o) => o !== l), r).slice(0, 2);
  const opcoes = embaralhar([l, ...erradas], r).map((o) => ({
    texto: '`' + o.codigo.trim() + '`', codigo: true, certo: o === l,
    porque: o === l ? `Isso! \`${l.codigo.trim()}\`: ${limpa(l.explica)}` : `Essa linha faz outra coisa: ${limpa(o.explica)}`,
  }));
  return { tipo: 'escolha', zona: 'arduino', pergunta: `Qual linha do código faz isto: “${limpa(l.explica)}”`, opcoes };
}
/** "O que esta linha faz?" — mostra o código, o aluno escolhe a explicação. */
function perguntaOQueFaz(m, l, outras, r) {
  const erradas = embaralhar(outras.filter((o) => o !== l), r).slice(0, 2);
  const opcoes = embaralhar([l, ...erradas], r).map((o) => ({
    texto: limpa(o.explica), certo: o === l,
    porque: o === l ? 'Isso! Você leu a linha como o Arduino lê.' : `Não: “${limpa(o.explica)}” é outra linha: \`${o.codigo.trim()}\`.`,
  }));
  return { tipo: 'escolha', zona: 'arduino', pergunta: `O que esta linha faz?\n\`${l.codigo.trim()}\``, opcoes };
}

function zonasDoKit(kit) {
  const z = ['arduino', 'saida'];
  if (kit.some((k) => ENTRADAS.includes(k.comp))) z.unshift('entrada');
  return z;
}

export function unidadeDe(m, ordem) {
  const r = rnd(m.id);
  const boas = linhasBoas(m);
  const primeira = ordem.numeroNoModulo === 1;
  const zonas = zonasDoKit(m.kit);
  const base = { kit: m.kit, solucao: m.solucao, painel: m.linhas, zonas };
  const titulo = (t) => t;

  /* 1. Conheça */
  const conheca = [{ tipo: 'aviso', icone: ICONE_MOD[m.setor], fala: `**Missão ${ordem.numero}: ${m.nome}.** ${m.objetivo}` }];
  const ap = primeira && APRESENTA[m.setor];
  if (ap) conheca.push({ tipo: 'conceito2', modulo: ap.comp, ...ap });
  if (m.conceito) conheca.push({ tipo: 'conceito2', titulo: m.conceito.titulo.replace(/^Conceito:\s*/, ''), imagem: m.conceito.imagem,
    textos: m.conceito.texto, zona: 'arduino' });
  if (m.aviso) conheca.push({ tipo: 'aviso', icone: 'missao1_led_aceso.png', fala: '⚠️ ' + m.aviso });
  const perguntas = embaralhar(boas, r).slice(0, 2);
  for (const l of perguntas) conheca.push(perguntaQualLinha(m, l, boas, r));

  /* 2. Faça igual (tudo guiado) */
  const facaIgual = [
    { tipo: 'montagem2', ...base, modo: 'guiado', titulo: titulo('Monte igual: siga a mão') },
    { tipo: 'codigo2', ...base, modo: 'guiado', titulo: 'Complete o código' },
    { tipo: 'simular2', ...base, titulo: 'Teste no simulador' },
  ];
  /* 3. Varie (só destaque, sem mão) */
  const varie = [
    { tipo: 'montagem2', ...base, modo: 'destaque', titulo: 'Monte de novo: agora sem a mão' },
    { tipo: 'codigo2', ...base, modo: 'destaque', titulo: 'Complete o código (mais espaços)' },
    { tipo: 'simular2', ...base, titulo: 'Teste no simulador' },
  ];
  /* 4. Sem ajuda */
  const semAjuda = [
    { tipo: 'montagem2', ...base, modo: 'livre', titulo: 'Monte sozinho', fala: `Monte o circuito da missão. ${m.dica ? limpa(m.dica) : ''}`.trim() },
    { tipo: 'codigo2', ...base, modo: 'livre', titulo: 'Complete o código sozinho' },
    { tipo: 'simular2', ...base, titulo: 'Teste no simulador' },
  ];
  /* 5. Desafio */
  const desafio = [];
  const q = embaralhar(boas, r).find((l) => !perguntas.includes(l)) || boas[0];
  if (q && boas.length >= 3) desafio.push(perguntaOQueFaz(m, q, boas, r));
  desafio.push({ tipo: 'montagem2', ...base, modo: 'livre', titulo: 'Desafio: monte sem ajuda' });
  desafio.push({ tipo: 'codigo2', ...base, modo: 'desafio', titulo: 'Desafio: complete o código' });
  desafio.push({ tipo: 'simular2', ...base, titulo: 'Desafio: faça funcionar', sucesso: `Missão cumprida! ${m.objetivo}` });

  return {
    id: m.id, modulo: m.setor, numero: ordem.numero, nome: m.nome, objetivo: m.objetivo,
    fases: [
      { id: 'conheca', nome: 'Conheça', telas: conheca },
      { id: 'faca', nome: 'Faça igual', telas: facaIgual },
      { id: 'varie', nome: 'Varie', telas: varie },
      { id: 'sem_ajuda', nome: 'Sem ajuda', telas: semAjuda },
      { id: 'desafio', nome: 'Desafio', telas: desafio },
    ],
  };
}

/* todas as unidades, em ordem */
export const UNIDADES = {};
export const ORDEM = [];
const porSetor = {};
MISSOES.forEach((m, i) => {
  porSetor[m.setor] = (porSetor[m.setor] || 0) + 1;
  UNIDADES[m.id] = m.id === 'led_1' ? { ...LED_1, objetivo: m.objetivo } : unidadeDe(m, { numero: i + 1, numeroNoModulo: porSetor[m.setor] });
  ORDEM.push(m.id);
});
export const unidadesDoModulo = (setor) => ORDEM.filter((id) => UNIDADES[id].modulo === setor);
