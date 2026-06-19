# Checklist QA antes de entregar

## Instalación y ejecución

- [x] Ejecuté `npm install` sin errores.
- [x] Ejecuté `npm run start` correctamente.
- [x] El sitio abre en `http://localhost:5173/`.
- [x] JSON Server abre en `http://localhost:3001/visitantes`.

## Funcionalidad

- [x] El formulario permite guardar registros válidos.
- [x] Los registros aparecen en `db.json` o en la URL de JSON Server.
- [x] La tabla muestra los registros guardados.
- [x] El botón actualizar funciona.
- [x] El buscador funciona.
- [x] El filtro por interés funciona.
- [x] El gráfico se actualiza con los datos.
- [x] La eliminación de registros funciona con confirmación.

## Validaciones

- [x] El nombre no permite valores vacíos o demasiado cortos.
- [x] El correo debe tener formato válido.
- [x] El teléfono exige una longitud adecuada.
- [x] El interés principal es obligatorio.
- [x] El comentario tiene una longitud mínima razonable.
- [x] Los mensajes de error son claros.

## Usabilidad y accesibilidad

- [x] Los botones explican su acción.
- [x] Los campos tienen etiquetas claras.
- [x] Las imágenes tienen atributo `alt`.
- [x] El contraste permite leer cómodamente.
- [x] El sitio se entiende en celular.
- [x] La navegación con teclado conserva foco visible.
- [x] La información está organizada en secciones.

## Código y estructura

- [x] El HTML usa estructura semántica.
- [x] El CSS está organizado.
- [x] El JavaScript está separado por responsabilidades.
- [x] No hay código innecesario evidente.
- [x] La consola no muestra errores críticos.
- [x] Ejecuté `npm run check` y revisé los resultados.

## Evidencias y documentos

- [x] Completé `docs/registro-bugs.md`.
- [x] Completé `docs/co-evaluacion-pares.md`.
- [x] Completé `docs/comparacion-antes-despues.md`.
- [x] Completé `docs/plan-mejora.md`.
- [x] Agregué guía para capturas en `evidencias/`.
- [x] Agregué guía para consola en `evidencias/consola/`.
- [x] Agregué guía para JSON Server en `evidencias/json-server/`.
