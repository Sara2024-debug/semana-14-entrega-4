export function validateVisitor(data) {
  const errors = {};

  if (!data.nombre || data.nombre.trim().length < 3) {
    errors.nombre = "El nombre debe tener al menos 3 caracteres.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.correo || !emailPattern.test(data.correo.trim())) {
    errors.correo = "Escribe un correo electronico valido. Ejemplo: nombre@correo.com";
  }

  const onlyNumbers = String(data.telefono || "").replace(/\D/g, "");
  if (onlyNumbers.length !== 10) {
    errors.telefono = "El telefono debe tener exactamente 10 digitos numericos.";
  }

  if (!data.interes) {
    errors.interes = "Selecciona un interes principal.";
  }

  const comentario = String(data.comentario || "").trim();
  if (!comentario || comentario.length < 10) {
    errors.comentario = "Escribe un comentario de minimo 10 caracteres.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function clearValidation(form) {
  form.querySelectorAll(".is-invalid").forEach((input) => input.classList.remove("is-invalid"));
  form.querySelectorAll(".invalid-feedback").forEach((feedback) => {
    feedback.textContent = "";
  });
}

export function showValidationErrors(errors) {
  const map = {
    nombre: ["nombre", "errorNombre"],
    correo: ["correo", "errorCorreo"],
    telefono: ["telefono", "errorTelefono"],
    interes: ["interes", "errorInteres"],
    comentario: ["comentario", "errorComentario"]
  };

  Object.entries(errors).forEach(([field, message]) => {
    const [inputId, errorId] = map[field];
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    if (input && error) {
      input.classList.add("is-invalid");
      error.textContent = message;
    }
  });
}
