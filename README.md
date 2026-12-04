# El Mundo del Queso

Plataforma web completa dedicada al mundo del queso: landing comercial, autenticación real con JWT, catálogo, constructor de tablas, pedidos, perfil de usuario y panel de administración.

- **Frontend:** React 19 + Vite 7 + Material UI 7 + React Router 7 + Axios
- **Backend:** Node.js + Express 5 + Mongoose 9 + JWT + bcrypt + Zod
- **Base de datos:** MongoDB (local o MongoDB Atlas)
- **Moneda:** pesos colombianos (COP), formateados con `Intl.NumberFormat("es-CO")`

---

## Estructura del proyecto

```
t3_react/
├── client/                 # Aplicación React (Vercel)
│   ├── public/images/      # Fotografías locales del catálogo
│   ├── src/
│   │   ├── api/            # Cliente Axios y endpoints
│   │   ├── components/     # UI, layout y landing
│   │   ├── context/        # Auth, carrito y feedback
│   │   ├── pages/          # Landing, auth, admin y usuario
│   │   ├── routes/         # Guards por rol
│   │   └── utils/          # Formato COP, fechas y etiquetas
│   └── vercel.json         # Rewrites SPA para Vercel
├── server/                 # API Express (Render)
│   ├── src/
│   │   ├── config/         # Entorno y conexión MongoDB
│   │   ├── controllers/    # Auth, quesos, tablas, pedidos, admin
│   │   ├── middleware/     # JWT, roles y errores
│   │   ├── models/         # User, Cheese, Board, Order
│   │   └── seed/           # Datos iniciales
│   └── .env.example
├── render.yaml             # Blueprint de Render
└── package.json            # Scripts raíz con concurrently
```

---

## Requisitos

- Node.js 20 o superior
- MongoDB 7 local o una cuenta de MongoDB Atlas
- npm

---

## Puesta en marcha local

```bash
# 1. Instalar dependencias
npm run install:all

# 2. Crear variables de entorno
copy server\.env.example server\.env

# 3. Arrancar MongoDB local (si aplica) y sembrar datos
npm run seed

# 4. Levantar API + frontend
npm run dev
```

