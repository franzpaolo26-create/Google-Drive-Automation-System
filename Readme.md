Cloud-Document-Automation-System

📌 Descripción
Sistema Full-Stack de gestión documental diseñado para automatizar el flujo de trabajo entre clientes y una oficina de consultoría. Permite la subida de archivos pesados (PDF/Imágenes) desde un servidor externo a carpetas específicas de Google Drive, con clasificación automática por año/mes y notificaciones en tiempo real por Gmail.

🚀 Desafíos Técnicos Superados
- Bypass de CORS: Implementación de modo `no-cors` y empaquetado JSON para permitir comunicación entre dominios diferentes.
- Manejo de Archivos Pesados: Optimización de la transferencia de datos mediante Base64 y `postData.contents` para soportar archivos de hasta 20MB.
- Automatización de Estructura de Directorios: Algoritmo de creación recursiva de carpetas (Año > Mes > Cliente).

🛠️ Tecnologías
- Backend: Google Apps Script (JavaScript V8).
- Frontend: HTML5, CSS3, Fetch API.
- APIs: Google Drive API, Gmail API.

⚙️ Configuración
1. Clonar el repositorio.
2. Crear un proyecto en Google Apps Script con el código de `backend.js`.
3. Reemplazar los IDs de carpetas y correos por valores propios.
4. Publicar como Aplicación Web ("Cualquier persona").
5. Actualizar la `SCRIPT_URL` en los archivos HTML.