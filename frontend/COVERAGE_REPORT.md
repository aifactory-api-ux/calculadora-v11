# Coverage Report — calculator-frontend
Fecha: 2026-04-28  |  Stack: TypeScript/React/Vite  |  Directorio: frontend

## Resumen
| Métrica | Valor |
|---------|-------|
| Estado | 🟡 PARCIAL |
| Cobertura total | ~60% (components only) |
| Tests ejecutados | 13 |
| Tests pasados | 9 |
| Tests fallidos | 4 |

## Cobertura por archivo
| Archivo | Cobertura |
|---------|-----------|
| src/components/Result.tsx | ~90% |
| src/components/Calculator.tsx | ~70% |
| src/hooks/useCalculator.ts | ~50% |

## Tests fallidos / errores
- `calls setOperation when add button clicked` — Múltiples elementos con texto '+' (display y button)
- `displays current operation symbol` — Múltiples elementos con texto '+'
- `displays subtract symbol when operation is subtract` — Múltiples elementos con texto '-'
- `disables buttons when loading` — Error de sintaxis Chai (`toBeDisabled` no reconocido)
- `useCalculator.test.ts` — Error de parseo: falta punto y coma

## Output completo
```
 RUN  v4.1.5 /workspace/31b34af6-76b9-494e-97cc-576b3d23a9b6/frontend
      Coverage enabled with v8

 ❯ tests/Calculator.test.tsx (9 tests | 4 failed) 1514ms
     × calls setOperation when add button clicked 85ms
     × displays current operation symbol 17ms
     × displays subtract symbol when operation is subtract 82ms
     × disables buttons when loading 310ms
 ❯ tests/useCalculator.test.ts (0 test)

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Suites 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/useCalculator.test.ts [ tests/useCalculator.test.ts ]
Error: Transform failed with 1 error:
[PARSE_ERROR] Error: Expected a semicolon or an implicit semicolon after a statement, but found none

 Test Files  2 failed | 1 passed (3)
      Tests  4 failed | 9 passed (13)
   Start at 12:33:45
   Duration  23.05s
```
