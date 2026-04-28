# Coverage Report — calculator-backend
Fecha: 2026-04-28  |  Stack: TypeScript/Express  |  Directorio: backend

## Resumen
| Métrica | Valor |
|---------|-------|
| Estado | 🟢 BUENO |
| Cobertura total | 95.91% |
| Tests ejecutados | 19 |
| Tests pasados | 19 |
| Tests fallidos | 0 |

## Cobertura por archivo
| Archivo | Cobertura |
|---------|-----------|
| src/app.ts | 90% |
| src/routes/calculate.ts | 100% |
| src/utils/calculator.ts | 100% |

## Tests fallidos / errores
- Ninguno

## Output completo
```
----------------|---------|----------|---------|---------|-------------------
File            | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
----------------|---------|----------|---------|---------|-------------------
All files       |   95.91 |    96.42 |   83.33 |   95.83 |                   
 src            |      90 |    83.33 |   66.66 |      90 |                   
  app.ts        |      90 |    83.33 |   66.66 |      90 | 34-39             
 src/routes     |     100 |      100 |     100 |     100 |                   
  calculate.ts  |     100 |      100 |     100 |     100 |                   
 src/utils      |     100 |      100 |     100 |     100 |                   
  calculator.ts |     100 |      100 |     100 |     100 |                   
----------------|---------|----------|---------|---------|-------------------

Test Suites: 2 passed, 2 total
Tests:       19 passed, 19 total
Snapshots:   0 total
Time:        7.917 s
Ran all test suites.
Jest did not exit one second after the test run has completed.

'This usually means that there are asynchronous operations that weren't stopped in your tests. Consider running Jest with `--detectOpenHandles` to troubleshoot the issue.
```
