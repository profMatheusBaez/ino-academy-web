/* GERADO por tools/gerar_missoes.cjs a partir do dados.js do MIDE EDU — não edite à mão. */
export const MISSOES = [
 {
  "id": "led_1",
  "setor": "led",
  "nome": "Ligando um LED",
  "objetivo": "Acenda o LED verde e mantenha ele ligado.",
  "aviso": "Conecte o **resistor** no LED antes de executar o código, sem ele, o ~~LED queima~~.",
  "dica": "Se o LED não acender, verifique o resistor e as conexões.",
  "kit": [
   {
    "comp": "led",
    "pino": 12,
    "cor": "green"
   }
  ],
  "solucao": "void setup() {\n  pinMode(12, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(12, HIGH);\n}\n",
  "conceito": {
   "titulo": "Conceito: Pinos Digitais",
   "texto": [
    "Pinos digitais só têm **DOIS estados** possíveis: **LIGADO (HIGH, 5V)** ou **DESLIGADO (LOW, 0V)** — como um interruptor de luz.",
    "São usados pra ligar/desligar um componente (como este LED), ou pra ler se um botão está pressionado ou solto."
   ],
   "imagem": "concept_digital.png"
  },
  "linhas": [
   {
    "codigo": "pinMode(12, OUTPUT);",
    "explica": "Configura o pino 12 como **SAÍDA**.",
    "icone": "pino_d12_out.png"
   },
   {
    "codigo": "digitalWrite(12, HIGH);",
    "explica": "Pino 13 em **HIGH**\n— o LED acende.",
    "icone": "missao1_led_aceso.png"
   }
  ]
 },
 {
  "id": "led_2",
  "setor": "led",
  "nome": "Piscando um LED",
  "objetivo": "Faça o LED piscar: 1 segundo aceso, 1 segundo apagado.",
  "aviso": "Conecte o **resistor** no LED antes de executar o código, sem ele, o ~~LED queima~~.",
  "dica": "Ajuste os valores do **delay** para mudar a velocidade do piscar.",
  "kit": [
   {
    "comp": "led",
    "pino": 12,
    "cor": "green"
   }
  ],
  "solucao": "void setup() {\n  pinMode(12, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(12, HIGH);\n  delay(1000);\n  digitalWrite(12, LOW);\n  delay(1000);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(12, OUTPUT);",
    "explica": "Configura o pino 12 como **SAÍDA**.",
    "icone": "pino_d12_out.png"
   },
   {
    "codigo": "digitalWrite(12, HIGH);",
    "explica": "Liga o pino 12 (**HIGH**)\n— o LED acende.",
    "icone": "missao2_led_aceso.png"
   },
   {
    "codigo": "delay(1000);",
    "explica": "Espera 1000 ms.",
    "icone": "missao2_relogio.png"
   },
   {
    "codigo": "digitalWrite(12, LOW);",
    "explica": "Desliga o pino 12 (**LOW**)\n— o LED apaga.",
    "icone": "missao2_led_apagado.png"
   },
   {
    "codigo": "delay(1000);",
    "explica": "Espera 1000 ms.",
    "icone": "missao2_relogio.png"
   }
  ]
 },
 {
  "id": "led_3",
  "setor": "led",
  "nome": "Ligando dois LEDs em ordem",
  "objetivo": "Acenda dois LEDs em sequência: primeiro o pino 11, depois o 13.",
  "aviso": "Conecte um **resistor** em cada LED antes de executar o código, sem eles, os ~~LEDs queimam~~.",
  "dica": "Use **delays** diferentes para mudar o ritmo da sequência.",
  "kit": [
   {
    "comp": "led",
    "pino": 11,
    "cor": "yellow"
   },
   {
    "comp": "led",
    "pino": 12,
    "cor": "green"
   }
  ],
  "solucao": "void setup() {\n  pinMode(11, OUTPUT);\n  pinMode(12, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(11, HIGH);\n  delay(700);\n  digitalWrite(12, HIGH);\n  delay(700);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(11, OUTPUT);",
    "explica": "Configura o pino 11 como **SAÍDA**.",
    "icone": "pino_d11_out.png"
   },
   {
    "codigo": "pinMode(12, OUTPUT);",
    "explica": "Configura o pino 12 como **SAÍDA**.",
    "icone": "pino_d12_out.png"
   },
   {
    "codigo": "digitalWrite(11, HIGH);",
    "explica": "Liga o LED do pino 11.",
    "icone": "missao3_led_amarelo.png"
   },
   {
    "codigo": "delay(700);",
    "explica": "Espera 700 ms.",
    "icone": "missao3_relogio.png"
   },
   {
    "codigo": "digitalWrite(12, HIGH);",
    "explica": "Liga o LED do pino 12 (o 12 continua ligado).",
    "icone": "missao3_led_verde.png"
   },
   {
    "codigo": "delay(700);",
    "explica": "Espera 700 ms.",
    "icone": "missao3_relogio.png"
   }
  ]
 },
 {
  "id": "led_4",
  "setor": "led",
  "nome": "Controlando o brilho do LED",
  "objetivo": "Deixe o LED em brilho **MÉDIO** (nem apagado, nem no máximo).",
  "aviso": "O pino 11 tem **~** (PWM). Use **analogWrite** para controlar o ~~brilho do LED~~.",
  "dica": "O valor **0** apaga o LED, **255** é o brilho máximo e **128** é o brilho médio.",
  "kit": [
   {
    "comp": "led",
    "pino": 11,
    "cor": "yellow"
   }
  ],
  "solucao": "void setup() {\n  pinMode(11, OUTPUT);\n}\n\nvoid loop() {\n  analogWrite(11, 128);\n}\n",
  "conceito": {
   "titulo": "Conceito: PWM",
   "texto": [
    "**PWM** liga e desliga um pino digital **MUITO rápido** pra simular um valor intermediário — nem só ligado, nem só desligado.",
    "Quanto mais tempo ligado que desligado, mais forte fica o sinal: dá pra controlar o **BRILHO** de um LED ou a **VELOCIDADE** de um motor."
   ],
   "imagem": "concept_pwm.png"
  },
  "linhas": [
   {
    "codigo": "pinMode(11, OUTPUT);",
    "explica": "Configura o pino 11 (tem **~**, aceita PWM) como **SAÍDA**.",
    "icone": "pino_d11_out.png"
   },
   {
    "codigo": "analogWrite(11, 128);",
    "explica": "Escreve um valor de 0 a 255 no pino — controla o **BRILHO**. 128 é a metade.",
    "icone": "missao4_analogwrite.png"
   }
  ]
 },
 {
  "id": "led_5",
  "setor": "led",
  "nome": "Escada de brilho com PWM",
  "objetivo": "Faça o LED subir uma **escada de brilho**: de 0 até 250, de **50 em 50**, meio segundo em cada degrau.",
  "aviso": "Use o pino **11** (tem **~**, aceita PWM). O maior valor do **analogWrite** é ~~255~~ — por isso a escada para no 250.",
  "dica": "Cada degrau soma **50** ao anterior. Troque o **delay** para a escada subir mais rápido ou mais devagar.",
  "kit": [
   {
    "comp": "led",
    "pino": 11,
    "cor": "yellow"
   }
  ],
  "solucao": "void setup() {\n  pinMode(11, OUTPUT);\n}\n\nvoid loop() {\n  analogWrite(11, 0);\n  delay(500);\n  analogWrite(11, 50);\n  delay(500);\n  analogWrite(11, 100);\n  delay(500);\n  analogWrite(11, 150);\n  delay(500);\n  analogWrite(11, 200);\n  delay(500);\n  analogWrite(11, 250);\n  delay(500);\n}\n",
  "conceito": {
   "titulo": "Conceito: escada de brilho",
   "texto": [
    "Com o **PWM** o LED não fica só ligado ou desligado: o **analogWrite** aceita valores de **0** (apagado) a **255** (brilho máximo).",
    "Subindo o valor de **50 em 50** — 0, 50, 100, 150, 200, 250 — o brilho sobe como uma **ESCADA**: cada degrau é um pouco mais forte que o anterior."
   ],
   "imagem": "missao4_onda_pwm.png"
  },
  "linhas": [
   {
    "codigo": "pinMode(11, OUTPUT);",
    "explica": "Configura o pino 11 (tem **~**, aceita PWM) como **SAÍDA**.",
    "icone": "pino_d11_out.png"
   },
   {
    "codigo": "analogWrite(11, 0);",
    "explica": "**Degrau 1**: brilho **0** — LED apagado.",
    "icone": "missao4_analogwrite.png"
   },
   {
    "codigo": "delay(500);",
    "explica": "Espera **500 ms** (meio segundo) neste degrau.",
    "icone": "missao3_relogio.png"
   },
   {
    "codigo": "analogWrite(11, 50);",
    "explica": "**Degrau 2**: brilho **50** — bem fraquinho.",
    "icone": "missao4_analogwrite.png"
   },
   {
    "codigo": "delay(500);",
    "explica": "Espera **500 ms** (meio segundo) neste degrau.",
    "icone": "missao3_relogio.png"
   },
   {
    "codigo": "analogWrite(11, 100);",
    "explica": "**Degrau 3**: brilho **100** — subiu mais 50.",
    "icone": "missao4_analogwrite.png"
   },
   {
    "codigo": "delay(500);",
    "explica": "Espera **500 ms** (meio segundo) neste degrau.",
    "icone": "missao3_relogio.png"
   },
   {
    "codigo": "analogWrite(11, 150);",
    "explica": "**Degrau 4**: brilho **150** — já passou da metade (128).",
    "icone": "missao4_analogwrite.png"
   },
   {
    "codigo": "delay(500);",
    "explica": "Espera **500 ms** (meio segundo) neste degrau.",
    "icone": "missao3_relogio.png"
   },
   {
    "codigo": "analogWrite(11, 200);",
    "explica": "**Degrau 5**: brilho **200** — forte.",
    "icone": "missao4_analogwrite.png"
   },
   {
    "codigo": "delay(500);",
    "explica": "Espera **500 ms** (meio segundo) neste degrau.",
    "icone": "missao3_relogio.png"
   },
   {
    "codigo": "analogWrite(11, 250);",
    "explica": "**Degrau 6**: brilho **250** — quase o máximo (255). Depois o loop volta para o degrau 1.",
    "icone": "missao4_analogwrite.png"
   },
   {
    "codigo": "delay(500);",
    "explica": "Espera **500 ms** (meio segundo) neste degrau.",
    "icone": "missao3_relogio.png"
   }
  ]
 },
 {
  "id": "bot_1",
  "setor": "botao",
  "nome": "Lendo um botão com pull-up",
  "objetivo": "O LED acende quando você aperta o botão — agora com fiação de verdade (pull-up).",
  "aviso": null,
  "dica": "Com INPUT_PULLUP o botão solto lê HIGH e pressionado lê LOW — o contrário do que parece.",
  "kit": [
   {
    "comp": "led",
    "pino": 12,
    "cor": "green"
   },
   {
    "comp": "button",
    "pino": 2
   }
  ],
  "solucao": "void setup() {\n  pinMode(12, OUTPUT);\n  pinMode(2, INPUT_PULLUP);\n}\n\nvoid loop() {\n  if (digitalRead(2) == LOW) {\n    digitalWrite(12, HIGH);\n  } else {\n    digitalWrite(12, LOW);\n  }\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(12, OUTPUT);",
    "explica": "Configura o pino 12 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(2, INPUT_PULLUP);",
    "explica": "Ativa o resistor de pull-up do pino: solto = HIGH, pressionado = LOW (invertido!).",
    "icone": null
   },
   {
    "codigo": "if (digitalRead(2) == LOW) {",
    "explica": "Se o Push Button estiver __pressionado__ (LOW)...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, HIGH);",
    "explica": "...liga o LED __verde__.",
    "icone": null
   },
   {
    "codigo": "} else {",
    "explica": "Senão, se estiver ~~solto~~...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, LOW);",
    "explica": "...desliga o LED __verde__.",
    "icone": null
   },
   {
    "codigo": "}",
    "icone": null
   }
  ]
 },
 {
  "id": "bot_2",
  "setor": "botao",
  "nome": "Utilizando o Monitor Serial",
  "objetivo": "Mesma lógica da fase anterior, mais um aviso no Monitor Serial.",
  "aviso": null,
  "dica": "Um delay(200) no fim do loop evita spam no Serial.",
  "kit": [
   {
    "comp": "led",
    "pino": 12,
    "cor": "green"
   },
   {
    "comp": "button",
    "pino": 2
   }
  ],
  "solucao": "void setup() {\n  pinMode(12, OUTPUT);\n  pinMode(2, INPUT_PULLUP);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  if (digitalRead(2) == LOW) {\n    digitalWrite(12, HIGH);\n    Serial.println(\"PRESSIONADO\");\n  } else {\n    digitalWrite(12, LOW);\n  }\n  delay(200);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(12, OUTPUT);",
    "explica": "Configura o pino 12 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(2, INPUT_PULLUP);",
    "explica": "Pull-up no pino do botão (solto = HIGH, pressionado = LOW).",
    "icone": null
   },
   {
    "codigo": "Serial.begin(9600);",
    "explica": "Liga a comunicação com o Monitor Serial — só uma vez, no setup.",
    "icone": null
   },
   {
    "codigo": "if (digitalRead(2) == LOW) {",
    "explica": "Se o Push Button estiver __pressionado__...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, HIGH);",
    "explica": "...liga o LED __verde__...",
    "icone": null
   },
   {
    "codigo": "  Serial.println(\"PRESSIONADO\");",
    "explica": "...e escreve o texto no Monitor Serial, pulando linha.",
    "icone": null
   },
   {
    "codigo": "} else {",
    "explica": "Senão, se estiver ~~solto~~...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, LOW);",
    "explica": "...desliga o LED __verde__.",
    "icone": null
   },
   {
    "codigo": "}",
    "icone": null
   },
   {
    "codigo": "delay(200);",
    "explica": "Uma pequena pausa no fim do loop evita spam no Serial.",
    "icone": null
   }
  ]
 },
 {
  "id": "bot_3",
  "setor": "botao",
  "nome": "Invertendo a lógica do botão",
  "objetivo": "Desta vez o LED acende quando o botão está SOLTO (invertido!).",
  "aviso": null,
  "dica": "Solto = HIGH, então o LED acende quando NINGUÉM aperta.",
  "kit": [
   {
    "comp": "led",
    "pino": 10,
    "cor": "red"
   },
   {
    "comp": "button",
    "pino": 2
   }
  ],
  "solucao": "void setup() {\n  pinMode(10, OUTPUT);\n  pinMode(2, INPUT_PULLUP);\n}\n\nvoid loop() {\n  if (digitalRead(2) == HIGH) {\n    digitalWrite(10, HIGH);\n  } else {\n    digitalWrite(10, LOW);\n  }\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(10, OUTPUT);",
    "explica": "Configura o pino 10 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(2, INPUT_PULLUP);",
    "explica": "Pull-up no pino do botão (solto = HIGH, pressionado = LOW).",
    "icone": null
   },
   {
    "codigo": "if (digitalRead(2) == HIGH) {",
    "explica": "Se o Push Button estiver ~~solto~~ (HIGH, por causa do pull-up)...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, HIGH);",
    "explica": "...liga o LED ~~vermelho~~.",
    "icone": null
   },
   {
    "codigo": "} else {",
    "explica": "Senão, se estiver __pressionado__...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, LOW);",
    "explica": "...desliga o LED ~~vermelho~~.",
    "icone": null
   },
   {
    "codigo": "}",
    "icone": null
   }
  ]
 },
 {
  "id": "bot_4",
  "setor": "botao",
  "nome": "Um botão, dois LEDs",
  "objetivo": "Verde acende pressionado, vermelho acende solto — nunca os dois juntos.",
  "aviso": null,
  "dica": "Os dois LEDs sempre em estados opostos.",
  "kit": [
   {
    "comp": "led",
    "pino": 12,
    "cor": "green"
   },
   {
    "comp": "led",
    "pino": 10,
    "cor": "red"
   },
   {
    "comp": "button",
    "pino": 2
   }
  ],
  "solucao": "void setup() {\n  pinMode(12, OUTPUT);\n  pinMode(10, OUTPUT);\n  pinMode(2, INPUT_PULLUP);\n}\n\nvoid loop() {\n  if (digitalRead(2) == LOW) {\n    digitalWrite(12, HIGH);\n    digitalWrite(10, LOW);\n  } else {\n    digitalWrite(12, LOW);\n    digitalWrite(10, HIGH);\n  }\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(12, OUTPUT);",
    "explica": "Configura o pino 12 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(10, OUTPUT);",
    "explica": "Configura o pino 10 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(2, INPUT_PULLUP);",
    "explica": "Pull-up no pino do botão.",
    "icone": null
   },
   {
    "codigo": "if (digitalRead(2) == LOW) {",
    "explica": "Se o Push Button estiver __pressionado__...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, HIGH);",
    "explica": "...liga o LED __verde__...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, LOW);",
    "explica": "...e desliga o LED ~~vermelho~~.",
    "icone": null
   },
   {
    "codigo": "} else {",
    "explica": "Senão, se estiver ~~solto~~...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, LOW);",
    "explica": "...desliga o LED __verde__...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, HIGH);",
    "explica": "...e liga o LED ~~vermelho~~.",
    "icone": null
   },
   {
    "codigo": "}",
    "icone": null
   }
  ]
 },
 {
  "id": "bot_5",
  "setor": "botao",
  "nome": "Dois botões, dois LEDs",
  "objetivo": "Dois botões, dois LEDs, totalmente independentes um do outro.",
  "aviso": null,
  "dica": "Não precisa de nada novo — só repetir a fase 1 duas vezes.",
  "kit": [
   {
    "comp": "led",
    "pino": 12,
    "cor": "green"
   },
   {
    "comp": "led",
    "pino": 10,
    "cor": "red"
   },
   {
    "comp": "button",
    "pino": 2
   },
   {
    "comp": "button",
    "pino": 3
   }
  ],
  "solucao": "void setup() {\n  pinMode(12, OUTPUT);\n  pinMode(10, OUTPUT);\n  pinMode(2, INPUT_PULLUP);\n  pinMode(3, INPUT_PULLUP);\n}\n\nvoid loop() {\n  if (digitalRead(2) == LOW) {\n    digitalWrite(12, HIGH);\n  } else {\n    digitalWrite(12, LOW);\n  }\n  if (digitalRead(3) == LOW) {\n    digitalWrite(10, HIGH);\n  } else {\n    digitalWrite(10, LOW);\n  }\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(12, OUTPUT);",
    "explica": "Configura o pino 12 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(10, OUTPUT);",
    "explica": "Configura o pino 10 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(2, INPUT_PULLUP);",
    "explica": "Pull-up no primeiro botão (pino 2).",
    "icone": null
   },
   {
    "codigo": "pinMode(3, INPUT_PULLUP);",
    "explica": "Pull-up no segundo botão (pino 3).",
    "icone": null
   },
   {
    "codigo": "if (digitalRead(2) == LOW) {",
    "explica": "Primeiro par: se o Push Button 2 estiver __pressionado__...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, HIGH);",
    "explica": "...liga o LED __verde__.",
    "icone": null
   },
   {
    "codigo": "} else {",
    "explica": "Senão, se estiver ~~solto~~...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, LOW);",
    "explica": "...desliga o LED __verde__.",
    "icone": null
   },
   {
    "codigo": "}",
    "icone": null
   },
   {
    "codigo": "if (digitalRead(3) == LOW) {",
    "explica": "Segundo par: mesma ideia — se o Push Button 3 estiver __pressionado__...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, HIGH);",
    "explica": "...liga o LED ~~vermelho~~.",
    "icone": null
   },
   {
    "codigo": "} else {",
    "explica": "Senão, se estiver ~~solto~~...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, LOW);",
    "explica": "...desliga o LED ~~vermelho~~.",
    "icone": null
   },
   {
    "codigo": "}",
    "icone": null
   }
  ]
 },
 {
  "id": "pot_1",
  "setor": "pot",
  "nome": "Lendo um potenciômetro no Monitor Serial",
  "objetivo": "Leia o potenciômetro e mostre o valor no Monitor Serial.",
  "aviso": null,
  "dica": "Gire o potenciômetro no painel e veja o número mudar.",
  "kit": [
   {
    "comp": "pot",
    "pino": "A0"
   }
  ],
  "solucao": "void setup() {\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int valor = analogRead(A0);\n  Serial.print(\"POT:\");\n  Serial.println(valor);\n  delay(200);\n}\n",
  "conceito": {
   "titulo": "Conceito: Pinos Analógicos",
   "texto": [
    "Pinos analógicos leem uma faixa **CONTÍNUA** de valores (**0 a 1023**), não só ligado ou desligado como os digitais.",
    "Um potenciômetro, por exemplo, manda um valor diferente pra cada posição do giro — isso dá **controle fino**, não só liga/desliga."
   ],
   "imagem": "concept_analogico.png"
  },
  "linhas": [
   {
    "codigo": "Serial.begin(9600);",
    "explica": "Liga a comunicação com o Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "int valor = analogRead(A0);",
    "explica": "Lê o pino analógico e GUARDA o resultado (0 a 1023) numa variável.",
    "icone": null
   },
   {
    "codigo": "Serial.print(\"POT:\");",
    "explica": "Escreve o texto \"POT:\" no Monitor Serial, sem pular linha.",
    "icone": null
   },
   {
    "codigo": "Serial.println(valor);",
    "explica": "Escreve o número da variável logo depois, e pula linha.",
    "icone": null
   },
   {
    "codigo": "delay(200);",
    "explica": "Uma pequena pausa entre uma leitura e outra.",
    "icone": null
   }
  ]
 },
 {
  "id": "pot_2",
  "setor": "pot",
  "nome": "Ligando o LED com uma condição",
  "objetivo": "O LED acende só quando o potenciômetro passa da metade do curso.",
  "aviso": null,
  "dica": "Gire o potenciômetro passando de metade do curso pra testar.",
  "kit": [
   {
    "comp": "pot",
    "pino": "A0"
   },
   {
    "comp": "led",
    "pino": 12,
    "cor": "green"
   }
  ],
  "solucao": "void setup() {\n  pinMode(12, OUTPUT);\n}\n\nvoid loop() {\n  int valor = analogRead(A0);\n  if (valor >= 512) {\n    digitalWrite(12, HIGH);\n  } else {\n    digitalWrite(12, LOW);\n  }\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(12, OUTPUT);",
    "explica": "Configura o pino 12 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "int valor = analogRead(A0);",
    "explica": "Lê o potenciômetro (0 a 1023) e guarda numa variável.",
    "icone": null
   },
   {
    "codigo": "if (valor >= 512) {",
    "explica": "512 é a metade de 1023 — se passou da metade...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, HIGH);",
    "explica": "...liga o LED.",
    "icone": null
   },
   {
    "codigo": "} else {",
    "explica": "Senão...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, LOW);",
    "explica": "...desliga o LED.",
    "icone": null
   },
   {
    "codigo": "}",
    "icone": null
   }
  ]
 },
 {
  "id": "pot_3",
  "setor": "pot",
  "nome": "Controlando o brilho do LED pelo potenciômetro",
  "objetivo": "Agora o LED não só liga/desliga — o BRILHO acompanha o potenciômetro.",
  "aviso": null,
  "dica": "Gire bem devagar de ponta a ponta pra ver o brilho variar todo.",
  "kit": [
   {
    "comp": "pot",
    "pino": "A0"
   },
   {
    "comp": "led",
    "pino": 11,
    "cor": "yellow"
   }
  ],
  "solucao": "void setup() {\n  pinMode(11, OUTPUT);\n}\n\nvoid loop() {\n  int valor = analogRead(A0);\n  int brilho = map(valor, 0, 1023, 0, 255);\n  analogWrite(11, brilho);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(11, OUTPUT);",
    "explica": "Configura o pino 11 (tem **~**, aceita PWM) como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "int valor = analogRead(A0);",
    "explica": "Lê o potenciômetro (0 a 1023) e guarda numa variável.",
    "icone": null
   },
   {
    "codigo": "int brilho = map(valor, 0, 1023, 0, 255);",
    "explica": "Converte a escala do pot (0-1023) pra escala do PWM (0-255) e guarda o resultado.",
    "icone": null
   },
   {
    "codigo": "analogWrite(11, brilho);",
    "explica": "Escreve o brilho convertido no LED.",
    "icone": "missao4_analogwrite.png"
   }
  ]
 },
 {
  "id": "pot_4",
  "setor": "pot",
  "nome": "Barra de nível com três LEDs",
  "objetivo": "Três LEDs, três faixas do potenciômetro — só UM aceso por vez.",
  "aviso": null,
  "dica": "Em CADA bloco, lembre de apagar os LEDs que não são desse bloco.",
  "kit": [
   {
    "comp": "pot",
    "pino": "A0"
   },
   {
    "comp": "led",
    "pino": 10,
    "cor": "red"
   },
   {
    "comp": "led",
    "pino": 11,
    "cor": "yellow"
   },
   {
    "comp": "led",
    "pino": 12,
    "cor": "green"
   }
  ],
  "solucao": "void setup() {\n  pinMode(10, OUTPUT);\n  pinMode(11, OUTPUT);\n  pinMode(12, OUTPUT);\n}\n\nvoid loop() {\n  int valor = analogRead(A0);\n  if (valor < 341) {\n    digitalWrite(10, HIGH);\n    digitalWrite(11, LOW);\n    digitalWrite(12, LOW);\n  } else if (valor < 682) {\n    digitalWrite(10, LOW);\n    digitalWrite(11, HIGH);\n    digitalWrite(12, LOW);\n  } else {\n    digitalWrite(10, LOW);\n    digitalWrite(11, LOW);\n    digitalWrite(12, HIGH);\n  }\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(10, OUTPUT);",
    "explica": "Configura o pino 10 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(11, OUTPUT);",
    "explica": "Configura o pino 11 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(12, OUTPUT);",
    "explica": "Configura o pino 12 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "int valor = analogRead(A0);",
    "explica": "Lê o potenciômetro (0 a 1023).",
    "icone": null
   },
   {
    "codigo": "if (valor < 341) {",
    "explica": "1023 dividido em 3: primeiro terço...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, HIGH);",
    "explica": "...acende só o vermelho...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(11, LOW);",
    "explica": "...e apaga os outros dois.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, LOW);",
    "explica": "...e apaga os outros dois.",
    "icone": null
   },
   {
    "codigo": "} else if (valor < 682) {",
    "explica": "else if testa uma condição a mais: segundo terço...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, LOW);",
    "explica": "...acende só o amarelo.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(11, HIGH);",
    "explica": "...acende só o amarelo.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, LOW);",
    "explica": "...e apaga os outros dois.",
    "icone": null
   },
   {
    "codigo": "} else {",
    "explica": "O resto (último terço)...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, LOW);",
    "explica": "...acende só o verde.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(11, LOW);",
    "explica": "...e apaga os outros dois.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, HIGH);",
    "explica": "...acende só o verde.",
    "icone": null
   },
   {
    "codigo": "}",
    "icone": null
   }
  ]
 },
 {
  "id": "pot_5",
  "setor": "pot",
  "nome": "Impedindo valores fora da faixa",
  "objetivo": "map() pode calcular mais do que o LED aceita — constrain() trava o valor.",
  "aviso": null,
  "dica": "Sem o constrain, o LED tentaria passar de 200 na parte final do giro.",
  "kit": [
   {
    "comp": "pot",
    "pino": "A0"
   },
   {
    "comp": "led",
    "pino": 11,
    "cor": "yellow"
   }
  ],
  "solucao": "void setup() {\n  pinMode(11, OUTPUT);\n}\n\nvoid loop() {\n  int valor = analogRead(A0);\n  int bruto = map(valor, 0, 1023, 0, 300);\n  int brilho = constrain(bruto, 0, 200);\n  analogWrite(11, brilho);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(11, OUTPUT);",
    "explica": "Configura o pino 11 (tem **~**, aceita PWM) como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "int valor = analogRead(A0);",
    "explica": "Lê o potenciômetro (0 a 1023).",
    "icone": null
   },
   {
    "codigo": "int bruto = map(valor, 0, 1023, 0, 300);",
    "explica": "Converte pra uma escala de 0 a 300 — mas o LED só aceita até 255!",
    "icone": null
   },
   {
    "codigo": "int brilho = constrain(bruto, 0, 200);",
    "explica": "TRAVA o valor entre 0 e 200, mesmo quando o map() calcular mais que isso.",
    "icone": null
   },
   {
    "codigo": "analogWrite(11, brilho);",
    "explica": "Escreve o brilho (já travado) no LED.",
    "icone": null
   }
  ]
 },
 {
  "id": "us_1",
  "setor": "us",
  "nome": "Medindo distância com sensor ultrassônico",
  "objetivo": "O Sensor Ultrassônico mede distância. Leia e mostre no Monitor Serial.",
  "aviso": null,
  "dica": "Ande na frente do sensor e veja o número mudar.",
  "kit": [
   {
    "comp": "sensor",
    "trig": 6,
    "echo": 7
   }
  ],
  "solucao": "void setup() {\n  Serial.begin(9600);\n  pinMode(6, OUTPUT);\n  pinMode(7, INPUT);\n}\n\nvoid loop() {\n  digitalWrite(6, LOW);\n  delayMicroseconds(2);\n  digitalWrite(6, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(6, LOW);\n  long dur = pulseIn(7, HIGH);\n  int dist = dur / 58;\n  Serial.print(\"DIST:\");\n  Serial.println(dist);\n  delay(200);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "Serial.begin(9600);",
    "explica": "Liga a comunicação com o Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "pinMode(6, OUTPUT);",
    "explica": "Configura o pino 6 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(7, INPUT);",
    "explica": "ECHO (recebe o eco de volta) como **ENTRADA**.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "Garante o TRIG desligado antes de disparar.",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(2);",
    "explica": "Pausa de 2 microssegundos — garante que o TRIG está mesmo em **LOW** antes de disparar.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, HIGH);",
    "explica": "Dispara o pulso de som.",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(10);",
    "explica": "Mantém o TRIG em **HIGH** por 10 microssegundos — o tempo mínimo que o sensor precisa para disparar o pulso de som.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "Termina o pulso.",
    "icone": null
   },
   {
    "codigo": "long dur = pulseIn(7, HIGH);",
    "explica": "Aguarda o ECHO ficar em **HIGH**, mede a duração do pulso em microssegundos e guarda o resultado na variável dur.",
    "icone": null
   },
   {
    "codigo": "int dist = dur / 58;",
    "explica": "Converte esse tempo em distância, em blocos.",
    "icone": null
   },
   {
    "codigo": "Serial.print(\"DIST:\");",
    "explica": "Escreve o texto \"DIST:\" no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "Serial.println(dist);",
    "explica": "Escreve a distância logo depois, e pula linha.",
    "icone": null
   },
   {
    "codigo": "delay(200);",
    "explica": "Uma pequena pausa entre uma leitura e outra.",
    "icone": null
   }
  ]
 },
 {
  "id": "us_2",
  "setor": "us",
  "nome": "Alarme de proximidade",
  "objetivo": "O LED vermelho acende quando algo chega PERTO do sensor.",
  "aviso": null,
  "dica": "Chegue perto do sensor pra testar, depois se afaste.",
  "kit": [
   {
    "comp": "sensor",
    "trig": 6,
    "echo": 7
   },
   {
    "comp": "led",
    "pino": 10,
    "cor": "red"
   }
  ],
  "solucao": "void setup() {\n  pinMode(10, OUTPUT);\n  pinMode(6, OUTPUT);\n  pinMode(7, INPUT);\n}\n\nvoid loop() {\n  digitalWrite(6, LOW);\n  delayMicroseconds(2);\n  digitalWrite(6, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(6, LOW);\n  long dur = pulseIn(7, HIGH);\n  int dist = dur / 58;\n  if (dist < 5) {\n    digitalWrite(10, HIGH);\n  } else {\n    digitalWrite(10, LOW);\n  }\n  delay(200);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(10, OUTPUT);",
    "explica": "Configura o pino 10 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(6, OUTPUT);",
    "explica": "Configura o pino 6 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(7, INPUT);",
    "explica": "ECHO como ENTRADA (igual à fase anterior).",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "(o pulso TRIG + pulseIn são iguais à fase anterior)",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(2);",
    "explica": "Pausa de 2 microssegundos — garante que o TRIG está mesmo em **LOW** antes de disparar.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, HIGH);",
    "explica": "Dispara o pulso de som.",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(10);",
    "explica": "Mantém o TRIG em **HIGH** por 10 microssegundos — o tempo mínimo que o sensor precisa para disparar o pulso de som.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "Termina o pulso.",
    "icone": null
   },
   {
    "codigo": "long dur = pulseIn(7, HIGH);",
    "explica": "Aguarda o ECHO ficar em **HIGH**, mede a duração do pulso em microssegundos e guarda o resultado na variável dur.",
    "icone": null
   },
   {
    "codigo": "int dist = dur / 58;",
    "explica": "Distância em blocos.",
    "icone": null
   },
   {
    "codigo": "if (dist < 5) {",
    "explica": "Menos de 5 blocos = perigo...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, HIGH);",
    "explica": "...liga o alarme.",
    "icone": null
   },
   {
    "codigo": "} else {",
    "explica": "Senão...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, LOW);",
    "explica": "...desliga.",
    "icone": null
   },
   {
    "codigo": "}",
    "icone": null
   },
   {
    "codigo": "delay(200);",
    "explica": "Uma pequena pausa entre uma leitura e outra.",
    "icone": null
   }
  ]
 },
 {
  "id": "us_3",
  "setor": "us",
  "nome": "Brilho pela distância",
  "objetivo": "Agora o LED não só liga/desliga — o BRILHO acompanha a distância.",
  "aviso": null,
  "dica": "Afaste-se bem devagar do sensor pra ver o brilho aumentar todo.",
  "kit": [
   {
    "comp": "sensor",
    "trig": 6,
    "echo": 7
   },
   {
    "comp": "led",
    "pino": 11,
    "cor": "yellow"
   }
  ],
  "solucao": "void setup() {\n  pinMode(11, OUTPUT);\n  pinMode(6, OUTPUT);\n  pinMode(7, INPUT);\n}\n\nvoid loop() {\n  digitalWrite(6, LOW);\n  delayMicroseconds(2);\n  digitalWrite(6, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(6, LOW);\n  long dur = pulseIn(7, HIGH);\n  int dist = dur / 58;\n  int brilho = map(dist, 0, 20, 0, 255);\n  analogWrite(11, brilho);\n  delay(200);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(11, OUTPUT);",
    "explica": "Configura o pino 11 (tem **~**, aceita PWM) como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(6, OUTPUT);",
    "explica": "Configura o pino 6 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(7, INPUT);",
    "explica": "ECHO como **ENTRADA**.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "(o pulso TRIG + pulseIn são iguais às fases anteriores)",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(2);",
    "explica": "Pausa de 2 microssegundos — garante que o TRIG está mesmo em **LOW** antes de disparar.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, HIGH);",
    "explica": "Dispara o pulso de som.",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(10);",
    "explica": "Mantém o TRIG em **HIGH** por 10 microssegundos — o tempo mínimo que o sensor precisa para disparar o pulso de som.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "Termina o pulso.",
    "icone": null
   },
   {
    "codigo": "long dur = pulseIn(7, HIGH);",
    "explica": "Aguarda o ECHO ficar em **HIGH**, mede a duração do pulso em microssegundos e guarda o resultado na variável dur.",
    "icone": null
   },
   {
    "codigo": "int dist = dur / 58;",
    "explica": "Distância em blocos.",
    "icone": null
   },
   {
    "codigo": "int brilho = map(dist, 0, 20, 0, 255);",
    "explica": "Converte blocos (0 a 20) pra escala do PWM (0-255).",
    "icone": null
   },
   {
    "codigo": "analogWrite(11, brilho);",
    "explica": "Escreve o brilho convertido no LED.",
    "icone": null
   },
   {
    "codigo": "delay(200);",
    "explica": "Uma pequena pausa entre uma leitura e outra.",
    "icone": null
   }
  ]
 },
 {
  "id": "us_4",
  "setor": "us",
  "nome": "Barra de proximidade com LEDs",
  "objetivo": "Três LEDs avisam o quão perto algo chegou — só UM aceso por vez.",
  "aviso": null,
  "dica": "Em CADA bloco, lembre de apagar os LEDs que não são desse bloco.",
  "kit": [
   {
    "comp": "sensor",
    "trig": 6,
    "echo": 7
   },
   {
    "comp": "led",
    "pino": 12,
    "cor": "green"
   },
   {
    "comp": "led",
    "pino": 11,
    "cor": "yellow"
   },
   {
    "comp": "led",
    "pino": 10,
    "cor": "red"
   }
  ],
  "solucao": "void setup() {\n  pinMode(12, OUTPUT);\n  pinMode(11, OUTPUT);\n  pinMode(10, OUTPUT);\n  pinMode(6, OUTPUT);\n  pinMode(7, INPUT);\n}\n\nvoid loop() {\n  digitalWrite(6, LOW);\n  delayMicroseconds(2);\n  digitalWrite(6, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(6, LOW);\n  long dur = pulseIn(7, HIGH);\n  int dist = dur / 58;\n  if (dist <= 6) {\n    digitalWrite(12, LOW);\n    digitalWrite(11, LOW);\n    digitalWrite(10, HIGH);\n  } else if (dist <= 13) {\n    digitalWrite(12, LOW);\n    digitalWrite(11, HIGH);\n    digitalWrite(10, LOW);\n  } else {\n    digitalWrite(12, HIGH);\n    digitalWrite(11, LOW);\n    digitalWrite(10, LOW);\n  }\n  delay(200);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(12, OUTPUT);",
    "explica": "Configura o pino 12 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(11, OUTPUT);",
    "explica": "Configura o pino 11 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(10, OUTPUT);",
    "explica": "Configura o pino 10 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(6, OUTPUT);",
    "explica": "Configura o pino 6 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(7, INPUT);",
    "explica": "ECHO como **ENTRADA**.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "(o pulso TRIG + pulseIn são iguais às fases anteriores)",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(2);",
    "explica": "Pausa de 2 microssegundos — garante que o TRIG está mesmo em **LOW** antes de disparar.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, HIGH);",
    "explica": "Dispara o pulso de som.",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(10);",
    "explica": "Mantém o TRIG em **HIGH** por 10 microssegundos — o tempo mínimo que o sensor precisa para disparar o pulso de som.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "Termina o pulso.",
    "icone": null
   },
   {
    "codigo": "long dur = pulseIn(7, HIGH);",
    "explica": "Aguarda o ECHO ficar em **HIGH**, mede a duração do pulso em microssegundos e guarda o resultado na variável dur.",
    "icone": null
   },
   {
    "codigo": "int dist = dur / 58;",
    "explica": "Distância em blocos.",
    "icone": null
   },
   {
    "codigo": "if (dist <= 6) {",
    "explica": "Perto (até 6 blocos)...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, LOW);",
    "explica": "...acende só o vermelho.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(11, LOW);",
    "explica": "...e apaga os outros dois.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, HIGH);",
    "explica": "...acende só o vermelho.",
    "icone": null
   },
   {
    "codigo": "} else if (dist <= 13) {",
    "explica": "Médio (até 13 blocos)...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, LOW);",
    "explica": "...acende só o amarelo.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(11, HIGH);",
    "explica": "...acende só o amarelo.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, LOW);",
    "explica": "...e apaga os outros dois.",
    "icone": null
   },
   {
    "codigo": "} else {",
    "explica": "Longe (mais de 13 blocos)...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(12, HIGH);",
    "explica": "...acende só o verde.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(11, LOW);",
    "explica": "...e apaga os outros dois.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, LOW);",
    "explica": "...e apaga os outros dois.",
    "icone": null
   },
   {
    "codigo": "}",
    "icone": null
   },
   {
    "codigo": "delay(200);",
    "explica": "Uma pequena pausa entre uma leitura e outra.",
    "icone": null
   }
  ]
 },
 {
  "id": "us_5",
  "setor": "us",
  "nome": "Limitando a leitura do sensor",
  "objetivo": "map() pode calcular mais do que o LED aceita — constrain() trava o valor.",
  "aviso": null,
  "dica": "Sem o constrain, o LED tentaria passar de 200 quando você chegasse bem perto.",
  "kit": [
   {
    "comp": "sensor",
    "trig": 6,
    "echo": 7
   },
   {
    "comp": "led",
    "pino": 11,
    "cor": "yellow"
   }
  ],
  "solucao": "void setup() {\n  pinMode(11, OUTPUT);\n  pinMode(6, OUTPUT);\n  pinMode(7, INPUT);\n}\n\nvoid loop() {\n  digitalWrite(6, LOW);\n  delayMicroseconds(2);\n  digitalWrite(6, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(6, LOW);\n  long dur = pulseIn(7, HIGH);\n  int dist = dur / 58;\n  int bruto = map(dist, 0, 20, 0, 300);\n  int brilho = constrain(bruto, 0, 200);\n  analogWrite(11, brilho);\n  delay(200);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "pinMode(11, OUTPUT);",
    "explica": "Configura o pino 11 (tem **~**, aceita PWM) como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(6, OUTPUT);",
    "explica": "Configura o pino 6 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(7, INPUT);",
    "explica": "ECHO como **ENTRADA**.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "(o pulso TRIG + pulseIn são iguais às fases anteriores)",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(2);",
    "explica": "Pausa de 2 microssegundos — garante que o TRIG está mesmo em **LOW** antes de disparar.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, HIGH);",
    "explica": "Dispara o pulso de som.",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(10);",
    "explica": "Mantém o TRIG em **HIGH** por 10 microssegundos — o tempo mínimo que o sensor precisa para disparar o pulso de som.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "Termina o pulso.",
    "icone": null
   },
   {
    "codigo": "long dur = pulseIn(7, HIGH);",
    "explica": "Aguarda o ECHO ficar em **HIGH**, mede a duração do pulso em microssegundos e guarda o resultado na variável dur.",
    "icone": null
   },
   {
    "codigo": "int dist = dur / 58;",
    "explica": "Distância em blocos.",
    "icone": null
   },
   {
    "codigo": "int bruto = map(dist, 0, 20, 0, 300);",
    "explica": "Converte pra uma escala de 0 a 300 — mas o LED só aceita até 255!",
    "icone": null
   },
   {
    "codigo": "int brilho = constrain(bruto, 0, 200);",
    "explica": "TRAVA o valor entre 0 e 200, mesmo quando o map() calcular mais que isso.",
    "icone": null
   },
   {
    "codigo": "analogWrite(11, brilho);",
    "explica": "Escreve o brilho (já travado) no LED.",
    "icone": null
   },
   {
    "codigo": "delay(200);",
    "explica": "Uma pequena pausa entre uma leitura e outra.",
    "icone": null
   }
  ]
 },
 {
  "id": "buz_1",
  "setor": "buzzer",
  "nome": "Tocando a primeira nota",
  "objetivo": "Toque uma nota contínua de 440 Hz no buzzer passivo ligado ao D5.",
  "aviso": "Na placa física, use buzzer piezo passivo adequado ao pino, com sinal em D5 e negativo no GND. Buzzer ativo não reproduz as notas da mesma forma.",
  "dica": "Configure D5 com pinMode(5, OUTPUT); no setup(). No loop(), use tone(5, 440); para manter a nota contínua.",
  "kit": [
   {
    "comp": "buzzer",
    "pino": 5
   }
  ],
  "solucao": "void setup() {\n  pinMode(5, OUTPUT);\n}\n\nvoid loop() {\n  tone(5, 440);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "  pinMode(5, OUTPUT);",
    "explica": "Configura **D5** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  tone(5, 440);",
    "explica": "Mantém uma nota contínua de **440 Hz** no buzzer passivo ligado ao D5. Sem duração, o tom continua até noTone(). Repetir a mesma frequência no loop não cria pausas; Hz muda a altura do som, não o volume.",
    "icone": null
   }
  ]
 },
 {
  "id": "buz_2",
  "setor": "buzzer",
  "nome": "Som e silêncio",
  "objetivo": "Alterne 700 ms de som de 440 Hz e 700 ms de silêncio, repetidamente.",
  "aviso": "Na placa física, use buzzer piezo passivo adequado ao pino, com sinal em D5 e negativo no GND. Buzzer ativo não reproduz as notas da mesma forma.",
  "dica": "tone(5, 440); delay(700); noTone(5); delay(700);",
  "kit": [
   {
    "comp": "buzzer",
    "pino": 5
   }
  ],
  "solucao": "void setup() {\n  pinMode(5, OUTPUT);\n}\n\nvoid loop() {\n  tone(5, 440);\n  delay(700);\n  noTone(5);\n  delay(700);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "  pinMode(5, OUTPUT);",
    "explica": "Configura **D5** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  tone(5, 440);",
    "explica": "Gera uma onda quadrada de **440 Hz** no pino 5 para um buzzer passivo. Continua até noTone() ou outra frequência. Hz altera a altura do som, não o volume.",
    "icone": null
   },
   {
    "codigo": "  delay(700);",
    "explica": "Espera **700 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   },
   {
    "codigo": "  noTone(5);",
    "explica": "Interrompe a onda gerada por tone() neste pino e encerra o som do buzzer passivo.",
    "icone": null
   },
   {
    "codigo": "  delay(700);",
    "explica": "Espera **700 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   }
  ]
 },
 {
  "id": "buz_3",
  "setor": "buzzer",
  "nome": "Campainha com botão",
  "objetivo": "Toque 660 Hz enquanto o botão D2 estiver pressionado e fique em silêncio ao soltá-lo.",
  "aviso": "Na placa física, use buzzer piezo passivo adequado ao pino, com sinal em D5 e negativo no GND. Buzzer ativo não reproduz as notas da mesma forma. Botão entre D2 e GND; INPUT_PULLUP mantém HIGH quando solto.",
  "dica": "Leia D2 com INPUT_PULLUP; no ramo LOW use tone(5, 660) e no outro noTone(5).",
  "kit": [
   {
    "comp": "buzzer",
    "pino": 5
   },
   {
    "comp": "button",
    "pino": 2
   }
  ],
  "solucao": "void setup() {\n  pinMode(5, OUTPUT);\n  pinMode(2, INPUT_PULLUP);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int estado = digitalRead(2);\n  if (estado == LOW) {\n    tone(5, 660);\n    Serial.println(\"ESTADO:TOCANDO\");\n  } else {\n    noTone(5);\n    Serial.println(\"ESTADO:SILENCIO\");\n  }\n  delay(200);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "  pinMode(5, OUTPUT);",
    "explica": "Configura **D5** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(2, INPUT_PULLUP);",
    "explica": "Configura **D2** como entrada com resistor pull-up interno. Ligue o botão entre D2 e GND; pressionado será LOW.",
    "icone": null
   },
   {
    "codigo": "  Serial.begin(9600);",
    "explica": "Inicializa a comunicação serial em **9600 baud**. Selecione a mesma taxa no Monitor Serial; a chamada não abre a janela.",
    "icone": null
   },
   {
    "codigo": "  int estado = digitalRead(2);",
    "explica": "Lê D2: com INPUT_PULLUP, botão solto é HIGH e pressionado contra GND é LOW.",
    "icone": null
   },
   {
    "codigo": "  if (estado == LOW) {",
    "explica": "Executa o bloco sonoro quando o botão liga D2 ao GND e a leitura é **LOW**.",
    "icone": null
   },
   {
    "codigo": "    tone(5, 660);",
    "explica": "Gera uma onda quadrada de **660 Hz** no pino 5 para um buzzer passivo. Continua até noTone() ou outra frequência. Hz altera a altura do som, não o volume.",
    "icone": null
   },
   {
    "codigo": "    Serial.println(\"ESTADO:TOCANDO\");",
    "explica": "Envia o texto **ESTADO:TOCANDO** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "  } else {",
    "explica": "Abre o caminho alternativo, executado quando a condição do if é falsa.",
    "icone": null
   },
   {
    "codigo": "    noTone(5);",
    "explica": "Interrompe a onda gerada por tone() neste pino e encerra o som do buzzer passivo.",
    "icone": null
   },
   {
    "codigo": "    Serial.println(\"ESTADO:SILENCIO\");",
    "explica": "Envia o texto **ESTADO:SILENCIO** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  delay(200);",
    "explica": "Espera **200 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   }
  ]
 },
 {
  "id": "buz_4",
  "setor": "buzzer",
  "nome": "Frequência pelo potenciômetro",
  "objetivo": "Faça o potenciômetro A0 controlar a frequência do buzzer D5 de 440 a 1320 Hz.",
  "aviso": "Na placa física, use buzzer piezo passivo adequado ao pino, com sinal em D5 e negativo no GND. Buzzer ativo não reproduz as notas da mesma forma. Potenciômetro: extremos em 5V/GND e cursor central em A0.",
  "dica": "int freq = map(analogRead(A0), 0, 1023, 440, 1320); tone(5, freq);",
  "kit": [
   {
    "comp": "buzzer",
    "pino": 5
   },
   {
    "comp": "pot",
    "pino": "A0"
   }
  ],
  "solucao": "void setup() {\n  pinMode(5, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int leitura = analogRead(A0);\n  int freq = map(leitura, 0, 1023, 440, 1320);\n  tone(5, freq);\n  Serial.print(\"FREQ:\");\n  Serial.println(freq);\n  delay(200);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "  pinMode(5, OUTPUT);",
    "explica": "Configura **D5** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  Serial.begin(9600);",
    "explica": "Inicializa a comunicação serial em **9600 baud**. Selecione a mesma taxa no Monitor Serial; a chamada não abre a janela.",
    "icone": null
   },
   {
    "codigo": "  int leitura = analogRead(A0);",
    "explica": "Lê a tensão do cursor do potenciômetro em **A0**: no UNO, a leitura vai de 0 a 1023 com a referência padrão.",
    "icone": null
   },
   {
    "codigo": "  int freq = map(leitura, 0, 1023, 440, 1320);",
    "explica": "Converte a leitura para **440–1320 Hz**. map() usa aritmética inteira e não limita valores fora da faixa.",
    "icone": null
   },
   {
    "codigo": "  tone(5, freq);",
    "explica": "Gera uma onda quadrada de **freq Hz** no pino 5 para um buzzer passivo. Continua até noTone() ou outra frequência. Hz altera a altura do som, não o volume.",
    "icone": null
   },
   {
    "codigo": "  Serial.print(\"FREQ:\");",
    "explica": "Envia o texto **FREQ:** sem quebrar a linha; a próxima impressão continua depois dele.",
    "icone": null
   },
   {
    "codigo": "  Serial.println(freq);",
    "explica": "Envia o valor atual de **freq** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "  delay(200);",
    "explica": "Espera **200 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   }
  ]
 },
 {
  "id": "buz_5",
  "setor": "buzzer",
  "nome": "Alarme de proximidade",
  "objetivo": "Faça bips de 300 ms abaixo de 5 cm; sem eco válido ou a partir de 5 cm, mantenha silêncio.",
  "aviso": "Na placa física, use buzzer piezo passivo adequado ao pino, com sinal em D5 e negativo no GND. Buzzer ativo não reproduz as notas da mesma forma. HC-SR04: VCC em 5V, GND comum, TRIG em D6 e ECHO em D7. O eco real fornece cm por dur/58; no jogo, cada bloco corresponde a 1 cm simulado, sem reproduzir a escala física do mundo.",
  "dica": "Teste longe, perto e exatamente no limiar. Sem eco, o buzzer deve silenciar; SEM ECO não é uma distância zero.",
  "kit": [
   {
    "comp": "buzzer",
    "pino": 5
   },
   {
    "comp": "sensor",
    "trig": 6,
    "echo": 7
   }
  ],
  "solucao": "void setup() {\n  pinMode(5, OUTPUT);\n  pinMode(6, OUTPUT);\n  pinMode(7, INPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(6, LOW);\n  delayMicroseconds(2);\n  digitalWrite(6, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(6, LOW);\n  unsigned long dur = pulseIn(7, HIGH, 30000);\n  if (dur == 0) {\n    noTone(5);\n    Serial.println(\"SEM ECO\");\n    delay(600);\n    return;\n  }\n  int dist = dur / 58;\n  Serial.print(\"DIST:\");\n  Serial.println(dist);\n  if (dist < 5) {\n    tone(5, 880, 300);\n    Serial.println(\"ALARME:ATIVO\");\n  } else {\n    noTone(5);\n    Serial.println(\"ALARME:LIVRE\");\n  }\n  delay(600);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "  pinMode(5, OUTPUT);",
    "explica": "Configura **D5** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(6, OUTPUT);",
    "explica": "Configura **6** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(7, INPUT);",
    "explica": "Configura **D7** como entrada para receber o pulso ECHO do sensor.",
    "icone": null
   },
   {
    "codigo": "  Serial.begin(9600);",
    "explica": "Inicializa a comunicação serial em **9600 baud**. Selecione a mesma taxa no Monitor Serial; a chamada não abre a janela.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(6, LOW);",
    "explica": "Coloca **TRIG/D6** em LOW. Prepara ou encerra o pulso de disparo.",
    "icone": null
   },
   {
    "codigo": "  delayMicroseconds(2);",
    "explica": "Espera **2 microssegundos** antes da próxima instrução. 1000 us equivalem a 1 ms.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(6, HIGH);",
    "explica": "Coloca **TRIG/D6** em HIGH. Mantido por 10 us, inicia a medição do HC-SR04.",
    "icone": null
   },
   {
    "codigo": "  delayMicroseconds(10);",
    "explica": "Espera **10 microssegundos** antes da próxima instrução. 1000 us equivalem a 1 ms.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(6, LOW);",
    "explica": "Coloca **TRIG/D6** em LOW. Prepara ou encerra o pulso de disparo.",
    "icone": null
   },
   {
    "codigo": "  unsigned long dur = pulseIn(7, HIGH, 30000);",
    "explica": "Mede o pulso HIGH em ECHO/D7, em **microssegundos**. Retorna 0 se não completar a medição em até 30000 us.",
    "icone": null
   },
   {
    "codigo": "  if (dur == 0) {",
    "explica": "Trata a ausência de eco; zero retornado por pulseIn não significa um objeto a zero centímetros.",
    "icone": null
   },
   {
    "codigo": "    noTone(5);",
    "explica": "Interrompe a onda gerada por tone() neste pino e encerra o som do buzzer passivo.",
    "icone": null
   },
   {
    "codigo": "    Serial.println(\"SEM ECO\");",
    "explica": "Envia o texto **SEM ECO** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "    delay(600);",
    "explica": "Espera **600 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   },
   {
    "codigo": "    return;",
    "explica": "Encerra esta passagem do loop; a próxima passagem fará uma nova medição.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  int dist = dur / 58;",
    "explica": "Para o HC-SR04, divide a ida e volta do eco por aproximadamente **58 us/cm**. A divisão inteira descarta a parte decimal. No jogo, 1 bloco corresponde a 1 cm simulado.",
    "icone": null
   },
   {
    "codigo": "  Serial.print(\"DIST:\");",
    "explica": "Envia o texto **DIST:** sem quebrar a linha; a próxima impressão continua depois dele.",
    "icone": null
   },
   {
    "codigo": "  Serial.println(dist);",
    "explica": "Envia o valor atual de **dist** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "  if (dist < 5) {",
    "explica": "Ativa o alarme abaixo de **5 cm** (5 blocos na escala do jogo). Exatamente 5 fica fora do alarme.",
    "icone": null
   },
   {
    "codigo": "    tone(5, 880, 300);",
    "explica": "Gera uma onda quadrada de **880 Hz** no pino 5 para um buzzer passivo. O tom termina após 300 ms; tone() não bloqueia a execução.",
    "icone": null
   },
   {
    "codigo": "    Serial.println(\"ALARME:ATIVO\");",
    "explica": "Envia o texto **ALARME:ATIVO** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "  } else {",
    "explica": "Abre o caminho alternativo, executado quando a condição do if é falsa.",
    "icone": null
   },
   {
    "codigo": "    noTone(5);",
    "explica": "Interrompe a onda gerada por tone() neste pino e encerra o som do buzzer passivo.",
    "icone": null
   },
   {
    "codigo": "    Serial.println(\"ALARME:LIVRE\");",
    "explica": "Envia o texto **ALARME:LIVRE** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  delay(600);",
    "explica": "Espera **600 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   }
  ]
 },
 {
  "id": "servo_1",
  "setor": "servo",
  "nome": "Posicionando um servo motor",
  "objetivo": "O Servo Motor gira até um ângulo entre 0° e 180° — e FICA lá.",
  "aviso": "**NÃO** encoste no braço enquanto ele gira — ele empurra de verdade e ~~pode queimar~~.",
  "dica": "NÃO encoste no braço enquanto ele gira — ele empurra de verdade e pode queimar!",
  "kit": [
   {
    "comp": "servo",
    "pino": 9
   }
  ],
  "solucao": "#include <Servo.h>\nServo motor;\n\nvoid setup() {\n  motor.attach(9);\n}\n\nvoid loop() {\n  motor.write(180);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "#include <Servo.h>",
    "explica": "Importa a biblioteca que sabe controlar servos.",
    "icone": null
   },
   {
    "codigo": "Servo motor;",
    "explica": "Cria o objeto \"motor\", que vai representar o servo no código.",
    "icone": null
   },
   {
    "codigo": "motor.attach(9);",
    "explica": "Liga o objeto \"motor\" ao pino 9, onde o servo está conectado.",
    "icone": null
   },
   {
    "codigo": "motor.write(180);",
    "explica": "Gira o servo até 180° (o máximo) e mantém ele lá.",
    "icone": null
   }
  ]
 },
 {
  "id": "servo_2",
  "setor": "servo",
  "nome": "Vai-e-vem do servo motor",
  "objetivo": "Agora o braço vai e volta sozinho, sem parar.",
  "aviso": null,
  "dica": "Fica alternando pra sempre, porque o loop() se repete.",
  "kit": [
   {
    "comp": "servo",
    "pino": 9
   }
  ],
  "solucao": "#include <Servo.h>\nServo motor;\n\nvoid setup() {\n  motor.attach(9);\n}\n\nvoid loop() {\n  motor.write(180);\n  delay(800);\n  motor.write(0);\n  delay(800);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "#include <Servo.h>",
    "icone": null
   },
   {
    "codigo": "Servo motor;",
    "icone": null
   },
   {
    "codigo": "motor.attach(9);",
    "explica": "Liga o objeto \"motor\" ao pino 9.",
    "icone": null
   },
   {
    "codigo": "motor.write(180);",
    "explica": "Gira o servo pra um lado.",
    "icone": null
   },
   {
    "codigo": "delay(800);",
    "explica": "Espera 800 milissegundos.",
    "icone": null
   },
   {
    "codigo": "motor.write(0);",
    "explica": "Gira o servo pro outro lado (0°).",
    "icone": null
   },
   {
    "codigo": "delay(800);",
    "explica": "Espera 800 milissegundos.",
    "icone": null
   }
  ]
 },
 {
  "id": "servo_3",
  "setor": "servo",
  "nome": "Servo comandado por potenciômetro",
  "objetivo": "O ângulo do servo agora segue o potenciômetro, igual você já fez com o LED.",
  "aviso": null,
  "dica": "Gire o potenciômetro de ponta a ponta pra ver o servo acompanhar todo o curso.",
  "kit": [
   {
    "comp": "pot",
    "pino": "A0"
   },
   {
    "comp": "servo",
    "pino": 9
   }
  ],
  "solucao": "#include <Servo.h>\nServo motor;\n\nvoid setup() {\n  motor.attach(9);\n}\n\nvoid loop() {\n  int valor = analogRead(A0);\n  int angulo = map(valor, 0, 1023, 0, 180);\n  motor.write(angulo);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "#include <Servo.h>",
    "icone": null
   },
   {
    "codigo": "Servo motor;",
    "icone": null
   },
   {
    "codigo": "motor.attach(9);",
    "explica": "Liga o objeto \"motor\" ao pino 9.",
    "icone": null
   },
   {
    "codigo": "int valor = analogRead(A0);",
    "explica": "Lê o potenciômetro (0 a 1023).",
    "icone": null
   },
   {
    "codigo": "int angulo = map(valor, 0, 1023, 0, 180);",
    "explica": "Converte a escala do pot (0-1023) pra escala de ângulo (0°-180°).",
    "icone": null
   },
   {
    "codigo": "motor.write(angulo);",
    "explica": "Gira o servo pro ângulo convertido.",
    "icone": null
   }
  ]
 },
 {
  "id": "servo_4",
  "setor": "servo",
  "nome": "Servo comandado por sensor",
  "objetivo": "Agora é o Sensor Ultrassônico que controla o ângulo do servo.",
  "aviso": null,
  "dica": "Afaste-se e aproxime-se bem devagar pra ver o braço acompanhar todo o curso.",
  "kit": [
   {
    "comp": "sensor",
    "trig": 6,
    "echo": 7
   },
   {
    "comp": "servo",
    "pino": 9
   }
  ],
  "solucao": "#include <Servo.h>\nServo motor;\n\nvoid setup() {\n  motor.attach(9);\n  pinMode(6, OUTPUT);\n  pinMode(7, INPUT);\n}\n\nvoid loop() {\n  digitalWrite(6, LOW);\n  delayMicroseconds(2);\n  digitalWrite(6, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(6, LOW);\n  long dur = pulseIn(7, HIGH);\n  int dist = dur / 58;\n  int angulo = map(dist, 0, 20, 0, 180);\n  motor.write(angulo);\n  delay(200);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "#include <Servo.h>",
    "icone": null
   },
   {
    "codigo": "Servo motor;",
    "icone": null
   },
   {
    "codigo": "motor.attach(9);",
    "explica": "Liga o objeto \"motor\" ao pino 9.",
    "icone": null
   },
   {
    "codigo": "pinMode(6, OUTPUT);",
    "explica": "Configura o pino 6 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(7, INPUT);",
    "explica": "ECHO como **ENTRADA**.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "(o pulso TRIG + pulseIn são iguais ao Setor 4)",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(2);",
    "explica": "Pausa de 2 microssegundos — garante que o TRIG está mesmo em **LOW** antes de disparar.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, HIGH);",
    "explica": "Dispara o pulso de som.",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(10);",
    "explica": "Mantém o TRIG em **HIGH** por 10 microssegundos — o tempo mínimo que o sensor precisa para disparar o pulso de som.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "Termina o pulso.",
    "icone": null
   },
   {
    "codigo": "long dur = pulseIn(7, HIGH);",
    "explica": "Aguarda o ECHO ficar em **HIGH**, mede a duração do pulso em microssegundos e guarda o resultado na variável dur.",
    "icone": null
   },
   {
    "codigo": "int dist = dur / 58;",
    "explica": "Distância em blocos.",
    "icone": null
   },
   {
    "codigo": "int angulo = map(dist, 0, 20, 0, 180);",
    "explica": "Converte a distância pra ângulo (0°-180°).",
    "icone": null
   },
   {
    "codigo": "motor.write(angulo);",
    "explica": "Gira o servo pro ângulo convertido.",
    "icone": null
   },
   {
    "codigo": "delay(200);",
    "explica": "Uma pequena pausa entre uma leitura e outra.",
    "icone": null
   }
  ]
 },
 {
  "id": "servo_5",
  "setor": "servo",
  "nome": "Radar com servo e sensor",
  "objetivo": "O radar gira sozinho E acende o alarme quando algo chega perto.",
  "aviso": null,
  "dica": "As duas partes ficam dentro do mesmo loop(), uma depois da outra.",
  "kit": [
   {
    "comp": "sensor",
    "trig": 6,
    "echo": 7
   },
   {
    "comp": "servo",
    "pino": 9
   },
   {
    "comp": "led",
    "pino": 10,
    "cor": "red"
   }
  ],
  "solucao": "#include <Servo.h>\nServo motor;\n\nvoid setup() {\n  motor.attach(9);\n  pinMode(10, OUTPUT);\n  pinMode(6, OUTPUT);\n  pinMode(7, INPUT);\n}\n\nvoid loop() {\n  motor.write(180);\n  delay(500);\n  motor.write(0);\n  delay(500);\n\n  digitalWrite(6, LOW);\n  delayMicroseconds(2);\n  digitalWrite(6, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(6, LOW);\n  long dur = pulseIn(7, HIGH);\n  int dist = dur / 58;\n  if (dist < 5) {\n    digitalWrite(10, HIGH);\n  } else {\n    digitalWrite(10, LOW);\n  }\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "#include <Servo.h>",
    "icone": null
   },
   {
    "codigo": "Servo motor;",
    "icone": null
   },
   {
    "codigo": "motor.attach(9);",
    "explica": "Liga o objeto \"motor\" ao pino 9.",
    "icone": null
   },
   {
    "codigo": "pinMode(10, OUTPUT);",
    "explica": "Configura o pino 10 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(6, OUTPUT);",
    "explica": "Configura o pino 6 como **SAÍDA**.",
    "icone": null
   },
   {
    "codigo": "pinMode(7, INPUT);",
    "explica": "ECHO como **ENTRADA**.",
    "icone": null
   },
   {
    "codigo": "motor.write(180);",
    "explica": "Gira o servo pra um lado...",
    "icone": null
   },
   {
    "codigo": "delay(500);",
    "explica": "Espera 500 milissegundos.",
    "icone": null
   },
   {
    "codigo": "motor.write(0);",
    "explica": "...e pro outro, varrendo como um radar.",
    "icone": null
   },
   {
    "codigo": "delay(500);",
    "explica": "Espera 500 milissegundos.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "(o pulso TRIG + pulseIn são iguais aos de sempre)",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(2);",
    "explica": "Pausa de 2 microssegundos — garante que o TRIG está mesmo em **LOW** antes de disparar.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, HIGH);",
    "explica": "Dispara o pulso de som.",
    "icone": null
   },
   {
    "codigo": "delayMicroseconds(10);",
    "explica": "Mantém o TRIG em **HIGH** por 10 microssegundos — o tempo mínimo que o sensor precisa para disparar o pulso de som.",
    "icone": null
   },
   {
    "codigo": "digitalWrite(6, LOW);",
    "explica": "Termina o pulso.",
    "icone": null
   },
   {
    "codigo": "long dur = pulseIn(7, HIGH);",
    "explica": "Aguarda o ECHO ficar em **HIGH**, mede a duração do pulso em microssegundos e guarda o resultado na variável dur.",
    "icone": null
   },
   {
    "codigo": "int dist = dur / 58;",
    "explica": "Distância em blocos.",
    "icone": null
   },
   {
    "codigo": "if (dist < 5) {",
    "explica": "Menos de 5 blocos = perigo...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, HIGH);",
    "explica": "...liga o alarme.",
    "icone": null
   },
   {
    "codigo": "} else {",
    "explica": "Senão...",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(10, LOW);",
    "explica": "...desliga.",
    "icone": null
   },
   {
    "codigo": "}",
    "icone": null
   }
  ]
 },
 {
  "id": "disp_1",
  "setor": "d7",
  "nome": "Formando o número 1",
  "objetivo": "Mostre 1: acenda somente b/D3 e c/D4 e apague os outros segmentos, inclusive DP.",
  "aviso": "Use display de **cátodo comum**, COM no GND e um resistor em série por segmento conectado, inclusive DP. No jogo são 220 ohms; na placa, dimensione os resistores pela corrente do LED e pelos limites do UNO.",
  "dica": "O 1 usa apenas b e c: HIGH em D3 e D4; LOW nos outros seis pinos.",
  "kit": [
   {
    "comp": "display1"
   }
  ],
  "solucao": "void setup() {\n  pinMode(2, OUTPUT);\n  pinMode(3, OUTPUT);\n  pinMode(4, OUTPUT);\n  pinMode(5, OUTPUT);\n  pinMode(6, OUTPUT);\n  pinMode(7, OUTPUT);\n  pinMode(8, OUTPUT);\n  pinMode(9, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(2, LOW);\n  digitalWrite(3, HIGH);\n  digitalWrite(4, HIGH);\n  digitalWrite(5, LOW);\n  digitalWrite(6, LOW);\n  digitalWrite(7, LOW);\n  digitalWrite(8, LOW);\n  digitalWrite(9, LOW);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "  pinMode(2, OUTPUT);",
    "explica": "Configura **2** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(3, OUTPUT);",
    "explica": "Configura **3** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(4, OUTPUT);",
    "explica": "Configura **4** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(5, OUTPUT);",
    "explica": "Configura **5** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(6, OUTPUT);",
    "explica": "Configura **6** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(7, OUTPUT);",
    "explica": "Configura **7** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(8, OUTPUT);",
    "explica": "Configura **8** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(9, OUTPUT);",
    "explica": "Configura **9** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(2, LOW);",
    "explica": "Apaga o segmento **a** pelo pino 2. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(3, HIGH);",
    "explica": "Acende o segmento **b** pelo pino 3. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(4, HIGH);",
    "explica": "Acende o segmento **c** pelo pino 4. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(5, LOW);",
    "explica": "Apaga o segmento **d** pelo pino 5. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(6, LOW);",
    "explica": "Apaga o segmento **e** pelo pino 6. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(7, LOW);",
    "explica": "Apaga o segmento **f** pelo pino 7. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(8, LOW);",
    "explica": "Apaga o segmento **g** pelo pino 8. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(9, LOW);",
    "explica": "Apaga o segmento **DP** pelo pino 9. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   }
  ]
 },
 {
  "id": "disp_2",
  "setor": "d7",
  "nome": "Alternando 0 e 8",
  "objetivo": "Alterne 0 e 8 a cada 800 ms; mantenha o ponto decimal apagado.",
  "aviso": "Use display de **cátodo comum**, COM no GND e um resistor em série por segmento conectado, inclusive DP. No jogo são 220 ohms; na placa, dimensione os resistores pela corrente do LED e pelos limites do UNO.",
  "dica": "Deixe a–f HIGH; alterne apenas g entre LOW e HIGH com delay(800).",
  "kit": [
   {
    "comp": "display1"
   }
  ],
  "solucao": "void setup() {\n  for (int p = 2; p <= 9; p++) {\n    pinMode(p, OUTPUT);\n  }\n}\n\nvoid loop() {\n  digitalWrite(9, LOW);\n  digitalWrite(2, HIGH);\n  digitalWrite(3, HIGH);\n  digitalWrite(4, HIGH);\n  digitalWrite(5, HIGH);\n  digitalWrite(6, HIGH);\n  digitalWrite(7, HIGH);\n  digitalWrite(8, LOW);\n  delay(800);\n  digitalWrite(8, HIGH);\n  delay(800);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "  for (int p = 2; p <= 9; p++) {",
    "explica": "Repete o bloco com p de 2 até 9 para configurar os oito pinos do display.",
    "icone": null
   },
   {
    "codigo": "    pinMode(p, OUTPUT);",
    "explica": "Configura o pino selecionado pelo índice como saída digital.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(9, LOW);",
    "explica": "Apaga o segmento **DP** pelo pino 9. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(2, HIGH);",
    "explica": "Acende o segmento **a** pelo pino 2. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(3, HIGH);",
    "explica": "Acende o segmento **b** pelo pino 3. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(4, HIGH);",
    "explica": "Acende o segmento **c** pelo pino 4. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(5, HIGH);",
    "explica": "Acende o segmento **d** pelo pino 5. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(6, HIGH);",
    "explica": "Acende o segmento **e** pelo pino 6. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(7, HIGH);",
    "explica": "Acende o segmento **f** pelo pino 7. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(8, LOW);",
    "explica": "Apaga o segmento **g** pelo pino 8. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  delay(800);",
    "explica": "Espera **800 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(8, HIGH);",
    "explica": "Acende o segmento **g** pelo pino 8. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  delay(800);",
    "explica": "Espera **800 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   }
  ]
 },
 {
  "id": "disp_3",
  "setor": "d7",
  "nome": "Contando de 0 a 9",
  "objetivo": "Conte de 0 a 9 com 600 ms por dígito e envie DIGITO:<valor> ao Monitor Serial.",
  "aviso": "Use display de **cátodo comum**, COM no GND e um resistor em série por segmento conectado, inclusive DP. No jogo são 220 ohms; na placa, dimensione os resistores pela corrente do LED e pelos limites do UNO.",
  "dica": "Declare pinos[7], digitos[10][7], crie mostrarDigito e percorra n de 0 a 9.",
  "kit": [
   {
    "comp": "display1"
   }
  ],
  "solucao": "int pinos[7] = {2, 3, 4, 5, 6, 7, 8};\nint digitos[10][7] = {\n  {1, 1, 1, 1, 1, 1, 0},\n  {0, 1, 1, 0, 0, 0, 0},\n  {1, 1, 0, 1, 1, 0, 1},\n  {1, 1, 1, 1, 0, 0, 1},\n  {0, 1, 1, 0, 0, 1, 1},\n  {1, 0, 1, 1, 0, 1, 1},\n  {1, 0, 1, 1, 1, 1, 1},\n  {1, 1, 1, 0, 0, 0, 0},\n  {1, 1, 1, 1, 1, 1, 1},\n  {1, 1, 1, 1, 0, 1, 1}\n};\nvoid mostrarDigito(int n) {\n  for (int i = 0; i < 7; i++) {\n    digitalWrite(pinos[i], digitos[n][i]);\n  }\n  digitalWrite(9, LOW);\n}\n\nvoid setup() {\n  for (int i = 0; i < 7; i++) {\n    pinMode(pinos[i], OUTPUT);\n  }\n  pinMode(9, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  for (int n = 0; n <= 9; n++) {\n    mostrarDigito(n);\n    Serial.print(\"DIGITO:\");\n    Serial.println(n);\n    delay(600);\n  }\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "int pinos[7] = {2, 3, 4, 5, 6, 7, 8};",
    "explica": "Declara o vetor com sete pinos, na ordem **a, b, c, d, e, f, g**; seus índices vão de 0 a 6.",
    "icone": null
   },
   {
    "codigo": "int digitos[10][7] = {",
    "explica": "Declara a tabela de **10 dígitos**. Cada linha tem 7 valores na ordem a, b, c, d, e, f, g: 1 acende e 0 apaga.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 1, 1, 0},",
    "explica": "Padrão do dígito **0**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {0, 1, 1, 0, 0, 0, 0},",
    "explica": "Padrão do dígito **1**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 0, 1, 1, 0, 1},",
    "explica": "Padrão do dígito **2**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 0, 0, 1},",
    "explica": "Padrão do dígito **3**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {0, 1, 1, 0, 0, 1, 1},",
    "explica": "Padrão do dígito **4**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 0, 1, 1, 0, 1, 1},",
    "explica": "Padrão do dígito **5**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 0, 1, 1, 1, 1, 1},",
    "explica": "Padrão do dígito **6**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 0, 0, 0, 0},",
    "explica": "Padrão do dígito **7**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 1, 1, 1},",
    "explica": "Padrão do dígito **8**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 0, 1, 1}",
    "explica": "Padrão do dígito **9**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "};",
    "explica": "Fecha a tabela e termina a declaração com ponto e vírgula.",
    "icone": null
   },
   {
    "codigo": "void mostrarDigito(int n) {",
    "explica": "Define uma função auxiliar que recebe o dígito em **n** (0–9). Ela só executa quando é chamada pelo programa.",
    "icone": null
   },
   {
    "codigo": "  for (int i = 0; i < 7; i++) {",
    "explica": "Repete o bloco para os sete índices do vetor, de 0 a 6.",
    "icone": null
   },
   {
    "codigo": "    digitalWrite(pinos[i], digitos[n][i]);",
    "explica": "Escreve no pino do segmento i o valor digitos[n][i]: 1 acende e 0 apaga.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(9, LOW);",
    "explica": "Apaga o segmento **DP** pelo pino 9. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "}",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  for (int i = 0; i < 7; i++) {",
    "explica": "Repete o bloco para os sete índices do vetor, de 0 a 6.",
    "icone": null
   },
   {
    "codigo": "    pinMode(pinos[i], OUTPUT);",
    "explica": "Configura o pino selecionado pelo índice como saída digital.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  pinMode(9, OUTPUT);",
    "explica": "Configura **9** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  Serial.begin(9600);",
    "explica": "Inicializa a comunicação serial em **9600 baud**. Selecione a mesma taxa no Monitor Serial; a chamada não abre a janela.",
    "icone": null
   },
   {
    "codigo": "  for (int n = 0; n <= 9; n++) {",
    "explica": "Repete com n de **0 até 9**, incluindo os dois extremos; n++ avança para o próximo dígito.",
    "icone": null
   },
   {
    "codigo": "    mostrarDigito(n);",
    "explica": "Chama a função definida acima para escrever os sete segmentos do dígito n.",
    "icone": null
   },
   {
    "codigo": "    Serial.print(\"DIGITO:\");",
    "explica": "Envia o texto **DIGITO:** sem quebrar a linha; a próxima impressão continua depois dele.",
    "icone": null
   },
   {
    "codigo": "    Serial.println(n);",
    "explica": "Envia o valor atual de **n** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "    delay(600);",
    "explica": "Espera **600 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   }
  ]
 },
 {
  "id": "disp_4",
  "setor": "d7",
  "nome": "Mostrando dois dígitos",
  "objetivo": "Mostre 42 com duas casas independentes: divisão inteira para a dezena e resto para a unidade.",
  "aviso": "Use display de **cátodo comum**, COM no GND e um resistor em série por segmento conectado, inclusive DP. No jogo são 220 ohms; na placa, dimensione os resistores pela corrente do LED e pelos limites do UNO. O display2 do jogo representa **dois displays de um dígito independentes**, com dois COM no GND e 16 resistores. Displays duplos com segmentos compartilhados exigem multiplexação e outro circuito. A0–A3 são usados como saídas digitais; D0/D1 ficam livres para Serial.",
  "dica": "Use dois vetores: 2..8 e 10..16; para 42, calcule 42/10 e 42%10.",
  "kit": [
   {
    "comp": "display2"
   }
  ],
  "solucao": "int dezena[7] = {2, 3, 4, 5, 6, 7, 8};\nint unidade[7] = {10, 11, 12, 13, A0, A1, A2};\nint digitos[10][7] = {\n  {1, 1, 1, 1, 1, 1, 0},\n  {0, 1, 1, 0, 0, 0, 0},\n  {1, 1, 0, 1, 1, 0, 1},\n  {1, 1, 1, 1, 0, 0, 1},\n  {0, 1, 1, 0, 0, 1, 1},\n  {1, 0, 1, 1, 0, 1, 1},\n  {1, 0, 1, 1, 1, 1, 1},\n  {1, 1, 1, 0, 0, 0, 0},\n  {1, 1, 1, 1, 1, 1, 1},\n  {1, 1, 1, 1, 0, 1, 1}\n};\nvoid mostrarDezena(int n) {\n  for (int i = 0; i < 7; i++) {\n    digitalWrite(dezena[i], digitos[n][i]);\n  }\n}\nvoid mostrarUnidade(int n) {\n  for (int i = 0; i < 7; i++) {\n    digitalWrite(unidade[i], digitos[n][i]);\n  }\n}\n\nvoid setup() {\n  for (int i = 0; i < 7; i++) {\n    pinMode(dezena[i], OUTPUT);\n    pinMode(unidade[i], OUTPUT);\n  }\n  pinMode(9, OUTPUT);\n  pinMode(A3, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(9, LOW);\n  digitalWrite(A3, LOW);\n  int numero = 42;\n  mostrarDezena(numero / 10);\n  mostrarUnidade(numero % 10);\n  delay(1000);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "int dezena[7] = {2, 3, 4, 5, 6, 7, 8};",
    "explica": "Declara o vetor com sete pinos, na ordem **a, b, c, d, e, f, g**; seus índices vão de 0 a 6.",
    "icone": null
   },
   {
    "codigo": "int unidade[7] = {10, 11, 12, 13, A0, A1, A2};",
    "explica": "Declara o vetor de pinos na ordem **a, b, c, d, e, f, g**. Os índices vão de 0 a 6; A0–A2 também podem ser saídas digitais no UNO.",
    "icone": null
   },
   {
    "codigo": "int digitos[10][7] = {",
    "explica": "Declara a tabela de **10 dígitos**. Cada linha tem 7 valores na ordem a, b, c, d, e, f, g: 1 acende e 0 apaga.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 1, 1, 0},",
    "explica": "Padrão do dígito **0**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {0, 1, 1, 0, 0, 0, 0},",
    "explica": "Padrão do dígito **1**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 0, 1, 1, 0, 1},",
    "explica": "Padrão do dígito **2**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 0, 0, 1},",
    "explica": "Padrão do dígito **3**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {0, 1, 1, 0, 0, 1, 1},",
    "explica": "Padrão do dígito **4**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 0, 1, 1, 0, 1, 1},",
    "explica": "Padrão do dígito **5**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 0, 1, 1, 1, 1, 1},",
    "explica": "Padrão do dígito **6**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 0, 0, 0, 0},",
    "explica": "Padrão do dígito **7**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 1, 1, 1},",
    "explica": "Padrão do dígito **8**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 0, 1, 1}",
    "explica": "Padrão do dígito **9**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "};",
    "explica": "Fecha a tabela e termina a declaração com ponto e vírgula.",
    "icone": null
   },
   {
    "codigo": "void mostrarDezena(int n) {",
    "explica": "Define uma função auxiliar que recebe o dígito em **n** (0–9). Ela só executa quando é chamada pelo programa.",
    "icone": null
   },
   {
    "codigo": "  for (int i = 0; i < 7; i++) {",
    "explica": "Repete o bloco para os sete índices do vetor, de 0 a 6.",
    "icone": null
   },
   {
    "codigo": "    digitalWrite(dezena[i], digitos[n][i]);",
    "explica": "Escreve no pino do segmento i o valor digitos[n][i]: 1 acende e 0 apaga.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "}",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "void mostrarUnidade(int n) {",
    "explica": "Define uma função auxiliar que recebe o dígito em **n** (0–9). Ela só executa quando é chamada pelo programa.",
    "icone": null
   },
   {
    "codigo": "  for (int i = 0; i < 7; i++) {",
    "explica": "Repete o bloco para os sete índices do vetor, de 0 a 6.",
    "icone": null
   },
   {
    "codigo": "    digitalWrite(unidade[i], digitos[n][i]);",
    "explica": "Escreve no pino do segmento i o valor digitos[n][i]: 1 acende e 0 apaga.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "}",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  for (int i = 0; i < 7; i++) {",
    "explica": "Percorre os sete índices do vetor, de **0 a 6**, para configurar as duas casas do display.",
    "icone": null
   },
   {
    "codigo": "    pinMode(dezena[i], OUTPUT);",
    "explica": "Configura **dezena[i]** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "    pinMode(unidade[i], OUTPUT);",
    "explica": "Configura **unidade[i]** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  pinMode(9, OUTPUT);",
    "explica": "Configura **9** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(A3, OUTPUT);",
    "explica": "Configura **A3** como saída digital. A3 corresponde ao número digital 17 no UNO.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(9, LOW);",
    "explica": "Apaga o segmento **DP1** pelo pino 9. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(A3, LOW);",
    "explica": "Apaga o segmento **DP2** pelo pino A3. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  int numero = 42;",
    "explica": "Guarda o número inteiro 42 que será dividido entre as duas casas.",
    "icone": null
   },
   {
    "codigo": "  mostrarDezena(numero / 10);",
    "explica": "A divisão inteira 42 / 10 resulta em **4**; escreve esse dígito na dezena.",
    "icone": null
   },
   {
    "codigo": "  mostrarUnidade(numero % 10);",
    "explica": "O resto 42 % 10 resulta em **2**; escreve esse dígito na unidade.",
    "icone": null
   },
   {
    "codigo": "  delay(1000);",
    "explica": "Espera **1000 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   }
  ]
 },
 {
  "id": "disp_5",
  "setor": "d7",
  "nome": "Contagem regressiva com alarme",
  "objetivo": "Conte de 12 até 00 com 700 ms por número; ao final, toque 880 Hz por 600 ms e aguarde 1500 ms para reiniciar.",
  "aviso": "Use display de **cátodo comum**, COM no GND e um resistor em série por segmento conectado, inclusive DP. No jogo são 220 ohms; na placa, dimensione os resistores pela corrente do LED e pelos limites do UNO. O display2 do jogo representa **dois displays de um dígito independentes**, com dois COM no GND e 16 resistores. Displays duplos com segmentos compartilhados exigem multiplexação e outro circuito. A0–A3 são usados como saídas digitais; D0/D1 ficam livres para Serial. Buzzer passivo em A4 (digital 18); este circuito não usa LCD I2C.",
  "dica": "Observe 12, 11, 10, 09 até 00; o alarme começa após a contagem, e FIM aparece no Serial.",
  "kit": [
   {
    "comp": "display2"
   },
   {
    "comp": "buzzer",
    "pino": 18
   }
  ],
  "solucao": "int dezena[7] = {2, 3, 4, 5, 6, 7, 8};\nint unidade[7] = {10, 11, 12, 13, A0, A1, A2};\nint digitos[10][7] = {\n  {1, 1, 1, 1, 1, 1, 0},\n  {0, 1, 1, 0, 0, 0, 0},\n  {1, 1, 0, 1, 1, 0, 1},\n  {1, 1, 1, 1, 0, 0, 1},\n  {0, 1, 1, 0, 0, 1, 1},\n  {1, 0, 1, 1, 0, 1, 1},\n  {1, 0, 1, 1, 1, 1, 1},\n  {1, 1, 1, 0, 0, 0, 0},\n  {1, 1, 1, 1, 1, 1, 1},\n  {1, 1, 1, 1, 0, 1, 1}\n};\nvoid mostrarDezena(int n) {\n  for (int i = 0; i < 7; i++) {\n    digitalWrite(dezena[i], digitos[n][i]);\n  }\n}\nvoid mostrarUnidade(int n) {\n  for (int i = 0; i < 7; i++) {\n    digitalWrite(unidade[i], digitos[n][i]);\n  }\n}\n\nvoid setup() {\n  for (int i = 0; i < 7; i++) {\n    pinMode(dezena[i], OUTPUT);\n    pinMode(unidade[i], OUTPUT);\n  }\n  pinMode(9, OUTPUT);\n  pinMode(A3, OUTPUT);\n  pinMode(A4, OUTPUT);\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  digitalWrite(9, LOW);\n  digitalWrite(A3, LOW);\n  for (int n = 12; n >= 0; n--) {\n    mostrarDezena(n / 10);\n    mostrarUnidade(n % 10);\n    Serial.print(\"CONTAGEM:\");\n    Serial.println(n);\n    delay(700);\n  }\n  tone(A4, 880, 600);\n  Serial.println(\"FIM\");\n  delay(600);\n  noTone(18);\n  delay(1500);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "int dezena[7] = {2, 3, 4, 5, 6, 7, 8};",
    "explica": "Declara o vetor com sete pinos, na ordem **a, b, c, d, e, f, g**; seus índices vão de 0 a 6.",
    "icone": null
   },
   {
    "codigo": "int unidade[7] = {10, 11, 12, 13, A0, A1, A2};",
    "explica": "Declara o vetor de pinos na ordem **a, b, c, d, e, f, g**. Os índices vão de 0 a 6; A0–A2 também podem ser saídas digitais no UNO.",
    "icone": null
   },
   {
    "codigo": "int digitos[10][7] = {",
    "explica": "Declara a tabela de **10 dígitos**. Cada linha tem 7 valores na ordem a, b, c, d, e, f, g: 1 acende e 0 apaga.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 1, 1, 0},",
    "explica": "Padrão do dígito **0**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {0, 1, 1, 0, 0, 0, 0},",
    "explica": "Padrão do dígito **1**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 0, 1, 1, 0, 1},",
    "explica": "Padrão do dígito **2**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 0, 0, 1},",
    "explica": "Padrão do dígito **3**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {0, 1, 1, 0, 0, 1, 1},",
    "explica": "Padrão do dígito **4**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 0, 1, 1, 0, 1, 1},",
    "explica": "Padrão do dígito **5**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 0, 1, 1, 1, 1, 1},",
    "explica": "Padrão do dígito **6**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 0, 0, 0, 0},",
    "explica": "Padrão do dígito **7**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 1, 1, 1},",
    "explica": "Padrão do dígito **8**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "  {1, 1, 1, 1, 0, 1, 1}",
    "explica": "Padrão do dígito **9**, na ordem a–g. Cada posição corresponde ao mesmo índice no vetor de pinos.",
    "icone": null
   },
   {
    "codigo": "};",
    "explica": "Fecha a tabela e termina a declaração com ponto e vírgula.",
    "icone": null
   },
   {
    "codigo": "void mostrarDezena(int n) {",
    "explica": "Define uma função auxiliar que recebe o dígito em **n** (0–9). Ela só executa quando é chamada pelo programa.",
    "icone": null
   },
   {
    "codigo": "  for (int i = 0; i < 7; i++) {",
    "explica": "Repete o bloco para os sete índices do vetor, de 0 a 6.",
    "icone": null
   },
   {
    "codigo": "    digitalWrite(dezena[i], digitos[n][i]);",
    "explica": "Escreve no pino do segmento i o valor digitos[n][i]: 1 acende e 0 apaga.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "}",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "void mostrarUnidade(int n) {",
    "explica": "Define uma função auxiliar que recebe o dígito em **n** (0–9). Ela só executa quando é chamada pelo programa.",
    "icone": null
   },
   {
    "codigo": "  for (int i = 0; i < 7; i++) {",
    "explica": "Repete o bloco para os sete índices do vetor, de 0 a 6.",
    "icone": null
   },
   {
    "codigo": "    digitalWrite(unidade[i], digitos[n][i]);",
    "explica": "Escreve no pino do segmento i o valor digitos[n][i]: 1 acende e 0 apaga.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "}",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  for (int i = 0; i < 7; i++) {",
    "explica": "Percorre os sete índices do vetor, de **0 a 6**, para configurar as duas casas do display.",
    "icone": null
   },
   {
    "codigo": "    pinMode(dezena[i], OUTPUT);",
    "explica": "Configura **dezena[i]** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "    pinMode(unidade[i], OUTPUT);",
    "explica": "Configura **unidade[i]** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  pinMode(9, OUTPUT);",
    "explica": "Configura **9** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(A3, OUTPUT);",
    "explica": "Configura **A3** como saída digital. A3 corresponde ao número digital 17 no UNO.",
    "icone": null
   },
   {
    "codigo": "  pinMode(A4, OUTPUT);",
    "explica": "Configura **A4** como saída digital. A4 corresponde ao número digital 18 no UNO.",
    "icone": null
   },
   {
    "codigo": "  Serial.begin(9600);",
    "explica": "Inicializa a comunicação serial em **9600 baud**. Selecione a mesma taxa no Monitor Serial; a chamada não abre a janela.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(9, LOW);",
    "explica": "Apaga o segmento **DP1** pelo pino 9. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(A3, LOW);",
    "explica": "Apaga o segmento **DP2** pelo pino A3. Neste circuito de cátodo comum, HIGH acende e LOW apaga.",
    "icone": null
   },
   {
    "codigo": "  for (int n = 12; n >= 0; n--) {",
    "explica": "Repete com n de **12 até 0**, incluindo zero; n-- diminui o contador a cada repetição.",
    "icone": null
   },
   {
    "codigo": "    mostrarDezena(n / 10);",
    "explica": "Calcula a dezena com divisão inteira. Para valores abaixo de 10, escreve zero à esquerda.",
    "icone": null
   },
   {
    "codigo": "    mostrarUnidade(n % 10);",
    "explica": "Calcula a unidade pelo resto da divisão por 10; mantém as duas casas visíveis.",
    "icone": null
   },
   {
    "codigo": "    Serial.print(\"CONTAGEM:\");",
    "explica": "Envia o texto **CONTAGEM:** sem quebrar a linha; a próxima impressão continua depois dele.",
    "icone": null
   },
   {
    "codigo": "    Serial.println(n);",
    "explica": "Envia o valor atual de **n** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "    delay(700);",
    "explica": "Espera **700 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  tone(A4, 880, 600);",
    "explica": "Gera uma onda quadrada de **880 Hz** no pino A4 para um buzzer passivo. O tom termina após 600 ms; tone() não bloqueia a execução.",
    "icone": null
   },
   {
    "codigo": "  Serial.println(\"FIM\");",
    "explica": "Envia o texto **FIM** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "  delay(600);",
    "explica": "Espera **600 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   },
   {
    "codigo": "  noTone(18);",
    "explica": "Interrompe a onda gerada por tone() neste pino e encerra o som do buzzer passivo.",
    "icone": null
   },
   {
    "codigo": "  delay(1500);",
    "explica": "Espera **1500 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   }
  ]
 },
 {
  "id": "lcd_1",
  "setor": "lcd",
  "nome": "Escrevendo no LCD",
  "objetivo": "Escreva Ola, mundo! na primeira linha do LCD 16x2.",
  "aviso": "No UNO físico: LCD I2C com VCC em 5V, GND comum, **SDA em A4 e SCL em A5**. Instale LiquidCrystal_I2C compatível com init() e confira 0x27. O endereço do barramento não é um pino digital.",
  "dica": "Use lcd.init(), lcd.backlight(), setCursor(0,0) e print(\"Ola, mundo!\").",
  "kit": [
   {
    "comp": "lcd",
    "pino": 100
   }
  ],
  "solucao": "#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\n\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n  lcd.setCursor(0, 0);\n  lcd.print(\"Ola, mundo!\");\n}\n\nvoid loop() {\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "#include <Wire.h>",
    "explica": "Inclui a biblioteca do barramento **I2C**, usada na comunicação com o LCD.",
    "icone": null
   },
   {
    "codigo": "#include <LiquidCrystal_I2C.h>",
    "explica": "Inclui **LiquidCrystal_I2C**. Na IDE, instale uma versão compatível com lcd.init(), como a de Frank de Brabander.",
    "icone": null
   },
   {
    "codigo": "LiquidCrystal_I2C lcd(0x27, 16, 2);",
    "explica": "Cria o objeto **lcd**: endereço I2C 0x27, 16 colunas e 2 linhas. Confira o endereço do seu módulo físico.",
    "icone": null
   },
   {
    "codigo": "  lcd.init();",
    "explica": "Inicializa o LCD pelo barramento I2C. Esta chamada pertence à biblioteca LiquidCrystal_I2C usada aqui.",
    "icone": null
   },
   {
    "codigo": "  lcd.backlight();",
    "explica": "Liga a iluminação de fundo do LCD; não escreve nem apaga caracteres.",
    "icone": null
   },
   {
    "codigo": "  lcd.setCursor(0, 0);",
    "explica": "Posiciona o cursor na coluna **0**, primeira linha (**0**).",
    "icone": null
   },
   {
    "codigo": "  lcd.print(\"Ola, mundo!\");",
    "explica": "Escreve **Ola, mundo!** no LCD a partir do cursor. O cursor avança a cada caractere.",
    "icone": null
   }
  ]
 },
 {
  "id": "lcd_2",
  "setor": "lcd",
  "nome": "Usando as duas linhas",
  "objetivo": "Escreva Arduino Academy na primeira linha e Linha 2 na segunda.",
  "aviso": "No UNO físico: LCD I2C com VCC em 5V, GND comum, **SDA em A4 e SCL em A5**. Instale LiquidCrystal_I2C compatível com init() e confira 0x27. O endereço do barramento não é um pino digital.",
  "dica": "Reposicione com setCursor(0, 1) antes de escrever Linha 2.",
  "kit": [
   {
    "comp": "lcd",
    "pino": 100
   }
  ],
  "solucao": "#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\n\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n  lcd.setCursor(0, 0);\n  lcd.print(\"Arduino Academy\");\n  lcd.setCursor(0, 1);\n  lcd.print(\"Linha 2\");\n}\n\nvoid loop() {\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "#include <Wire.h>",
    "explica": "Inclui a biblioteca do barramento **I2C**, usada na comunicação com o LCD.",
    "icone": null
   },
   {
    "codigo": "#include <LiquidCrystal_I2C.h>",
    "explica": "Inclui **LiquidCrystal_I2C**. Na IDE, instale uma versão compatível com lcd.init(), como a de Frank de Brabander.",
    "icone": null
   },
   {
    "codigo": "LiquidCrystal_I2C lcd(0x27, 16, 2);",
    "explica": "Cria o objeto **lcd**: endereço I2C 0x27, 16 colunas e 2 linhas. Confira o endereço do seu módulo físico.",
    "icone": null
   },
   {
    "codigo": "  lcd.init();",
    "explica": "Inicializa o LCD pelo barramento I2C. Esta chamada pertence à biblioteca LiquidCrystal_I2C usada aqui.",
    "icone": null
   },
   {
    "codigo": "  lcd.backlight();",
    "explica": "Liga a iluminação de fundo do LCD; não escreve nem apaga caracteres.",
    "icone": null
   },
   {
    "codigo": "  lcd.setCursor(0, 0);",
    "explica": "Posiciona o cursor na coluna **0**, primeira linha (**0**).",
    "icone": null
   },
   {
    "codigo": "  lcd.print(\"Arduino Academy\");",
    "explica": "Escreve **Arduino Academy** no LCD a partir do cursor. O cursor avança a cada caractere.",
    "icone": null
   },
   {
    "codigo": "  lcd.setCursor(0, 1);",
    "explica": "Posiciona o cursor na coluna **0**, segunda linha (**1**). Faça isso também depois de apagar a linha com espaços.",
    "icone": null
   },
   {
    "codigo": "  lcd.print(\"Linha 2\");",
    "explica": "Escreve **Linha 2** no LCD a partir do cursor. O cursor avança a cada caractere.",
    "icone": null
   }
  ]
 },
 {
  "id": "lcd_3",
  "setor": "lcd",
  "nome": "Potenciômetro na tela",
  "objetivo": "Mostre POT: na primeira linha e a leitura 0–1023 de A0 na segunda; envie POT:<valor> ao Serial.",
  "aviso": "No UNO físico: LCD I2C com VCC em 5V, GND comum, **SDA em A4 e SCL em A5**. Instale LiquidCrystal_I2C compatível com init() e confira 0x27. O endereço do barramento não é um pino digital. Potenciômetro: extremos em 5V/GND e cursor central em A0.",
  "dica": "Limpe a linha 1 com 16 espaços, reposicione o cursor e imprima analogRead(A0).",
  "kit": [
   {
    "comp": "lcd",
    "pino": 100
   },
   {
    "comp": "pot",
    "pino": "A0"
   }
  ],
  "solucao": "#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\n\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n  lcd.setCursor(0, 0);\n  lcd.print(\"POT:\");\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int valor = analogRead(A0);\n  lcd.setCursor(0, 1);\n  lcd.print(\"                \");\n  lcd.setCursor(0, 1);\n  lcd.print(valor);\n  Serial.print(\"POT:\");\n  Serial.println(valor);\n  delay(200);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "#include <Wire.h>",
    "explica": "Inclui a biblioteca do barramento **I2C**, usada na comunicação com o LCD.",
    "icone": null
   },
   {
    "codigo": "#include <LiquidCrystal_I2C.h>",
    "explica": "Inclui **LiquidCrystal_I2C**. Na IDE, instale uma versão compatível com lcd.init(), como a de Frank de Brabander.",
    "icone": null
   },
   {
    "codigo": "LiquidCrystal_I2C lcd(0x27, 16, 2);",
    "explica": "Cria o objeto **lcd**: endereço I2C 0x27, 16 colunas e 2 linhas. Confira o endereço do seu módulo físico.",
    "icone": null
   },
   {
    "codigo": "  lcd.init();",
    "explica": "Inicializa o LCD pelo barramento I2C. Esta chamada pertence à biblioteca LiquidCrystal_I2C usada aqui.",
    "icone": null
   },
   {
    "codigo": "  lcd.backlight();",
    "explica": "Liga a iluminação de fundo do LCD; não escreve nem apaga caracteres.",
    "icone": null
   },
   {
    "codigo": "  lcd.setCursor(0, 0);",
    "explica": "Posiciona o cursor na coluna **0**, primeira linha (**0**).",
    "icone": null
   },
   {
    "codigo": "  lcd.print(\"POT:\");",
    "explica": "Escreve **POT:** no LCD a partir do cursor. O cursor avança a cada caractere.",
    "icone": null
   },
   {
    "codigo": "  Serial.begin(9600);",
    "explica": "Inicializa a comunicação serial em **9600 baud**. Selecione a mesma taxa no Monitor Serial; a chamada não abre a janela.",
    "icone": null
   },
   {
    "codigo": "  int valor = analogRead(A0);",
    "explica": "Lê A0 (0–1023 no UNO) e guarda o resultado em valor para usar no LCD e no Serial.",
    "icone": null
   },
   {
    "codigo": "  lcd.setCursor(0, 1);",
    "explica": "Posiciona o cursor na coluna **0**, segunda linha (**1**). Faça isso também depois de apagar a linha com espaços.",
    "icone": null
   },
   {
    "codigo": "  lcd.print(\"                \");",
    "explica": "Escreve **16 espaços** para apagar a linha. Reposicione o cursor antes de imprimir o novo valor, evitando restos como 1023 virar 023.",
    "icone": null
   },
   {
    "codigo": "  lcd.setCursor(0, 1);",
    "explica": "Posiciona o cursor na coluna **0**, segunda linha (**1**). Faça isso também depois de apagar a linha com espaços.",
    "icone": null
   },
   {
    "codigo": "  lcd.print(valor);",
    "explica": "Escreve o valor atual de **valor** no LCD a partir do cursor. O cursor avança a cada caractere.",
    "icone": null
   },
   {
    "codigo": "  Serial.print(\"POT:\");",
    "explica": "Envia o texto **POT:** sem quebrar a linha; a próxima impressão continua depois dele.",
    "icone": null
   },
   {
    "codigo": "  Serial.println(valor);",
    "explica": "Envia o valor atual de **valor** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "  delay(200);",
    "explica": "Espera **200 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   }
  ]
 },
 {
  "id": "lcd_4",
  "setor": "lcd",
  "nome": "Medindo distância",
  "objetivo": "Mostre DISTANCIA e o valor em cm; sem eco válido, apague a medida antiga e mostre SEM ECO.",
  "aviso": "No UNO físico: LCD I2C com VCC em 5V, GND comum, **SDA em A4 e SCL em A5**. Instale LiquidCrystal_I2C compatível com init() e confira 0x27. O endereço do barramento não é um pino digital. HC-SR04: VCC em 5V, GND comum, TRIG em D6 e ECHO em D7. O eco real fornece cm por dur/58; no jogo, cada bloco corresponde a 1 cm simulado, sem reproduzir a escala física do mundo.",
  "dica": "Passe de 20 para 3 e confira a limpeza da linha: 3 cm. No jogo, teste movendo o obstáculo; no HC-SR04 físico, confira também SEM ECO.",
  "kit": [
   {
    "comp": "lcd",
    "pino": 100
   },
   {
    "comp": "sensor",
    "trig": 6,
    "echo": 7
   }
  ],
  "solucao": "#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\n\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n  pinMode(6, OUTPUT);\n  pinMode(7, INPUT);\n  Serial.begin(9600);\n  lcd.setCursor(0, 0);\n  lcd.print(\"DISTANCIA\");\n}\n\nvoid loop() {\n  digitalWrite(6, LOW);\n  delayMicroseconds(2);\n  digitalWrite(6, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(6, LOW);\n  unsigned long dur = pulseIn(7, HIGH, 30000);\n  if (dur == 0) {\n    lcd.setCursor(0, 1);\n    lcd.print(\"SEM ECO         \");\n    Serial.println(\"SEM ECO\");\n    delay(200);\n    return;\n  }\n  int dist = dur / 58;\n  lcd.setCursor(0, 1);\n  lcd.print(\"                \");\n  lcd.setCursor(0, 1);\n  lcd.print(dist);\n  lcd.print(\" cm\");\n  Serial.print(\"DIST:\");\n  Serial.println(dist);\n  delay(200);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "#include <Wire.h>",
    "explica": "Inclui a biblioteca do barramento **I2C**, usada na comunicação com o LCD.",
    "icone": null
   },
   {
    "codigo": "#include <LiquidCrystal_I2C.h>",
    "explica": "Inclui **LiquidCrystal_I2C**. Na IDE, instale uma versão compatível com lcd.init(), como a de Frank de Brabander.",
    "icone": null
   },
   {
    "codigo": "LiquidCrystal_I2C lcd(0x27, 16, 2);",
    "explica": "Cria o objeto **lcd**: endereço I2C 0x27, 16 colunas e 2 linhas. Confira o endereço do seu módulo físico.",
    "icone": null
   },
   {
    "codigo": "  lcd.init();",
    "explica": "Inicializa o LCD pelo barramento I2C. Esta chamada pertence à biblioteca LiquidCrystal_I2C usada aqui.",
    "icone": null
   },
   {
    "codigo": "  lcd.backlight();",
    "explica": "Liga a iluminação de fundo do LCD; não escreve nem apaga caracteres.",
    "icone": null
   },
   {
    "codigo": "  pinMode(6, OUTPUT);",
    "explica": "Configura **6** como saída digital. O pino poderá controlar o componente conectado.",
    "icone": null
   },
   {
    "codigo": "  pinMode(7, INPUT);",
    "explica": "Configura **D7** como entrada para receber o pulso ECHO do sensor.",
    "icone": null
   },
   {
    "codigo": "  Serial.begin(9600);",
    "explica": "Inicializa a comunicação serial em **9600 baud**. Selecione a mesma taxa no Monitor Serial; a chamada não abre a janela.",
    "icone": null
   },
   {
    "codigo": "  lcd.setCursor(0, 0);",
    "explica": "Posiciona o cursor na coluna **0**, primeira linha (**0**).",
    "icone": null
   },
   {
    "codigo": "  lcd.print(\"DISTANCIA\");",
    "explica": "Escreve **DISTANCIA** no LCD a partir do cursor. O cursor avança a cada caractere.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(6, LOW);",
    "explica": "Coloca **TRIG/D6** em LOW. Prepara ou encerra o pulso de disparo.",
    "icone": null
   },
   {
    "codigo": "  delayMicroseconds(2);",
    "explica": "Espera **2 microssegundos** antes da próxima instrução. 1000 us equivalem a 1 ms.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(6, HIGH);",
    "explica": "Coloca **TRIG/D6** em HIGH. Mantido por 10 us, inicia a medição do HC-SR04.",
    "icone": null
   },
   {
    "codigo": "  delayMicroseconds(10);",
    "explica": "Espera **10 microssegundos** antes da próxima instrução. 1000 us equivalem a 1 ms.",
    "icone": null
   },
   {
    "codigo": "  digitalWrite(6, LOW);",
    "explica": "Coloca **TRIG/D6** em LOW. Prepara ou encerra o pulso de disparo.",
    "icone": null
   },
   {
    "codigo": "  unsigned long dur = pulseIn(7, HIGH, 30000);",
    "explica": "Mede o pulso HIGH em ECHO/D7, em **microssegundos**. Retorna 0 se não completar a medição em até 30000 us.",
    "icone": null
   },
   {
    "codigo": "  if (dur == 0) {",
    "explica": "Trata a ausência de eco; zero retornado por pulseIn não significa um objeto a zero centímetros.",
    "icone": null
   },
   {
    "codigo": "    lcd.setCursor(0, 1);",
    "explica": "Posiciona o cursor na coluna **0**, segunda linha (**1**). Faça isso também depois de apagar a linha com espaços.",
    "icone": null
   },
   {
    "codigo": "    lcd.print(\"SEM ECO         \");",
    "explica": "Escreve SEM ECO e completa as 16 colunas com espaços para apagar a leitura anterior.",
    "icone": null
   },
   {
    "codigo": "    Serial.println(\"SEM ECO\");",
    "explica": "Envia o texto **SEM ECO** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "    delay(200);",
    "explica": "Espera **200 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   },
   {
    "codigo": "    return;",
    "explica": "Encerra esta passagem do loop; a próxima passagem fará uma nova medição.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  int dist = dur / 58;",
    "explica": "Para o HC-SR04, divide a ida e volta do eco por aproximadamente **58 us/cm**. A divisão inteira descarta a parte decimal. No jogo, 1 bloco corresponde a 1 cm simulado.",
    "icone": null
   },
   {
    "codigo": "  lcd.setCursor(0, 1);",
    "explica": "Posiciona o cursor na coluna **0**, segunda linha (**1**). Faça isso também depois de apagar a linha com espaços.",
    "icone": null
   },
   {
    "codigo": "  lcd.print(\"                \");",
    "explica": "Escreve **16 espaços** para apagar a linha. Reposicione o cursor antes de imprimir o novo valor, evitando restos como 1023 virar 023.",
    "icone": null
   },
   {
    "codigo": "  lcd.setCursor(0, 1);",
    "explica": "Posiciona o cursor na coluna **0**, segunda linha (**1**). Faça isso também depois de apagar a linha com espaços.",
    "icone": null
   },
   {
    "codigo": "  lcd.print(dist);",
    "explica": "Escreve o valor atual de **dist** no LCD a partir do cursor. O cursor avança a cada caractere.",
    "icone": null
   },
   {
    "codigo": "  lcd.print(\" cm\");",
    "explica": "Escreve ** cm** no LCD a partir do cursor. O cursor avança a cada caractere.",
    "icone": null
   },
   {
    "codigo": "  Serial.print(\"DIST:\");",
    "explica": "Envia o texto **DIST:** sem quebrar a linha; a próxima impressão continua depois dele.",
    "icone": null
   },
   {
    "codigo": "  Serial.println(dist);",
    "explica": "Envia o valor atual de **dist** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "  delay(200);",
    "explica": "Espera **200 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   }
  ]
 },
 {
  "id": "lcd_5",
  "setor": "lcd",
  "nome": "Contador de cliques",
  "objetivo": "Comece em 0 e conte uma vez por pressão confirmada, filtrando o repique mecânico do botão.",
  "aviso": "No UNO físico: LCD I2C com VCC em 5V, GND comum, **SDA em A4 e SCL em A5**. Instale LiquidCrystal_I2C compatível com init() e confira 0x27. O endereço do barramento não é um pino digital. Botão entre D2 e GND. O filtro aceita uma mudança após 50 ms estáveis, ao pressionar e ao soltar.",
  "dica": "Pressione e solte três vezes, mantendo cada estado por mais de 50 ms. Segure por um segundo: deve continuar contando apenas uma vez.",
  "kit": [
   {
    "comp": "lcd",
    "pino": 100
   },
   {
    "comp": "button",
    "pino": 2
   }
  ],
  "solucao": "#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\nunsigned long contagem = 0;\nint ultimaLeitura = HIGH;\nint estadoEstavel = HIGH;\nunsigned long ultimaMudanca = 0;\n\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n  pinMode(2, INPUT_PULLUP);\n  Serial.begin(9600);\n  lcd.setCursor(0, 0);\n  lcd.print(\"CLIQUES\");\n  lcd.setCursor(0, 1);\n  lcd.print(contagem);\n  Serial.print(\"CLIQUES:\");\n  Serial.println(contagem);\n}\n\nvoid loop() {\n  int leitura = digitalRead(2);\n  if (leitura != ultimaLeitura) {\n    ultimaMudanca = millis();\n  }\n  unsigned long decorrido = millis() - ultimaMudanca;\n  if (decorrido >= 50 && leitura != estadoEstavel) {\n    estadoEstavel = leitura;\n    if (estadoEstavel == LOW) {\n      contagem++;\n      lcd.setCursor(0, 1);\n      lcd.print(\"                \");\n      lcd.setCursor(0, 1);\n      lcd.print(contagem);\n      Serial.print(\"CLIQUES:\");\n      Serial.println(contagem);\n    }\n  }\n  ultimaLeitura = leitura;\n  delay(10);\n}\n",
  "conceito": null,
  "linhas": [
   {
    "codigo": "#include <Wire.h>",
    "explica": "Inclui a biblioteca do barramento **I2C**, usada na comunicação com o LCD.",
    "icone": null
   },
   {
    "codigo": "#include <LiquidCrystal_I2C.h>",
    "explica": "Inclui **LiquidCrystal_I2C**. Na IDE, instale uma versão compatível com lcd.init(), como a de Frank de Brabander.",
    "icone": null
   },
   {
    "codigo": "LiquidCrystal_I2C lcd(0x27, 16, 2);",
    "explica": "Cria o objeto **lcd**: endereço I2C 0x27, 16 colunas e 2 linhas. Confira o endereço do seu módulo físico.",
    "icone": null
   },
   {
    "codigo": "unsigned long contagem = 0;",
    "explica": "Cria um contador global sem sinal, iniciado em **0**, que persiste entre passagens do loop.",
    "icone": null
   },
   {
    "codigo": "int ultimaLeitura = HIGH;",
    "explica": "Guarda a última leitura bruta do botão; começa no estado solto do INPUT_PULLUP.",
    "icone": null
   },
   {
    "codigo": "int estadoEstavel = HIGH;",
    "explica": "Guarda o estado confirmado pelo filtro; só muda depois de 50 ms sem repique.",
    "icone": null
   },
   {
    "codigo": "unsigned long ultimaMudanca = 0;",
    "explica": "Guarda o instante da última mudança elétrica, em milissegundos.",
    "icone": null
   },
   {
    "codigo": "  lcd.init();",
    "explica": "Inicializa o LCD pelo barramento I2C. Esta chamada pertence à biblioteca LiquidCrystal_I2C usada aqui.",
    "icone": null
   },
   {
    "codigo": "  lcd.backlight();",
    "explica": "Liga a iluminação de fundo do LCD; não escreve nem apaga caracteres.",
    "icone": null
   },
   {
    "codigo": "  pinMode(2, INPUT_PULLUP);",
    "explica": "Configura **D2** como entrada com resistor pull-up interno. Ligue o botão entre D2 e GND; pressionado será LOW.",
    "icone": null
   },
   {
    "codigo": "  Serial.begin(9600);",
    "explica": "Inicializa a comunicação serial em **9600 baud**. Selecione a mesma taxa no Monitor Serial; a chamada não abre a janela.",
    "icone": null
   },
   {
    "codigo": "  lcd.setCursor(0, 0);",
    "explica": "Posiciona o cursor na coluna **0**, primeira linha (**0**).",
    "icone": null
   },
   {
    "codigo": "  lcd.print(\"CLIQUES\");",
    "explica": "Escreve **CLIQUES** no LCD a partir do cursor. O cursor avança a cada caractere.",
    "icone": null
   },
   {
    "codigo": "  lcd.setCursor(0, 1);",
    "explica": "Posiciona o cursor na coluna **0**, segunda linha (**1**). Faça isso também depois de apagar a linha com espaços.",
    "icone": null
   },
   {
    "codigo": "  lcd.print(contagem);",
    "explica": "Escreve o valor atual de **contagem** no LCD a partir do cursor. O cursor avança a cada caractere.",
    "icone": null
   },
   {
    "codigo": "  Serial.print(\"CLIQUES:\");",
    "explica": "Envia o texto **CLIQUES:** sem quebrar a linha; a próxima impressão continua depois dele.",
    "icone": null
   },
   {
    "codigo": "  Serial.println(contagem);",
    "explica": "Envia o valor atual de **contagem** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "  int leitura = digitalRead(2);",
    "explica": "Lê o nível atual de D2. O filtro abaixo confirma a mudança antes de contar um clique.",
    "icone": null
   },
   {
    "codigo": "  if (leitura != ultimaLeitura) {",
    "explica": "Detecta qualquer mudança na leitura, inclusive os repiques do contato mecânico.",
    "icone": null
   },
   {
    "codigo": "    ultimaMudanca = millis();",
    "explica": "Reinicia a contagem do tempo de estabilidade a cada mudança.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  unsigned long decorrido = millis() - ultimaMudanca;",
    "explica": "Calcula há quanto tempo a leitura não muda. No UNO, a subtração unsigned long continua válida na virada de millis().",
    "icone": null
   },
   {
    "codigo": "  if (decorrido >= 50 && leitura != estadoEstavel) {",
    "explica": "Aceita um novo estado somente após **50 ms estáveis**; filtra os repiques ao pressionar e ao soltar.",
    "icone": null
   },
   {
    "codigo": "    estadoEstavel = leitura;",
    "explica": "Atualiza o estado confirmado do botão depois do filtro.",
    "icone": null
   },
   {
    "codigo": "    if (estadoEstavel == LOW) {",
    "explica": "Conta apenas a mudança confirmada para pressionado. Soltar o botão não soma um clique.",
    "icone": null
   },
   {
    "codigo": "      contagem++;",
    "explica": "Soma **1** ao contador. Segurar o botão não repete esta transição.",
    "icone": null
   },
   {
    "codigo": "      lcd.setCursor(0, 1);",
    "explica": "Posiciona o cursor na coluna **0**, segunda linha (**1**). Faça isso também depois de apagar a linha com espaços.",
    "icone": null
   },
   {
    "codigo": "      lcd.print(\"                \");",
    "explica": "Escreve **16 espaços** para apagar a linha. Reposicione o cursor antes de imprimir o novo valor, evitando restos como 1023 virar 023.",
    "icone": null
   },
   {
    "codigo": "      lcd.setCursor(0, 1);",
    "explica": "Posiciona o cursor na coluna **0**, segunda linha (**1**). Faça isso também depois de apagar a linha com espaços.",
    "icone": null
   },
   {
    "codigo": "      lcd.print(contagem);",
    "explica": "Escreve o valor atual de **contagem** no LCD a partir do cursor. O cursor avança a cada caractere.",
    "icone": null
   },
   {
    "codigo": "      Serial.print(\"CLIQUES:\");",
    "explica": "Envia o texto **CLIQUES:** sem quebrar a linha; a próxima impressão continua depois dele.",
    "icone": null
   },
   {
    "codigo": "      Serial.println(contagem);",
    "explica": "Envia o valor atual de **contagem** e termina a linha no Monitor Serial.",
    "icone": null
   },
   {
    "codigo": "    }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  }",
    "explica": "Fecha o bloco atual. A próxima instrução segue fora deste bloco.",
    "icone": null
   },
   {
    "codigo": "  ultimaLeitura = leitura;",
    "explica": "Guarda a leitura bruta para detectar mudanças na próxima passagem do loop.",
    "icone": null
   },
   {
    "codigo": "  delay(10);",
    "explica": "Espera **10 milissegundos** antes da próxima instrução. A pausa bloqueia as próximas instruções do programa; 1000 ms equivalem a 1 segundo.",
    "icone": null
   }
  ]
 }
];
