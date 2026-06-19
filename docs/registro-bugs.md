# Registro de bugs priorizado

## Escala de prioridad

| Prioridad | Significado |
|---|---|
| Alta | Impide que una función importante trabaje correctamente o afecta datos |
| Media | Afecta usabilidad, accesibilidad, claridad o experiencia del usuario |
| Baja | Es una mejora visual, organizativa o de detalle |

## Tabla de bugs

| ID | Título del bug | Área | Prioridad | Pasos para reproducir | Resultado esperado | Resultado obtenido | Evidencia | Corrección aplicada | Estado |
|---|---|---|---|---|---|---|---|---|---|
| BUG-001 | Teléfono aceptaba longitud incorrecta | Validación / Datos | Alta | Escribir un teléfono como `12345` y enviar el formulario | El sistema debe rechazarlo | La regla inicial era flexible y podía aceptar teléfonos con pocos dígitos | evidencias/antes/telefono-invalido.png | Se ajustó `validation.js` para exigir exactamente 10 dígitos | Corregido |
| BUG-002 | Correo validado de forma débil | Validación | Alta | Escribir `correo-invalido` o texto sin formato real de correo | Debe mostrar error de correo | La validación solo revisaba si tenía `@` | evidencias/antes/correo-invalido.png | Se agregó expresión regular para validar formato completo | Corregido |
| BUG-003 | Comentario sin longitud mínima | UX / Validación | Media | Escribir un comentario de 2 o 3 letras | El sistema debe pedir un comentario claro | Permitía comentarios poco útiles o vacíos | evidencias/antes/comentario-corto.png | Se pidió mínimo 10 caracteres | Corregido |
| BUG-004 | Foco de teclado eliminado | Accesibilidad | Alta | Navegar con tecla Tab por botones y campos | Debe verse claramente dónde está el foco | El CSS eliminaba `outline` | evidencias/antes/foco-teclado.png | Se agregó `:focus-visible` con borde visible | Corregido |
| BUG-005 | Confirmación de eliminar poco específica | UX / Integridad | Media | Presionar eliminar en un registro | Debe advertir claramente qué pasará | El mensaje era muy corto | evidencias/antes/eliminar.png | Se mejoró el texto de confirmación | Corregido |
| BUG-006 | Label de teléfono no asociado correctamente | Accesibilidad | Media | Ejecutar revisión QA o inspeccionar el campo teléfono | El input debe tener `label for="telefono"` | El texto estaba como `span`, no como label asociado | evidencias/antes/label-telefono.png | Se cambió el `span` por `label for="telefono"` | Corregido |
| BUG-007 | Documentación incompleta | Documentación | Media | Abrir documentos de `docs/` | Deben estar diligenciados | Las plantillas estaban vacías | evidencias/antes/docs-vacios.png | Se diligenciaron registro de bugs, comparación, plan, coevaluación y checklist | Corregido |

## Conclusión

Se corrigieron hallazgos importantes de validación, accesibilidad, experiencia de usuario e integridad de datos. Con estos ajustes el proyecto queda más confiable para registrar visitantes usando JSON Server.
