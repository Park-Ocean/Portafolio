# Portafolio — Bastian Apablaza

Portafolio web vertical de estilo editorial moderno con superficies glassmórficas tipo Apple, video de fondo optimizado en GPU y visor interactivo de proyectos con pestañas (**Resumen**, **Problemática** y **Decisiones**).

- **Sitio publicado:** https://portafolio-rosy-nu.vercel.app

## Stack

- **React 19** + **Vite 8**
- **CSS moderno** (tokens de diseño, `backdrop-filter`, `clip-path` y `prefers-reduced-motion`)
- **Lucide React** para iconografía
- **Oxlint** para análisis estático

## Requisitos previos

- [Node.js](https://nodejs.org/) 20 o superior
- `npm` (incluido con Node.js)

## Cómo correr el proyecto en local

1. Clona el repositorio e ingresa a la carpeta:

```bash
git clone https://github.com/Park-Ocean/Portafolio.git
cd Portafolio
```

2. Instala las dependencias:

```bash
npm install
```

3. Inicia el servidor de desarrollo:

```bash
npm run dev
```

Vite levantará la aplicación normalmente en `http://localhost:5173`.

## Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Levanta el entorno de desarrollo con recarga en vivo |
| `npm run build` | Genera la compilación de producción en `dist/` |
| `npm run preview` | Previsualiza localmente la compilación de `dist/` |
| `npm run lint` | Ejecuta `oxlint` sobre el proyecto |

## Personalización rápida

- **Perfil, tecnologías, foto de retrato y proyectos:** editar [`src/data/portfolioData.js`](./src/data/portfolioData.js).
- **Video de fondo:** reemplazar [`public/bg-loop.mp4`](./public/bg-loop.mp4).
- **Ícono de pestaña (favicon):** reemplazar [`public/favicon.svg`](./public/favicon.svg).
