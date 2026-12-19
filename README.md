# Ino Academy Web

Trilha estilo Duolingo para aprender **Arduino Uno**: o aluno monta o circuito numa bancada
parecida com o Tinkercad (Arduino + protoboard), guiado passo a passo com balão e mão fantasma,
escreve o código encaixando peças e simula.

**Jogar:** https://profmatheusbaez.github.io/ino-academy-web/

## O que já tem

- Módulo 1 (LED), Missão 1 **Ligando um LED** com as 5 fases:
  Conheça → Faça igual → Varie → Sem ajuda → Desafio.
- Os outros 7 módulos e as missões 2 a 5 do módulo LED aparecem como "Em breve".

## Como está organizado

| Parte | Onde |
|---|---|
| Motor do circuito (furos da protoboard, simulação do LED; sem DOM) | `js/circuito.js` |
| Bancada (desenha as peças, arrastar/tocar, fios, energia, balão, mão) | `js/bancada.js` |
| Mecânicas de tela (cena, conceito, escolha, montagem, código, simular) | `js/telas.js` |
| Cenas animadas em SVG | `js/cenas.js` |
| Conteúdo da Missão 1 (só dados) | `js/conteudo/led_1.js` |
| Trilha, mapa do módulo, jogador de fases, XP | `js/app.js` |

Site estático, sem build. Para rodar no PC: `python -m http.server` na pasta e abrir `http://localhost:8000`.

## Testes

```bash
npm test                    # motor do circuito e conteúdo
npm run jogar -- http://localhost:8000/ prints   # jogador automático (PC 1920x1080 e celular 390x844)
```

O jogador automático precisa de `playwright-core` e de um Chrome (`CHROME=/caminho/do/chrome`).

Créditos e licenças: `CREDITS.md`.
