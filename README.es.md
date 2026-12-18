# ARA 1761 — Boxing Round Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1761 logo" width="96">

**Planifica cada asalto antes de la campana: combinaciones, juego de pies y notas de la esquina.**

## Qué hace

Planificador de combinaciones, asaltos y juego de pies de boxeo. Planifica cada asalto antes de la campana: combinaciones, juego de pies y notas de la esquina.
Interface: ring canvas corners — dark premium dashboard, accent `#38bdf8`, fully trilingual (English by default, Português, Español).

## Demo sin conexión (salida real)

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

## Interfaz

![Interface](assets/print.png)

## Gráfico

![Chart](assets/grafico.svg)

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo). Cero dependencias.

```console
$ make check
$ make serve
```

## API local

| Ruta | Descripción |
|---|---|
| `GET /` | Interfaz web trilingüe |
| `GET /api/health` | Comprobación de salud |
| `GET /api/demo` | Demo determinista sin conexión en JSON |
| `POST /api/plan` | Cálculo principal desde un cuerpo JSON |

`GET /api/health` returns `{"ok":true,"agente":"ara1761","porta":17610}`.

## Pruebas

La interfaz trilingüe (EN por defecto, PT, ES; elección guardada en localStorage), el núcleo, la API local y el gráfico determinista están cubiertos por las pruebas.

```console
$ make test
$ make check
```

## Privacidad

Corre solo en `127.0.0.1:17610`. Sin cuenta, sin telemetría, sin red externa, cero dependencias: tus datos nunca salen de esta máquina.

## Límites honestos y seguridad

Solo ayuda para planificar el entrenamiento: el boxeo es un deporte de contacto. Entrena con un entrenador cualificado, usa protección adecuada, respeta el apto médico y detente si te mareas, te duele o te sientes mal. No sustituye al entrenador ni al consejo médico.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
