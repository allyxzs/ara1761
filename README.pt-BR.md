# ARA 1761 — Boxing Round Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1761 logo" width="96">

**Planeje cada round antes do gongo: combinações, footwork e notas do córner.**

## O que faz

Planejador de combinações, rounds e footwork de boxe. Planeje cada round antes do gongo: combinações, footwork e notas do córner.
Interface: ring canvas corners — dark premium dashboard, accent `#38bdf8`, fully trilingual (English by default, Português, Español).

## Demo offline (saída real)

```console
$ ./bin/ara1761 demo
ARA 1761 — Boxing Round Planner (demo, 2026-12-18)
6 rounds x 3:00, 1:00 rest, intermediate, combinations focus
round 1: intensity 60, ~108 punches, jab cross
round 2: intensity 70, ~126 punches, double jab
round 3: intensity 76, ~137 punches, hook body
round 4: intensity 72, ~130 punches, one two hook
round 5: intensity 78, ~140 punches, feint
round 6: intensity 68, ~122 punches, upper
session 23:00 | work 18:00 | est. punches 763 | load 73/100
Warm up first; sparring only with a coach present. Not medical advice.
```

Example input: [`exemplo/rounds.json`](exemplo/rounds.json)

```console
$ ./bin/ara1761 plan exemplo/rounds.json
$ ./bin/ara1761 grafico assets/grafico.svg
$ ./bin/ara1761 serve   # http://127.0.0.1:17610/
```

## Interface

![Interface](assets/print.png)

## Gráfico

![Chart](assets/grafico.svg)

## Como rodar

Requer Node 22+ (type stripping nativo). Zero dependências.

```console
$ make check
$ make serve
```

## API local

| Rota | Descrição |
|---|---|
| `GET /` | Interface web trilíngue |
| `GET /api/health` | Verificação de saúde |
| `GET /api/demo` | Demo offline determinística em JSON |
| `POST /api/plan` | Cálculo principal a partir de JSON |

`GET /api/health` returns `{"ok":true,"agente":"ara1761","porta":17610}`.

## Testes

Interface trilíngue (EN padrão, PT, ES; escolha salva em localStorage), núcleo, API local e gráfico determinístico são cobertos pelos testes.

```console
$ make test
$ make check
```

## Privacidade

Roda apenas em `127.0.0.1:17610`. Sem conta, sem telemetria, sem rede externa, zero dependências — seus dados nunca saem desta máquina.

## Limites honestos e segurança

Apenas ajuda de planejamento de treino: boxe é esporte de contato. Treine com treinador qualificado, use equipamento de proteção adequado, respeite liberação médica e pare se sentir tontura, dor ou mal-estar. Não substitui treinador nem orientação médica.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
