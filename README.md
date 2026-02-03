# CRUDZASO - Examen Final JavaScript

Esta app es un CRUD con vistas de login, registro y un panel base de tareas.

## Como se conecta
- `run-json.bat` levanta `json-server` en `http://localhost:3000`.
- `js/api.js` usa `fetch` con esa base para consumir la API.
- `db.json` es la base de datos simulada para `json-server`.

## Estructura del proyecto
- `index.html`: estructura de vistas y carga de scripts.
- `css/styles.css`: estilos y variables del tema.
- `js/api.js`: helper para peticiones a la API.
- `js/auth.js`: manejo de sesion y roles.
- `js/app.js`: control de vistas (SPA simple).
- `js/login.js`: envio del formulario de login.
- `js/register.js`: envio del formulario de registro.
- `js/tasks.js`: logica de tareas (pendiente).
- `js/profile.js`: logica de perfil (pendiente).
- `js/admin.js`: logica de admin (pendiente).