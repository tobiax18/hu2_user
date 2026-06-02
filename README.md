# User Manager — Gestión de Usuarios con Autenticación

Aplicación web desarrollada con **Next.js** (App Router) para la gestión completa de usuarios con autenticación, roles y operaciones CRUD. Base de datos **MongoDB** con **Mongoose** y estructurada con una **arquitectura por capas** en **TypeScript**.

---

## 🚀 Características

- **Autenticación** — Login con email/contraseña, sesión en localStorage
- **Roles** — `admin` y `user` con acceso diferenciado
- **CRUD completo** — Crear, listar, editar y eliminar usuarios
- **Protección de rutas** — Redirección automática según sesión y rol
- **Email de bienvenida** — Envío automático al crear un usuario (Gmail + Nodemailer)
- **Seguridad** — Contraseñas hasheadas con bcrypt.js
- **UI Premium** — Dark mode, glassmorphism, animaciones, diseño responsivo

---

## 📐 Arquitectura por Capas (src/)

El proyecto implementa una **Arquitectura Limpia y Organizada por Capas**, lo que separa las responsabilidades y facilita el mantenimiento. Todo el código fuente está ubicado dentro del directorio `src/` y tipado rigurosamente con **TypeScript**:

1. **Capa de Presentación (Vistas y Componentes)**:
   - Contiene la interfaz de usuario en `src/app/` y `src/components/`.
   - Implementado en React y Next.js usando Server y Client Components (`.tsx`).
   - Los componentes de esta capa no consultan directamente la base de datos ni llaman directamente a los endpoints de la API, sino que consumen la *Capa de Servicios*.

2. **Capa de Servicios (Lógica de Negocio y API Client)**:
   - Ubicada en `src/services/`.
   - Se encarga de centralizar las llamadas HTTP al backend y gestionar el estado persistente del cliente (como `localStorage`).
   - `authService.ts`: Maneja autenticación, inicio de sesión y gestión de la sesión del usuario.
   - `userService.ts`: Maneja la comunicación para el CRUD completo de usuarios.

3. **Capa de Controladores / Endpoints (API Routes)**:
   - Ubicada en `src/app/api/`.
   - Actúa como la puerta de entrada para las peticiones HTTP del frontend hacia el servidor. Procesa los parámetros de entrada, valida los campos y coordina con la base de datos y modelos.

4. **Capa de Acceso a Datos / Entidades**:
   - `src/models/User.ts`: Define el esquema del usuario en MongoDB usando Mongoose.
   - `src/lib/mongodb.ts`: Gestiona la conexión singleton con la base de datos.

5. **Capa de Utilidades (Soporte)**:
   - `src/lib/email.ts`: Proporciona la utilidad de nodemailer para enviar emails transaccionales (de bienvenida) en segundo plano.

---

## 🔑 Credenciales y Configuración de Servicios

Para poner en funcionamiento el sistema, requieres dos servicios principales: **MongoDB** y **Gmail SMTP**. A continuación el paso a paso detallado para cada uno:

### Paso 1: Configurar Base de Datos MongoDB Atlas (Gratuito)
1. Ve a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) y regístrate o inicia sesión.
2. Crea un nuevo proyecto y presiona **"Create a Deployment"**. Selecciona la opción **M0 (Free)**.
3. Elige tu proveedor de nube (ej. AWS) y región preferida, luego haz clic en **Create**.
4. **Seguridad de Acceso (Database Access)**:
   - Crea un usuario de base de datos. Elige un usuario y una contraseña segura. **Guarda estas credenciales**.
5. **Seguridad de Red (Network Access)**:
   - En la sección "Network Access", haz clic en **Add IP Address** y selecciona **Allow Access from Anywhere** (`0.0.0.0/0`) para permitir conexiones desde Vercel o tu entorno local.
6. **Obtener la cadena de conexión**:
   - Ve a tu Dashboard (Database), haz clic en **Connect** en tu Cluster.
   - Selecciona **Drivers** (Node.js).
   - Copia la cadena de conexión provista. Se verá así:
     ```text
     mongodb+srv://<usuario>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
     ```
   - Reemplaza `<usuario>` y `<password>` con las credenciales que creaste en el paso 4.
   - Agrega el nombre de la base de datos antes de `?` (ej. `/usermanager?`).

