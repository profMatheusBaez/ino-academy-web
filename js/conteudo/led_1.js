/* ============================================================
 * Missão 1 — Ligando um LED (módulo LED, unidade 1)
 * Portado de mods/arduino_edu/fases.lua (led_1) e mide-edu/js/dados.js.
 * Uma unidade = 5 fases: Conheça → Faça igual → Varie → Sem ajuda → Desafio.
 * ============================================================ */

/* Montagem de referência (pino 12, LED verde): colunas 10 a 14 */
const ALVO_12 = {
  resistor: { tipo: 'resistor', pernas: ['bb:E10', 'bb:E14'] },
  led: { tipo: 'led', catodo: 'bb:A13', anodo: 'bb:A14' },
  fioPino: { tipo: 'fio', de: 'uno:D12', para: 'bb:C10' },
  fioGnd: { tipo: 'fio', de: 'uno:GND1', para: 'bb:C13' },
};
/* Varie: pino 11, LED amarelo, colunas 18 a 22 */
const ALVO_11 = {
  resistor: { tipo: 'resistor', pernas: ['bb:E18', 'bb:E22'] },
  led: { tipo: 'led', catodo: 'bb:A21', anodo: 'bb:A22' },
  fioPino: { tipo: 'fio', de: 'uno:D11', para: 'bb:C18' },
  fioGnd: { tipo: 'fio', de: 'uno:GND1', para: 'bb:C21' },
};

/* Linhas do código, com as explicações e ícones do MIDE EDU */
function codigo(pino, cor) {
  const pinos = ['10', '11', '12', '13'];
  return [
    { secao: 'setup', partes: ['pinMode(', { certo: String(pino), opcoes: pinos }, ', ', { certo: 'OUTPUT', opcoes: ['OUTPUT', 'INPUT'] }, ');'],
      explica: `Configura o pino ${pino} como **SAÍDA** (ele vai mandar energia).`, icone: `pino_d${pino}_out.png` },
    { secao: 'loop', partes: ['digitalWrite(', { certo: String(pino), opcoes: pinos }, ', ', { certo: 'HIGH', opcoes: ['HIGH', 'LOW'] }, ');'],
      explica: `Pino ${pino} em **HIGH** (ligado, 5V): o LED acende.`, icone: { green: 'missao2_led_aceso.png', yellow: 'missao2_led_aceso_yellow.png', red: 'missao2_led_aceso_red.png' }[cor] },
  ];
}
const KIT = (cor) => [
  { tipo: 'resistor', nome: 'Resistor', sub: '220 Ω · protege o LED' },
  { tipo: 'led', cor, nome: { green: 'LED verde', yellow: 'LED amarelo', red: 'LED vermelho' }[cor], sub: 'acende com energia' },
  { tipo: 'fio', nome: 'Fio', sub: 'leva a energia' },
];

