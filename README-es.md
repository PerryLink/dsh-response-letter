# dsh-response-letter

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Analiza comentarios de revisores, audita la cobertura punto por punto y exporta una carta de respuesta estructurada.**

![dsh-response-letter tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-response-letter-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^22.19.0 || >=24.9.0` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **3,153** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-response-letter); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Descripción general

`dsh-response-letter` convierte correos electrónicos sin procesar de decisiones de revisión por pares en una lista numerada de comentarios, verifica que cada punto de los revisores reciba una respuesta sustantiva y exporta una carta de respuesta en Markdown lista para envío con una tabla de resumen de cobertura. Todo se ejecuta localmente dentro de tu espacio de trabajo sin solicitudes de red ni dependencias de ejecución, evitando omitir comentarios de revisores o duplicar numeraciones antes del reenvío.

## Inicio rápido

Instala el complemento y su peer compartido del núcleo de investigación:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-response-letter
```

Habilítalo en tu configuración de DeepSeek Harness:

```yaml
plugins:
  "dsh-response-letter":
    enabled: true
    root: ".response-letter"
    persist: true
```

Pega una carta de decisión (o señala un archivo del espacio de trabajo) y ejecuta `letter_parse`, comprueba los borradores de respuesta con `letter_check` y genera la carta final con `letter_export`.

## Capacidades principales

- **Análisis multiformato de comentarios (`letter_parse`)**: Detecta encabezados de revisores en inglés y chino (`Reviewer 1`, `Referee #2`, `审稿人 2`, `R1`) y marcadores numerados (`1.`, `2)`, `Comment 3:`, `Q4:`), asignando índices globales estables `1..N` con un respaldo por párrafos con advertencia cuando faltan encabezados.
- **Auditoría de cobertura y calidad (`letter_check`)**: Señala números de comentario sin responder, respuestas demasiado breves de menos de 20 caracteres, números de respuesta duplicados y números de respuesta adicionales que no corresponden a ningún comentario analizado.
- **Exportación estructurada (`letter_export`)**: Genera una carta de respuesta limpia en Markdown que contiene `#`, revisor, comentario original, respuesta del autor y una tabla superior de resumen de cobertura.
- **Persistencia local determinista**: Guarda opcionalmente los conjuntos de comentarios analizados y artefactos de auditoría bajo `.response-letter` dentro de la raíz configurada del espacio de trabajo.

## Cómo funciona

![dsh-response-letter parsing, checking, and export workflow](docs/assets/dsh-response-letter-flow-v5-light.svg)

`letter_parse` segmenta el texto sin procesar de los revisores según encabezados de sección de revisor y marcadores de elementos, emitiendo un arreglo normalizado de comentarios numerados (o recurriendo a la división por párrafos con una advertencia explícita). `letter_check` concilia los números de comentario analizados con tus borradores de respuesta, informando respuestas faltantes, breves (`<20` caracteres), duplicadas o huérfanas. `letter_export` renderiza los pares verificados de comentario-respuesta junto con una tabla de resumen de cobertura en Markdown.

## Comandos, herramientas e interfaz

| Herramienta | Propósito | Salida clave |
|---|---|---|
| `letter_parse` | Analizar comentarios sin procesar de revisores en elementos numerados globalmente (`1..N`) | Secciones de revisores, comentarios numerados, advertencias de respaldo |
| `letter_check` | Verificar cobertura y longitud de borradores de respuesta frente a comentarios analizados | Números faltantes, breves (`<20` caracteres), duplicados y adicionales |
| `letter_export` | Exportar respuestas punto por punto verificadas en Markdown | Tabla de respuestas (`#`, revisor, comentario, respuesta) + tabla de cobertura |

## Configuración

Las opciones clave incluyen `enabled` (`true`), `root` (`.response-letter`), `workspaceRoot` (`process.cwd()`), `maxChars` (`1000000`) y `persist` (`true`). Consulta [docs/configuration.md](docs/configuration.md) para ver el esquema completo y los valores por defecto.

## Límites de seguridad, permisos y limitaciones conocidas

- **Ejecución solo local**: Realiza cero solicitudes de red; todo el análisis, validación y exportación ocurren en proceso sobre texto de entrada local o archivos del espacio de trabajo.
- **Límite de tamaño de entrada**: Las entradas superiores a `maxChars` (por defecto `1,000,000` caracteres) se rechazan para evitar un uso excesivo de memoria.
- **Persistencia acotada al espacio de trabajo**: Cuando `persist` está habilitado, los artefactos se escriben únicamente bajo `root` relativo a `workspaceRoot`.
- **Segmentación heurística**: La prosa no estructurada sin encabezados de revisor ni marcadores numerados activa un respaldo basado en párrafos con advertencia; inspecciona siempre el recuento analizado antes de redactar respuestas.

## Compatibilidad

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `^22.19.0 || >=24.9.0`
- **Dependencias peer**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **Dependencias de ejecución**: Ninguna (cero dependencias)

## Extensiones y uso avanzado

- **Combínalo con `dsh-research-skills`**: Usa la habilidad SOP `reviewer-response` para aplicar un ciclo completo analizar → redactar → comprobar → exportar sin comentarios omitidos.
- **Combínalo con `dsh-research-report`**: Registra las exportaciones verificadas de réplica en una pista de auditoría de sesión para revisión de coautores.

## Preguntas frecuentes

**¿Puede `letter_parse` manejar cartas de revisión bilingües o en chino?**
Sí. Reconoce `审稿人 2` junto con marcadores en inglés como `Reviewer 1`, `Referee #2`, `R1`, `Comment 3:` y `Q4:`.

**¿Qué cuenta como respuesta "breve" en `letter_check`?**
Cualquier respuesta de menos de 20 caracteres se marca para detectar respuestas de marcador de posición como "Done" o "Fixed" antes del envío.

**¿Modifica `letter_export` mi archivo de manuscrito?**
No. Solo genera la carta de respuesta en Markdown y artefactos opcionales bajo `.response-letter`.

## Ecosistema e interoperabilidad

`dsh-response-letter` se integra con `dsh-research-core`, `dsh-research-skills` (`reviewer-response`) y `dsh-research-report`. Explora toda la familia de complementos PerryLink en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm test
pnpm run build
```

Licenciado bajo la licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
