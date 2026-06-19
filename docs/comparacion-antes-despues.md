# Comparación antes y después

| Mejora aplicada | Problema inicial | Evidencia antes | Corrección realizada | Evidencia después | Cómo comprobaste que funcionó |
|---|---|---|---|---|---|
| Validación de teléfono | El teléfono podía tener menos de 10 dígitos | evidencias/antes/telefono-invalido.png | Se exigieron exactamente 10 dígitos numéricos | evidencias/despues/telefono-validado.png | Probé `12345` y el sistema mostró error |
| Validación de correo | El correo solo se revisaba por contener `@` | evidencias/antes/correo-invalido.png | Se agregó patrón completo de correo | evidencias/despues/correo-validado.png | Probé `correo-invalido` y fue rechazado |
| Comentario más claro | Se podían guardar comentarios muy cortos | evidencias/antes/comentario-corto.png | Se agregó mínimo de 10 caracteres | evidencias/despues/comentario-validado.png | Probé `ok` y mostró error |
| Foco visible | El CSS eliminaba el `outline` del teclado | evidencias/antes/foco-teclado.png | Se agregó `:focus-visible` con borde claro | evidencias/despues/foco-visible.png | Navegué con Tab y se ve el foco |
| Confirmación de eliminar | El mensaje era muy general | evidencias/antes/eliminar.png | Se hizo más claro y preventivo | evidencias/despues/eliminar-mejorado.png | Al eliminar, el usuario entiende el riesgo |
| Label de teléfono | El texto del teléfono no estaba asociado al input | evidencias/antes/label-telefono.png | Se agregó `label for="telefono"` | evidencias/despues/label-telefono.png | El chequeo automático lo validó |

## Evidencia de consola

Incluye una captura en:

```text
evidencias/consola/
```

Explicación:

- Antes de corregir: se revisaron errores asociados a validaciones, acciones del usuario y accesibilidad.
- Después de corregir: la consola no muestra errores críticos al registrar, filtrar, eliminar o actualizar datos.

## Evidencia de JSON Server

Incluye una captura en:

```text
evidencias/json-server/
```

Explicación:

- Registro de prueba usado: visitante con nombre, correo, teléfono de 10 dígitos, interés y comentario válido.
- URL revisada: `http://localhost:3001/visitantes`
- Resultado observado: el registro aparece guardado correctamente en JSON Server.
