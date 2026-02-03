// Referencias al formulario y al contenedor de mensajes.
const form = document.getElementById("loginForm");
const message = document.getElementById("loginMessage");

// Solo ejecuta si el formulario existe en la vista actual.
if (form) {
  // Si hay sesion activa, redirige a la vista correspondiente.
  const sessionUser = getSession();
  if (sessionUser) {
    if (typeof showView === "function") {
      showView(sessionUser.role === "admin" ? "admin" : "tasks");
    }
  }

  // Maneja el envio del formulario de inicio de sesion.
  form.addEventListener("submit", async (event) => {
    // Evita el envio tradicional del formulario.
    event.preventDefault();
    // Lee los valores ingresados.
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    try {
      // Busca usuarios con email y password coincidentes.
      const users = await apiGet(
        `/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(
          password
        )}`
      );

      if (users.length === 0) {
        // Muestra error si no hay coincidencias.
        message.textContent = "Credenciales invalidas";
        message.classList.remove("d-none");
        message.classList.remove("alert-info");
        message.classList.add("alert-danger");
        return;
      }

      // Guarda sesion y navega segun rol.
      saveSession(users[0]);
      if (typeof showView === "function") {
        showView(users[0].role === "admin" ? "admin" : "tasks");
      }
    } catch (error) {
      // Error de conexion o de API.
      message.textContent = "No se pudo conectar con la API";
      message.classList.remove("d-none");
      message.classList.remove("alert-info");
      message.classList.add("alert-danger");
    }
  });
}

