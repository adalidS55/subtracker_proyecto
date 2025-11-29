# Grupo
> __Nombre:__ Kenny David García Martínez __#Cuenta:__ 20191930116

> __Nombre:__ Selvin Adalid Rodríguez Mencia __#Cuenta:__ 20141900412

# SubTracker

SubTracker es una aplicación de ejemplo para gestionar suscripciones (gastos periódicos) usando Vue 3 + Vite + TypeScript.

## Quickstart

Instala dependencias y arranca el servidor de desarrollo:

```powershell
npm install
npm run dev
```

Abre `http://localhost:5173` y prueba la app.

## Arquitectura

- `src/components/SubscriptionList.vue` — lista y control principal
- `src/components/SubscriptionForm.vue` — formulario para crear/editar
- `src/components/SubscriptionCard.vue` — tarjeta de cualquier suscripción
- `src/composables/useSubscriptions.ts` — lógica/estado (CRUD y totales)
- `src/types/Subscription.ts` — tipos/entidades

## Conversión de moneda

Se usa una tasa fija USD → HNL = 26 (puedes modificarla en el composable).