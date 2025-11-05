# PreciFy

Aplicación full-stack que permite a profesionales del área TI estimar tarifas de servicios freelance mediante consultas a modelos de IA (Gemini y OpenAI). El proyecto se divide en dos carpetas principales: `backend/` (API Rest con Express y MongoDB) y `precify/` (frontend en React).

## Requisitos previos
- Node.js 18+
- npm 9+
- Cuenta en MongoDB Atlas u otro proveedor compatible
- API Key de Google Gemini
- (Opcional) API Key de OpenAI si se desea habilitar el controlador alternativo

## Variables de entorno
Crea un archivo `.env` dentro de la carpeta `backend/` siguiendo este formato:

```env
PORT=4000
TOKEN_SECRET=una_clave_secreta_segura
FRONTEND_URL=http://localhost:3000
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/precify
GEMINI_API_KEY=tu_clave_de_gemini
OPENAI_API_KEY=tu_clave_de_openai
```

- `PORT`: puerto que utilizará el servidor Express.
- `TOKEN_SECRET`: clave utilizada para firmar y verificar JWT.
- `FRONTEND_URL`: origen permitido para las peticiones CORS.
- `MONGODB_URI`: cadena de conexión a la base de datos MongoDB.
- `GEMINI_API_KEY`: credencial para consumir la API de Google Generative AI.
- `OPENAI_API_KEY`: clave para el cliente de OpenAI (opcional).

> **Importante:** no subas el archivo `.env` al repositorio.

## Instalación
Desde la raíz del proyecto ejecuta los siguientes comandos:

```bash
cd backend
npm install

cd ../precify
npm install
```

Esto instalará las dependencias tanto del servidor como del cliente.

## Ejecución en desarrollo
### Backend
```bash
cd backend
npm run dev
```
El servidor quedará disponible en `http://localhost:4000/api` (o el puerto que hayas configurado en el `.env`).

### Frontend
En otra terminal:
```bash
cd precify
npm start
```
El frontend se abrirá en `http://localhost:3000`.

## Flujo básico
1. Inicia el backend y verifica que la conexión a MongoDB sea exitosa.
2. Arranca el frontend y accede a `http://localhost:3000`.
3. Registra un usuario, inicia sesión y realiza consultas en la pantalla de cálculo.

## Scripts disponibles
### Backend (`backend/package.json`)
- `npm run dev`: levanta el servidor con **nodemon**.

### Frontend (`precify/package.json`)
- `npm start`: arranca la app en modo desarrollo.
- `npm run build`: genera la versión optimizada para producción.
- `npm test`: ejecuta los tests configurados por Create React App.

## Notas adicionales
- El backend utiliza cookies para mantener la sesión (JWT). Asegúrate de que `FRONTEND_URL` coincida con el origen desde el cual se consume la API.
- Las consultas a Gemini almacenan la conversación en MongoDB usando el modelo `Consultas`.
- Para entornos de producción actualiza las URIs, claves y considera agregar HTTPS y herramientas de despliegue acorde a tu infraestructura.