export const UNIDADE = {
  id: 'led_1', modulo: 'led', numero: 1, nome: 'Ligando um LED', cor: '#e8c34c',
  fases: [
    /* ------------------------------------------------ 1. CONHEÇA */
    { id: 'conheca', nome: 'Conheça', telas: [
      { tipo: 'cena', cena: 'quarto', zona: 'saida', passo: [1, 3],
        fala: 'Está escuro. Toque no **interruptor**.', depois: 'A luz acendeu! Você fechou o caminho da energia.', exige: 'ligar' },
      { tipo: 'cena', cena: 'parede', zona: 'saida', passo: [2, 3],
        fala: 'Dentro da parede: toque no **interruptor** e veja a energia andar.', depois: 'Caminho fechado: a energia vai até a lâmpada e volta.', exige: 'ligar' },
      { tipo: 'cena', cena: 'pino', zona: 'arduino', passo: [3, 3], opcoes: { numero: 12, cor: 'green' },
        fala: 'O Arduino também tem interruptores: os **pinos**. Toque no **pino 12** para ligar e desligar.',
        depois: '**HIGH** = ligado (laranja). **LOW** = desligado (azul).', exige: 'ligar_desligar' },
      { tipo: 'conceito', cena: 'ledReal', zona: 'saida', titulo: 'LED', sentido: 'luz pequenininha',
        oque: 'Uma luz pequena que acende com pouca energia.',
        como: 'A energia entra pela **perna longa (+)** e sai pela **perna curta (−)**.',
        para: 'Mostrar um sinal: ligado, desligado, alerta.', exemplo: 'luz do carregador do celular' },
      { tipo: 'conceito', cena: 'resistorReal', zona: 'saida', titulo: 'Resistor', sentido: 'peça que segura a corrente',
        oque: 'Uma peça que deixa passar menos energia.',
        como: 'Como apertar a mangueira: a água continua passando, só que menos.',
        para: 'Proteger o LED: sem ele, o LED queima.', exemplo: 'o resistor de 220 Ω do kit' },
      { tipo: 'escolha', zona: 'saida', pergunta: 'O que acontece se ligar o LED **sem o resistor**?',
        opcoes: [
          { texto: 'Acende mais forte e dura mais', porque: 'Passa energia demais. O LED não aguenta.' },
          { texto: 'Passa energia demais e o LED queima', certo: true, porque: 'Isso! Por isso o resistor vai junto com o LED.' },
          { texto: 'Nada muda', porque: 'Muda sim: sem o resistor passa energia demais.' },
        ] },
      { tipo: 'escolha', zona: 'arduino', pergunta: 'Para o LED acender, o pino 12 fica em…',
        opcoes: [
          { texto: 'HIGH (ligado, 5V)', certo: true, porque: 'Isso! HIGH manda energia para o LED.' },
          { texto: 'LOW (desligado, 0V)', porque: 'LOW não manda energia: o LED fica apagado.' },
        ] },
    ] },

    /* ------------------------------------------------ 2. FAÇA IGUAL */
    { id: 'faca', nome: 'Faça igual', telas: [
      { tipo: 'montagem', modo: 'guiado', kit: KIT('green'), cor: 'green', titulo: 'Monte o circuito do LED',
        passos: [
          { tipo: 'proto', alvo: 'bb:C10', fala: 'Esta é a **protoboard** (placa de encaixe). Toque no furo que pisca.',
            depois: 'Os 5 furos da mesma coluna estão **ligados por dentro**.' },
          { tipo: 'peca', peca: 'resistor', alvo: ALVO_12.resistor, fala: 'Pegue o **resistor** (peça que segura a corrente) e encaixe nos furos que piscam.' },
          { tipo: 'peca', peca: 'led', alvo: ALVO_12.led, fala: 'Agora o **LED**. A **perna longa (+)** fica na coluna do resistor.' },
          { tipo: 'fio', alvo: ALVO_12.fioPino, fala: 'Fio do **pino 12**: toque no pino 12 do Arduino e depois no furo da coluna do resistor.' },
          { tipo: 'fio', alvo: ALVO_12.fioGnd, fala: 'Fio do **GND** (terra, o caminho de volta): toque no GND e depois na coluna da perna curta.' },
        ] },
      { tipo: 'codigo', modo: 'guiado', linhas: codigo(12, 'green'), titulo: 'Escreva o código' },
      { tipo: 'simular', pino: 12, cor: 'green', titulo: 'Teste o circuito',
        fala: 'Toque em **▶ Simular** para o Arduino seguir o seu código.' },
    ] },

    /* ------------------------------------------------ 3. VARIE */
    { id: 'varie', nome: 'Varie', telas: [
      { tipo: 'aviso', zona: 'saida', icone: 'missao2_led_aceso_yellow.png',
        fala: 'Agora com o **LED amarelo** no **pino 11**. O caminho é o mesmo!' },
      { tipo: 'montagem', modo: 'destaque', kit: KIT('yellow'), cor: 'yellow', titulo: 'Monte com o pino 11',
        passos: [
          { tipo: 'peca', peca: 'resistor', alvo: ALVO_11.resistor, fala: 'Resistor nos furos marcados.' },
          { tipo: 'peca', peca: 'led', alvo: ALVO_11.led, fala: 'LED: perna longa (+) do lado do resistor.' },
          { tipo: 'fio', alvo: ALVO_11.fioPino, fala: 'Fio do **pino 11** até o resistor.' },
          { tipo: 'fio', alvo: ALVO_11.fioGnd, fala: 'Fio do **GND** até a perna curta.' },
        ] },
      { tipo: 'codigo', modo: 'destaque', linhas: codigo(11, 'yellow'), titulo: 'Código do pino 11' },
      { tipo: 'simular', pino: 11, cor: 'yellow', titulo: 'Teste o circuito', fala: 'Toque em **▶ Simular**.' },
    ] },

    /* ------------------------------------------------ 4. SEM AJUDA */
    { id: 'sem_ajuda', nome: 'Sem ajuda', telas: [
      { tipo: 'aviso', zona: 'saida', icone: 'missao2_led_aceso.png',
        fala: 'Sua vez, sem ajuda: **LED verde no pino 12**. Monte do seu jeito. Toque numa peça colocada para tirá-la.' },
      { tipo: 'montagem', modo: 'livre', kit: KIT('green'), cor: 'green', pino: 12, titulo: 'LED verde no pino 12' },
      { tipo: 'codigo', modo: 'livre', linhas: codigo(12, 'green'), titulo: 'Código do pino 12' },
      { tipo: 'simular', pino: 12, cor: 'green', titulo: 'Teste o circuito', fala: 'Toque em **▶ Simular**.' },
    ] },

    /* ------------------------------------------------ 5. DESAFIO */
    { id: 'desafio', nome: 'Desafio', telas: [
      { tipo: 'cena', cena: 'varanda', zona: 'saida', passo: [1, 1],
        fala: 'Desafio: a **luz da varanda** vai ser um **LED vermelho** no **pino 10**.' },
      { tipo: 'escolha', zona: 'arduino', pergunta: 'Qual linha acende a luz da varanda?',
        opcoes: [
          { texto: 'digitalWrite(10, LOW);', porque: 'LOW desliga o pino: a luz fica apagada.' },
          { texto: 'digitalWrite(12, HIGH);', porque: 'O LED da varanda está no pino 10, não no 12.' },
          { texto: 'digitalWrite(10, HIGH);', certo: true, porque: 'Isso! Pino 10 em HIGH manda energia para a luz.' },
        ] },
      { tipo: 'montagem', modo: 'livre', kit: KIT('red'), cor: 'red', pino: 10, titulo: 'Luz da varanda: LED vermelho no pino 10' },
      { tipo: 'codigo', modo: 'livre', linhas: codigo(10, 'red'), titulo: 'Código da luz da varanda' },
      { tipo: 'simular', pino: 10, cor: 'red', titulo: 'Acenda a varanda', fala: 'Toque em **▶ Simular**.', cenaFinal: 'varanda' },
    ] },
  ],
};

