// Referencias al formulario y al contenedor de mensajes.
const form = document.getElementById("registerForm");
const message = document.getElementById("registerMessage");

// Solo ejecuta si el formulario existe en la vista actual.
if (form) {
  // Maneja el envio del formulario de registro.
  form.addEventListener("submit", async (event) => {
    // Evita el envio tradicional del formulario.
    event.preventDefault();
    // Lee los valores ingresados.
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value.trim();

    try {
      // Verifica si el correo ya existe.
      const existing = await apiGet(`/users?email=${encodeURIComponent(email)}`);
      if (existing.length > 0) {
        // Muestra error si el correo esta registrado.
        message.textContent = "Ese correo ya esta registrado";
        message.classList.remove("d-none");
        message.classList.remove("alert-info");
        message.classList.add("alert-danger");
        return;
      }

      // Crea un nuevo usuario con rol por defecto.
      const user = await apiPost("/users", {
        name,
        email,
        password,
        role: "user",
      });

      // Guarda la sesion y navega a tareas.
      saveSession(user);
      if (typeof showView === "function") {
        showView("tasks");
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

