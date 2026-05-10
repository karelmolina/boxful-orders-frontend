# Boxful Orders Frontend

Aplicación web construida con **Next.js 15** (App Router) y **React** para consumir la API de gestión de órdenes.

## Stack

| Tecnología | Uso |
|------------|-----|
| Next.js 15 | Framework React (App Router) |
| React 19 | UI library |
| TypeScript | Tipado estático |
| Tailwind CSS | Estilos utilitarios |
| Geist | Font family (Vercel) |

## Requisitos

- Node.js >= 18
- pnpm (recomendado)

## Instalación

```bash
# 1. Clonar
git clone https://github.com/karelmolina/boxful-orders-frontend.git
cd boxful-orders-frontend

# 2. Dependencias
pnpm install

# 3. Variables de entorno
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:3000

# 4. Iniciar servidor de desarrollo
pnpm dev
```

Abrir [http://localhost:3000](http://localhost:3000)

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de producción |
| `pnpm start` | Servidor de producción |
| `pnpm lint` | Linter ESLint |

## Deploy

La aplicación está desplegada en **Vercel**:

🔗 **https://boxfull-orders-frontend.vercel.app**

## Variables de entorno

| Variable | Descripción | Requerida |
|----------|-------------|-----------|
| `NEXT_PUBLIC_API_URL` | URL base del API Boxful Orders | Sí |
| 'JWT_SECRET' | Clave secreta para JWT | Sí |
| 'BACKEND_URL' | URL base del backend | NO |

## Estructura del proyecto

```
app/
├── page.tsx          # Home / Dashboard
├── layout.tsx        # Root layout
├── globals.css       # Estilos globales
└── ...
```

## Esfuerzos extra

- ✅ Deploy continuo en Vercel
- ✅ Tipado estricto con TypeScript
- ✅ Optimización de fuentes con `next/font`
