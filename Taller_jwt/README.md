# Taller JWT - Flujo de Autenticación con JSON Web Tokens

Taller universitario de Desarrollo Web que visualiza el flujo completo JWT: registro → generación de token → uso del token para consultar MongoDB.

## Estructura del Proyecto

```
taller-jwt/
├── backend/           # API REST con Node.js + Express
│   ├── .env           # Variables de entorno
│   ├── index.js       # Punto de entrada
│   ├── models/        # Modelo de datos (Mongoose)
│   ├── middleware/     # Middleware de verificación JWT
│   └── routes/        # Rutas de la API
└── frontend/          # Cliente con React + Vite
    └── src/
        ├── components/ # Componentes React
        └── App.jsx     # Componente principal
```

## Requisitos previos

### Linux (Arch / Ubuntu / derivados)
```bash
sudo systemctl start mongodb
```

### Windows 11
1. Descargar e instalar MongoDB Community desde https://www.mongodb.com/try/download/community
2. Durante la instalación, marcar "Install MongoDB as a Service"
3. Abrir PowerShell como Administrador y ejecutar:
```powershell
net start MongoDB
```
4. Si MongoDB no está instalado como servicio, ejecutar directamente:
```powershell
mongod
```
5. Instalar Node.js desde https://nodejs.org (versión LTS)

> La base de datos `taller_jwt` se crea automáticamente al conectar. En Windows los datos se guardan en `C:\data\db` por defecto; no requiere configuración adicional.

## Backend

```bash
cd backend
npm install
node index.js
# Corre en http://localhost:3001
```

## Frontend

```bash
cd frontend
npm install
npm run dev
# Corre en http://localhost:5173
```

## Flujo del Taller

1. Abrir `http://localhost:5173` en el navegador
2. Abrir la consola del navegador (F12 → Console)
3. Registrar un nuevo usuario
4. Visualizar el token JWT generado en la consola del servidor y del navegador
5. Consultar el perfil protegido usando el token
6. Observar los logs en ambas consolas para entender el flujo completo

## Endpoints de la API

| Método | Ruta                    | Descripción          | Autenticación |
|--------|------------------------|----------------------|---------------|
| POST   | /api/auth/registro     | Registrar usuario    | No            |
| POST   | /api/auth/login        | Iniciar sesión       | No            |
| GET    | /api/usuarios/mi-perfil| Obtener perfil propio | Bearer Token  |
