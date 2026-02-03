@echo off
REM Desactiva el eco de comandos.
setlocal
REM Cambia al directorio donde esta este .bat.
cd /d %~dp0

REM Inicializa un package.json si no existe.
if not exist package.json (
  npm init -y >nul
)

REM Instala json-server si no esta instalado.
if not exist node_modules\json-server\package.json (
  npm i -D json-server@0.17.4
)

REM Ejecuta json-server leyendo db.json en el puerto 3000.
npx json-server --watch db.json --port 3000

