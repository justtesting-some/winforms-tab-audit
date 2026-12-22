# WinForms Tab Audit

Herramienta gratuita, local y de solo lectura para revisar la navegación por teclado en formularios Windows Forms escritos en C#.

[English](README.md)

**Versión preliminar 0.2.0.** Es un analizador heurístico, no un compilador C# ni una certificación de accesibilidad.

## Cómo utilizarlo

1. Descarga y descomprime el repositorio.
2. Abre `index.es.html` en Chrome, Edge o un navegador moderno.
3. Selecciona **Cargar ejemplo** y después **Analizar formulario**, o abre tus propios archivos `.Designer.cs`.
4. Revisa los hallazgos por contenedor y ajusta la propuesta mediante las flechas.
5. Simula la siguiente pulsación TAB y descarga las asignaciones propuestas si te resultan apropiadas.

La herramienta no ejecuta los archivos, no los sube a Internet y no modifica el proyecto original. Comprueba la navegación en la aplicación real antes de aplicar sugerencias.

## Qué detecta

- Índices de tabulación explícitos repetidos en un contenedor.
- Índices ausentes o negativos.
- Posibles botones sin texto ni nombre accesible literal.
- Un recorrido estimado, con sugerencias de corrección manual.

Los índices repetidos no son errores necesariamente: el orden Z de Windows Forms puede influir en la navegación. No se interpreta C# completo, herencia, propiedades dinámicas ni el orden Z real. Las páginas en inglés y español son copias independientes que deben mantenerse sincronizadas.

## Pruebas

Ejecuta `node --test tests/audit.test.cjs` con Node.js. Los ejemplos son sintéticos y no sustituyen pruebas con un proyecto real compilado en Windows.

## Licencia y patrocinio

Licencia MIT (ver [LICENSE](LICENSE)). No hay cuenta de patrocinio configurada. El desarrollo recibió asistencia de IA; la revisión humana sigue siendo necesaria.
