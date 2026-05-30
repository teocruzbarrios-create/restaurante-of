# restaurante-of

MVP web para la operacion diaria de restaurante XUVA'. Incluye requisiciones, inventario, actividades por area, usuarios y acceso simple de administrador.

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

## Acceso

La app inicia como `Trabajador`, con permisos para operar estados y movimientos.

Para entrar como administrador:

- Usuario: `ana@restaurante.local`
- Contrasena: `xuva2026`

## Subir el programa

Para publicar la app en un hosting estatico:

```bash
npm run build
```

Sube el contenido de la carpeta `dist/` a Vercel, Netlify, Firebase Hosting, Supabase Storage o cualquier hosting de archivos estaticos.

Si usas Vercel o Netlify desde un repositorio:

- Build command: `npm run build`
- Publish directory: `dist`

## Datos locales

La primera carga inicializa datos demo en `localStorage`. Desde el pie del sidebar puedes reiniciar la demo para volver al estado inicial.
