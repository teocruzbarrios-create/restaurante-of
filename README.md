# Operacion Restaurante MVP

App web sencilla para la operacion diaria de restaurantes. Incluye requisiciones, inventario, actividades por area, usuarios y selector de rol para probar permisos.

## Stack

- React + Vite
- Tailwind CSS
- Persistencia local con `localStorage`
- Datos demo incluidos

## Correr localmente

```bash
npm install
npm run dev
```

Despues abre la URL que muestre Vite, normalmente `http://localhost:5173`.

## Scripts

```bash
npm run dev
npm run build
npm run preview
```

## Usuarios

Entra al modulo `Usuarios` como `Administrador` para crear o editar usuarios. Los roles disponibles son:

- Administrador
- Cocina
- Salon

## Subir el programa

Para publicar la app en un hosting estatico:

```bash
npm run build
```

Sube el contenido de la carpeta `dist/` a Vercel, Netlify, Firebase Hosting, Supabase Storage o cualquier hosting de archivos estaticos.

Si usas Vercel o Netlify desde un repositorio:

- Build command: `npm run build`
- Publish directory: `dist`

## Roles demo

- Administrador: ve y edita todo.
- Cocina: ve requisiciones, productos y actividades de Cocina.
- Salon: ve requisiciones, productos y actividades de Salon.

Solo Administrador puede aprobar, rechazar o marcar requisiciones como entregadas.

## Datos locales

La primera carga inicializa datos demo en `localStorage`. Desde el pie del sidebar puedes reiniciar la demo para volver al estado inicial.