/* As 5 missões do módulo LED (as outras ficam "Em breve" nesta versão) */
export const MODULOS = [
  { id: 'led', nome: 'LED', sub: 'Saída digital', cor: '#e8c34c', zona: 'saida', pronto: true,
    unidades: ['Ligando um LED', 'Piscando um LED', 'Dois LEDs em ordem', 'Brilho do LED', 'Escada de brilho com PWM'] },
  { id: 'botao', nome: 'Botão', sub: 'Entrada digital', cor: '#4c8ee8', zona: 'entrada' },
  { id: 'pot', nome: 'Potenciômetro', sub: 'Entrada analógica', cor: '#8e4ce8', zona: 'entrada' },
  { id: 'us', nome: 'Ultrassônico', sub: 'Distância', cor: '#5fbf2f', zona: 'entrada' },
  { id: 'buzzer', nome: 'Buzzer', sub: 'Saída sonora', cor: '#e84c6b', zona: 'saida' },
  { id: 'servo', nome: 'Servo motor', sub: 'Saída de ângulo', cor: '#e88e4c', zona: 'saida' },
  { id: 'd7', nome: '7 segmentos', sub: 'Display de números', cor: '#2fbf86', zona: 'saida' },
  { id: 'lcd', nome: 'LCD 16x2', sub: 'Saída de texto', cor: '#2fb8c4', zona: 'saida' },
];
