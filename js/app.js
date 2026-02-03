// Verifica si existe un contenedor para una vista dada.
function viewExists(view) {
  return document.querySelector(`[data-view="${view}"]`);
}

// Determina la vista inicial segun el usuario y el rol.
function getDefaultView(user) {
  if (!user) {
    return "login";
  }
  if (user.role === "admin" && viewExists("admin")) {
    return "admin";
  }
  if (viewExists("tasks")) {
    return "tasks";
  }
  return "login";
}
// Muestra la vista solicitada y oculta el resto, aplicando reglas de acceso.
function showView(view) {
  const user = typeof getSession === "function" ? getSession() : null;
  let target = view;

  if (!user) {
    if (target !== "login" && target !== "register") {
      target = "login";
    }
  } else if (user && user.role !== "admin" && target === "admin") {
    target = "tasks";
  }


  const targetEl = viewExists(target) || viewExists("login");
  const views = document.querySelectorAll("[data-view]");
  // Activa solo el contenedor de la vista objetivo.
  views.forEach((item) => {
    item.classList.toggle("active", item === targetEl);
  });

  // Marca como activo el enlace de navegacion actual.
  document.querySelectorAll("[data-go]").forEach((link) => {
    const linkView = link.dataset.go;
    const wrapper = link.closest('[data-view="login"], [data-view="register"]');
    if (wrapper) {
      return;
    }
    link.classList.toggle("active", linkView === target);
  });

  return Boolean(targetEl);
}

// Inicializa la app mostrando la vista por defecto.
function initApp() {
  const user = typeof getSession === "function" ? getSession() : null;
  showView(getDefaultView(user));
}

// Gestiona la navegacion por enlaces con data-go.
document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-go]");
  if (!link) {
    return;
  }
  event.preventDefault();
  const view = link.dataset.go;
  if (view) {
    showView(view);
  }
});