- Frontend: [http://localhost:5173](https://mundo-del-queso-web.vercel.app/)
- API: [http://localhost:4000/api](https://mundo-del-queso-api.onrender.com/api/health)
- Health check: http://localhost:4000/api/health

### Credenciales del seed

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Admin | `admin@mundodelqueso.com` | `Admin123!` |
| Cliente | `demo@mundodelqueso.com` | `Usuario123!` |

> Cambia estas credenciales antes de publicar la aplicación.

---

## Variables de entorno

### Backend (`server/.env` o panel de Render)

| Variable | Descripción |
| --- | --- |
| `PORT` | Puerto del servidor (Render lo asigna automáticamente). |
| `NODE_ENV` | `development` o `production`. |
| `MONGODB_URI` | Cadena de conexión local o de Atlas. |
| `JWT_SECRET` | Secreto largo y aleatorio para firmar tokens. |
| `JWT_EXPIRES_IN` | Duración del token, por defecto `7d`. |
| `CLIENT_URL` | URL exacta del frontend (dominio de Vercel). |
| `CLIENT_URLS` | Dominios adicionales separados por coma (opcional). |
| `ADMIN_EMAIL` | Correo del administrador creado por el seed. |
| `ADMIN_PASSWORD` | Contraseña del administrador creada por el seed. |

### Frontend (`client/.env.local` o panel de Vercel)

| Variable | Descripción |
| --- | --- |
| `VITE_API_URL` | URL pública de la API **incluyendo `/api`**. Ejemplo: `https://mundo-del-queso-api.onrender.com/api`. |

En desarrollo, si `VITE_API_URL` no está definida, Vite usa el proxy `/api` hacia `http://localhost:4000`.

---

## Despliegue: Vercel + Render + MongoDB Atlas

### Paso 0. Subir el proyecto a GitHub

```bash
git init -b main
git add .
git commit -m "Plataforma El Mundo del Queso"
git remote add origin https://github.com/Quesadillammm/mundo-del-queso.git
git push -u origin main
```

El archivo `.gitignore` ya excluye `node_modules`, `dist` y los `.env` reales.

### Paso 1. MongoDB Atlas

1. Crea una cuenta en <https://www.mongodb.com/atlas> y un clúster gratuito (M0).
2. En **Database Access**, crea un usuario con contraseña segura.
3. En **Network Access**, agrega `0.0.0.0/0` para permitir conexiones desde Render (o usa IPs estáticas si tienes plan pago).
4. En **Connect > Drivers**, copia la cadena `mongodb+srv://...` y añade el nombre de la base de datos:

```
mongodb+srv://USUARIO:PASSWORD@cluster0.xxxxx.mongodb.net/mundo_del_queso?retryWrites=true&w=majority
```

5. Si la contraseña contiene caracteres especiales, codifícalos (por ejemplo `@` → `%40`).

### Paso 2. Sembrar la base de datos en Atlas

Desde la carpeta `server`, con la cadena de Atlas:

```powershell
cd server
$env:MONGODB_URI="mongodb+srv://USUARIO:PASSWORD@cluster0.xxxxx.mongodb.net/mundo_del_queso?retryWrites=true&w=majority"
npm run seed
```

Esto crea los 12 quesos, el administrador, el usuario demo, sus tablas y pedidos. Ejecútalo una sola vez.

> El seed solo crea el administrador si no existe. Si cambias `ADMIN_PASSWORD` después, la contraseña del usuario ya creado no se modifica.

### Paso 3. Desplegar la API en Render

1. En <https://render.com>, elige **New > Blueprint** y conecta tu repositorio.
2. Render detectará `render.yaml` y creará el servicio `mundo-del-queso-api` con:
   - Root directory: `server`
   - Build: `npm ci`
   - Start: `npm start`
   - Health check: `/api/health`
3. Completa las variables solicitadas:
   - `MONGODB_URI`: cadena de Atlas.
   - `CLIENT_URL`: la URL de Vercel (puedes poner un valor provisional y actualizarlo después).
   - `CLIENT_URLS`: opcional, para dominio propio.
   - `ADMIN_PASSWORD`: contraseña del admin que usarás en el seed.
   - `JWT_SECRET`: Render lo genera automáticamente.
4. Espera el despliegue y verifica:

```
https://TU-SERVICIO.onrender.com/api/health
```

Debe responder `{"status":"ok", ...}`.

> El plan gratuito de Render suspende el servicio tras un periodo de inactividad; la primera petición puede tardar en responder.

### Paso 4. Desplegar el frontend en Vercel

1. En <https://vercel.com>, importa el mismo repositorio.
2. Configura:
   - **Root Directory:** `client`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. En **Environment Variables**, agrega:

```
VITE_API_URL=https://TU-SERVICIO.onrender.com/api
```

4. Despliega. Vercel usará `client/vercel.json` para redirigir las rutas de React Router a `index.html`.
5. Copia el dominio final (por ejemplo `https://mundo-del-queso.vercel.app`) y actualiza en Render:
   - `CLIENT_URL=https://mundo-del-queso.vercel.app`
   - Si usas dominio propio, agrégalo también en `CLIENT_URLS`.
6. Guarda los cambios de Render para reiniciar la API con el nuevo CORS.

### Paso 5. Verificación en producción

- [ ] `/api/health` responde correctamente.
- [ ] El registro y el login funcionan.
- [ ] El catálogo muestra precios en COP.
- [ ] Se puede crear una tabla y realizar un pedido.
- [ ] El panel admin lista pedidos, usuarios y productos.
- [ ] Un usuario normal no puede entrar a `/admin`.
- [ ] No hay errores de CORS en la consola del navegador.

---

## Scripts disponibles

Desde la raíz:

| Comando | Acción |
| --- | --- |
| `npm run install:all` | Instala dependencias de `server` y `client`. |
| `npm run dev` | Arranca API y frontend en paralelo. |
| `npm run seed` | Carga los datos iniciales. |
| `npm run build` | Genera el build de producción del frontend. |
| `npm start` | Arranca solo la API. |

---

## Notas

- Los precios del catálogo están en COP; el envío cuesta `$22.000` y es gratuito desde `$250.000`.
- Las imágenes son locales y se sirven desde `client/public/images`.
- El frontend no usa CSS tradicional: todo el estilo se define con Material UI y la prop `sx`.
- La API sirve el build de React automáticamente si existe `client/dist`, lo que permite un despliegue de un solo servicio si se desea.