---

### Paso 2: Configurar Cuenta de Gmail para Envío de Emails (SMTP)
Gmail no permite el inicio de sesión directo con la contraseña de tu cuenta por políticas de seguridad. Debes generar una **Contraseña de Aplicación**:
1. Ve a tu [Cuenta de Google](https://myaccount.google.com/) del correo emisor.
2. Ve a la pestaña **Seguridad** en el menú de la izquierda.
3. Asegúrate de tener activada la **Verificación en 2 pasos**. Si no lo está, actívala siguiendo los pasos.
4. En la barra de búsqueda de la cuenta de Google (arriba), escribe **"Contraseñas de aplicaciones"** (o ve directo a la opción si te aparece en Verificación en 2 pasos).
5. Dale un nombre identificador (ej. `User Manager App`).
6. Haz clic en **Crear**. Google te mostrará un código de **16 caracteres dentro de un recuadro amarillo** (ej: `abcd efgh ijkl mnop`).
7. **Copia esta contraseña de 16 caracteres** (sin espacios) para tu archivo `.env.local`.

---

### Paso 3: Configurar Archivo `.env.local`
Crea el archivo `.env.local` en la raíz de tu proyecto e ingresa las credenciales obtenidas:
```env
# Conexión a MongoDB (Paso 1)
MONGODB_URI=mongodb+srv://tu_usuario:tu_contraseña_de_atlas@cluster0.xxxxx.mongodb.net/usermanager?retryWrites=true&w=majority

# Credenciales de Email (Paso 2)
EMAIL_USER=tu_correo_de_gmail@gmail.com
EMAIL_PASS=abcddefghijklmnop
```

---

## 📁 Estructura detallada del Directorio `src/`

```
src/
├── app/
│   ├── layout.tsx             # Layout raíz
│   ├── page.tsx               # Redirección inicial
│   ├── globals.css            # Hoja de estilos global
│   ├── login/
│   │   └── page.tsx           # Vista 1: Login
│   ├── dashboard/
│   │   └── page.tsx           # Vista 2: Dashboard Protegido
│   ├── admin/
│   │   └── users/
│   │       └── page.tsx       # Vista 3: Admin CRUD
│   └── api/
│       ├── users/
│       │   ├── route.ts       # API: Listar y Crear usuarios
│       │   └── [id]/
│       │       └── route.ts   # API: Editar y Eliminar por ID
│       └── auth/
│           └── login/
│               └── route.ts   # API: Autenticación con Bcrypt
├── components/
│   ├── UserCard.tsx           # Componente reusable UserCard
│   ├── UserForm.tsx           # Formulario Modal Crear/Editar
│   └── ConfirmDialog.tsx      # Modal de confirmación para Delete
├── lib/
│   ├── mongodb.ts             # Conexión Singleton (Data Layer)
│   └── email.ts               # Utilidad de Emails (SMTP)
├── models/
│   └── User.ts                # Modelo de datos Mongoose (User Schema)
├── services/
│   ├── userService.ts         # Capa de Servicio para Usuarios
│   └── authService.ts         # Capa de Servicio para Autenticación
└── types/
    └── index.ts               # Definiciones de Interfaces TypeScript
```

---

## 🔧 Instalación y Ejecución Local

1. **Instalar dependencias**:
   ```bash
   npm install
   ```
2. **Ejecutar en desarrollo**:
   ```bash
   npm run dev
   ```
3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🧪 Crear el primer usuario administrador
Dado que la base de datos iniciará vacía, puedes registrar el primer usuario admin ejecutando el siguiente comando en tu terminal para habilitar el inicio de sesión:
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Admin Principal",
    "cc": "1234567890",
    "email": "admin@email.com",
    "password": "admin123",
    "role": "admin"
  }'
```
Una vez creado, inicia sesión en la ruta `/login` con el correo `admin@email.com` y contraseña `admin123`.

---

## 🚀 Despliegue en Vercel
1. Sube tu código a un repositorio de GitHub.
2. Conéctalo con [Vercel](https://vercel.com).
3. Añade las variables de entorno (`MONGODB_URI`, `EMAIL_USER`, `EMAIL_PASS`) en la configuración del proyecto en Vercel.
4. Despliega.
