// URL base de la API (servidor JSON local).
const API_BASE = "http://localhost:3000";

// Envia una peticion a la API y devuelve el JSON cuando aplica.
// - path: ruta relativa como "/users"
// - options: opciones fetch (metodo, body, headers, etc.)
async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    // Encabezados por defecto para JSON.
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}), // Permite sobrescribir/agregar headers.
    },
    ...options, // Aplica metodo, body, etc. si vienen en options.
  });

  // Si la respuesta no es 2xx, lanzamos error generico.
  if (!response.ok) {
    throw new Error("Error de API");
  }

  // 204 No Content no trae body JSON.
  if (response.status === 204) {
    return null;
  }

  // Convierte la respuesta JSON a objeto JS.
  return response.json();
}

