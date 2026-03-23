<script setup >
const { loggedIn, user, clear, ready } = useUserSession()

async function logout() {
  await clear()
  await navigateTo('/login')
}
</script>

<template>
  <main class="min-h-screen bg-neutral-50 text-neutral-900">
    <div class="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-8 px-6 py-16">
      <div class="space-y-4">
        <p class="text-sm font-medium uppercase tracking-[0.2em] text-primary">
          Nuxt Full Stack Starter
        </p>
        <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">
          CRUD protegido con Nuxt, SQLite y Drizzle
        </h1>
        <p class="max-w-2xl text-base text-neutral-600">
          Base lista para una práctica de full stack con autenticación, dashboard protegido,
          validación con Zod y un recurso principal llamado <strong>tasks</strong>.
        </p>
      </div>

      <div
        v-if="ready"
        class="flex flex-wrap gap-3"
      >
        <template v-if="loggedIn">
          <UButton to="/dashboard" trailing-icon="i-lucide-arrow-right">
            Ir al dashboard
          </UButton>
          <UButton color="neutral" variant="outline" @click="logout">
            Cerrar sesión
          </UButton>
          <span class="flex items-center text-sm text-neutral-600">
            Sesión activa: {{ user?.name }} ({{ user?.email }})
          </span>
        </template>

        <template v-else>
          <UButton to="/login" trailing-icon="i-lucide-arrow-right">
            Iniciar sesión
          </UButton>
          <UButton to="/register" color="neutral" variant="outline">
            Crear cuenta
          </UButton>
        </template>
      </div>

      <div class="grid gap-4 sm:grid-cols-3">
        <div class="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
          <h2 class="font-semibold">Autenticación</h2>
          <p class="mt-2 text-sm text-neutral-600">
            Login local con email y contraseña, y OAuth opcional con GitHub.
          </p>
        </div>

        <div class="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
          <h2 class="font-semibold">CRUD protegido</h2>
          <p class="mt-2 text-sm text-neutral-600">
            Cada task se guarda vinculada al usuario autenticado mediante <code>userId</code>.
          </p>
        </div>

        <div class="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
          <h2 class="font-semibold">Tipado compartido</h2>
          <p class="mt-2 text-sm text-neutral-600">
            El mismo esquema de Zod se reutiliza en frontend y backend.
          </p>
        </div>
      </div>
    </div>
  </main>
</template>
