# Coevaluación entre pares

## Datos generales

- Nombre de quien revisa: Sara Nikol Salgado Villada
- Nombre del compañero o equipo revisado: Sara Nikol Salgado Villada
- Fecha: Semana 14
- Proyecto revisado: Feria Rural Digital con JSON Server

## Revisión técnica

| Criterio | Observación |
|---|---|
| El proyecto ejecuta correctamente con `npm run start` | Sí, el proyecto ejecuta Vite y JSON Server. |
| JSON Server funciona y muestra datos en `/visitantes` | Sí, los registros se pueden consultar en la API local. |
| El formulario valida datos obligatorios | Sí, se validan nombre, correo, teléfono, interés y comentario. |
| La tabla muestra registros correctamente | Sí, la tabla se actualiza después de cargar visitantes. |
| El sitio es claro para un usuario nuevo | Sí, la interfaz explica el propósito del proyecto. |
| La vista móvil es usable | Sí, el diseño se adapta correctamente. |
| La consola no muestra errores críticos | Sí, después de las correcciones no aparecen errores rojos críticos. |
| El código está organizado | Sí, está separado en módulos como api, ui, chart y validation. |

## Fortalezas encontradas

1. El proyecto tiene una buena separación de archivos, lo que facilita entender cada parte del código.
2. La conexión con JSON Server permite ver una entrega más realista porque los datos se guardan en una API local.

## Bugs o mejoras recomendadas

| ID sugerido | Observación | Prioridad | Evidencia o pasos para reproducir |
|---|---|---|---|
| PAR-001 | Agregar exportación de registros | Media | Después de guardar varios visitantes, no hay botón para descargar reporte |
| PAR-002 | Mejorar búsqueda en tabla | Media | Cuando hay muchos visitantes, sería útil buscar por nombre o correo |
| PAR-003 | Agregar validación en backend | Alta | Las validaciones actuales están en frontend |

## Retroalimentación escrita

> El proyecto está bien organizado y cumple con la funcionalidad principal de registrar visitantes usando JSON Server. Como mejora, sugiero fortalecer la consulta de datos con búsqueda y exportación, porque eso facilitaría el uso si el sistema fuera usado por una comunidad real. También sería importante pensar en validaciones del lado del servidor para que los datos estén más protegidos.

## Compromiso de mejora del equipo revisado

Después de recibir la retroalimentación, decidí aplicar o dejar planteados estos cambios:

1. Mantener validaciones claras en el formulario.
2. Proponer exportación de registros para una siguiente versión.
3. Documentar mejor las pruebas y las evidencias para que la entrega sea más completa.
