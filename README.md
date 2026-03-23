# Nuxt Full Stack CRUD - Tasks

Proyecto base en **Nuxt full stack** con:

- Nuxt + Vue
- SQLite + Drizzle ORM
- Autenticación con `nuxt-auth-utils`
- Login local con email/password
- OAuth opcional con GitHub
- CRUD completo del recurso `tasks`
- Validación compartida con Zod
- Dashboard protegido con middleware
- Componentes de Nuxt UI (`UForm`, `UInput`, `UButton`, etc.)

## 1) Instalación

```bash
npm install
cp .env.example .env
npm run db:push
npm run dev
```

Después abre:

- `http://localhost:3000/register` para crear cuenta
- `http://localhost:3000/login` para iniciar sesión
- `http://localhost:3000/dashboard` para gestionar tasks

## 2) Variables de entorno

Crea un archivo `.env`:

```env
NUXT_SESSION_PASSWORD=pon_aqui_una_clave_de_al_menos_32_caracteres
DB_FILE_NAME=sqlite.db

# Opcional: OAuth con GitHub
NUXT_OAUTH_GITHUB_CLIENT_ID=
NUXT_OAUTH_GITHUB_CLIENT_SECRET=
```

## 3) Base de datos

Para crear o actualizar la base de datos local:

```bash
npm run db:push
```

## 4) OAuth con GitHub (opcional)

Este proyecto ya trae la ruta `server/routes/auth/github.get.ts`.

Solo tienes que:

1. Rellenar `NUXT_OAUTH_GITHUB_CLIENT_ID`
2. Rellenar `NUXT_OAUTH_GITHUB_CLIENT_SECRET`
3. Configurar en GitHub OAuth App el callback:

```txt
http://localhost:3000/auth/github
```

## 5) Qué encaja con la práctica

Este proyecto ya deja hecho:

- tabla `tasks` relacionada con `users` mediante `userId`
- endpoints:
  - `GET /api/tasks`
  - `POST /api/tasks`
  - `PUT /api/tasks/:id`
  - `DELETE /api/tasks/:id`
- protección con `requireUserSession(event)`
- dashboard protegido con middleware `auth`
- tipos compartidos
- validación con Zod en frontend y backend
- feedback con `useToast()`

## 6) Si vienes del starter de clase

Si tu profesor os dio un starter con auth híbrida ya montada, puedes:

- usar este ZIP tal cual como base de referencia
- o copiar directamente:
  - `server/api/tasks/*`
  - `server/db/schema.ts`
  - `shared/schemas/*`
  - `types/index.ts`
  - `app/components/TaskForm.vue`
  - `app/pages/dashboard.vue`
  - `app/middleware/auth.ts`

## 7) Recurso distinto a tasks

Si tu proyecto usa otro recurso (`notes`, `products`, `incidences`, etc.), cambia:

- `tasks` por el nombre real de tu recurso
- los labels del formulario
- la interfaz del tipo
- la tabla de Drizzle
