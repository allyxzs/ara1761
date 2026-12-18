# ARA 1761 — Boxing Round Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1761 logo" width="96">

**Plan every round before the bell: combinations, footwork and corner notes.**

## What it does

Boxing combinations, rounds and footwork planner. Plan every round before the bell: combinations, footwork and corner notes.
Interface: ring canvas corners — dark premium dashboard, accent `#38bdf8`, fully trilingual (English by default, Português, Español).

## Offline demo (real output)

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

## Chart

![Chart](assets/grafico.svg)

## How to run

Requires Node 22+ (native type stripping). Zero dependencies.

```console
$ make check
$ make serve
```

## Local API

| Route | Description |
|---|---|
| `GET /` | Trilingual web interface |
| `GET /api/health` | Health check |
| `GET /api/demo` | Deterministic offline demo as JSON |
| `POST /api/plan` | Main calculation from a JSON body |

`GET /api/health` returns `{"ok":true,"agente":"ara1761","porta":17610}`.

## Tests

Trilingual UI (EN default, PT, ES; choice saved in localStorage), core logic, local API and deterministic chart are covered by the test suite.

```console
$ make test
$ make check
```

## Privacy

Runs only on `127.0.0.1:17610`. No account, no telemetry, no external network, zero dependencies — your data never leaves this machine.

## Honest limits & safety

Training-planning aid only: boxing is a contact sport. Train under a qualified coach, use proper protective equipment, respect medical clearance and stop if you feel dizzy, hurt or unwell. This tool does not replace coaching or medical advice.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
