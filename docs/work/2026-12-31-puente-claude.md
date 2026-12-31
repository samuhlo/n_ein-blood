# Claude Code opcional en Blood

Estado: activo · Rama: feat/puente-claude · Tests: `./scripts/check.sh`
Autorización: plan e implementación local. No incluye publicar, instalar ni gastar cuota de Samu.
Objetivo: usar Claude Code desde Blood sin copiar credenciales, conservar GPT y cruzar las familias en p_reviewer.
Siguiente: comprobar el binario final, el aislamiento y las dos direcciones del revisor.

## Pedidos

- P1 «conectar nein-blood a la suscripcion de claude code, como con nein, de forma segura» → proceso, sesión, permisos y herramientas. Probar inicio limpio, autenticación oficial sin claves heredadas, streaming, reutilización, cancelación, rechazo de herramientas y cierre. Simular servidor primero y dejar a Samu la prueba real.
- P2 «usarlo junto a la de gpt» → selección, historial, compactación y TUI. Probar GPT solo sin Claude instalado, selección explícita de Claude, continuación y errores sin salto silencioso a otro proveedor.
- P3 «que funcione mejor el previewer» → ruta de autor, revisor y copia aislada. Probar ambas direcciones, indisponibilidad, informe y que la rama no pueda introducir instrucciones ni saltarse los permisos.
- P4 «Monta el plan para conseguirlo y ponte a hacerlo, cuando acabes avisame para probarlo» → este plan, guía y comprobaciones para la prueba local sin publicar.

## Decisiones

- [Investigación y medidas](../investigacion/2026-12-31-puente-claude.md). El proceso oficial es opcional; sin Pi, Bun ni Node. Blood conserva el control de herramientas, historial e interfaz. No leer tokens ni sustituir la suscripción por API.
- Trabajo local de investigación. Distribución fuera de alcance hasta aclarar las condiciones de Anthropic. El port en main conserva su T14 independiente.

## Tareas

- [x] T1 · Transporte local — `./scripts/blood test model/claude_tests.blood --timeout 5` (3/3): proceso simulado, reutilización, cancelación y rechazo de API y herramientas no ofrecidas.
- [x] T2 · Sesión — 7/7 pruebas de argumentos, transporte y motor; el binario de desarrollo y Claude Code 2.1.356 devolvieron la lectura sintética por MCP y la respuesta final. Estado de cuenta simulado.
- [x] T3 · Revisión cruzada — `./scripts/blood test review/claude_tests.blood`: rutas por autor y respaldo, lectura en la copia, denegación del original e informe de Claude simulado.
- [ ] T4 · Guía y comprobación — suite, medidas y aviso para probar. Pedidos: P4. Blocked by: T3.
- [ ] T5 · Prueba real de ambas cuentas y revisión — espera: Samu. Pedidos: P1, P2, P3. Blocked by: T4.

## Registro

«Me gustaria poder conectar nein-blood a la suscripcion de claude code, como con nein, de forma segura para poder usarlo junto a la de gpt, y asi tambien que funcione mejor el previewer»

«Me gusta, me gusta mucho. Monta el plan para conseguirlo y ponte a hacerlo, cuando acabes avisame para probarlo.»
