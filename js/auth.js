// Clave de almacenamiento para la sesion en localStorage.
const SESSION_KEY = "crudtask_session";

// Guarda el usuario autenticado en localStorage.
function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

// Obtiene la sesion actual desde localStorage.
function getSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

// Limpia la sesion guardada.
function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

// Verifica sesion y rol requerido; redirige si no cumple.
function requireAuth(role) {
  const user = getSession();
  if (!user) {
    if (typeof showView === "function") {
      showView("login");
    }
    return null;
  }
  if (role && user.role !== role) {
    if (typeof showView === "function") {
      showView(user.role === "admin" ? "admin" : "tasks");
    }
    return null;
  }
  return user;
}

// Asigna el cierre de sesion a los botones indicados.
function setupLogout(selector = ".logout-btn") {
  const buttons = document.querySelectorAll(selector);
  if (buttons.length === 0) {
    return;
  }
  // Conecta cada boton para cerrar sesion.
  buttons.forEach((btn) => {
    // Maneja el click para cerrar sesion.
    btn.addEventListener("click", () => {
      clearSession();
      if (typeof showView === "function") {
        showView("login");
      }
    });
  });
}

